"use strict";

/**
 * ARSENAL Tactile Studio 3D Core & Constellation (v5)
 * - Upgraded Canvas 2D renderer painted immediately on frame 0 (zero blank frame / offline-safe)
 * - Immediate non-blocking Three.js ESM WebGL upgrade (skipped only on saveData / no WebGL)
 * - Warm amber key + cool steel rim lighting, anodized graphite core, mouse parallax,
 *   and 5 live GPU-positioned floating skill callout pins
 */

const THREE_CDN = "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";

const CAT_COLORS = {
  "Video & Motion": "#ff7438",
  "Audio & SFX": "#38bdf8",
  "Content & Growth": "#a78bfa",
  "Design & Web": "#f59e0b",
  "3D, VRoid & CAD": "#2dd4bf",
  "Robotics, CV & RE": "#4ade80",
  "Cloud GPU": "#60a5fa",
  "DevOps & Ops": "#f472b6",
};

const PIN_NAMES = ["DIRECTOR", "FORGE", "TITAN", "PRISM", "KAGAMI"];

const FALLBACK_SKILLS = [
  "DIRECTOR","SAMURAI","STUDIO","LENS","LOOM","SONIC","ECHO","SCRIBE",
  "KITSUNE","SIGNAL","PRISM","FOLIO","ATELIER","KURA","KAGAMI","FORGE",
  "TITAN","XRAY","NOVA","AEGIS","PILOT","WARP","STACK","RAZOR","SWEEP",
].map((name) => ({ name, category: "Flagship", summary: "" }));

function fibSphere(i, n, radius) {
  const phi = Math.acos(1 - (2 * (i + 0.5)) / n);
  const theta = Math.PI * (1 + Math.sqrt(5)) * i;
  return {
    x: radius * Math.sin(phi) * Math.cos(theta),
    y: radius * Math.cos(phi),
    z: radius * Math.sin(phi) * Math.sin(theta),
  };
}

function catColor(cat, idx) {
  if (cat && CAT_COLORS[cat]) return CAT_COLORS[cat];
  const vals = Object.values(CAT_COLORS);
  return vals[idx % vals.length];
}

function hexToRgba(hex, a) {
  const h = String(hex || "#ff7438").replace("#", "");
  const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  const n = parseInt(full, 16) || 0xff7438;
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
}

export function mountArsenal3D(container, opts = {}) {
  const canvas = container?.querySelector("#core3d-canvas");
  if (!canvas) {
    return {
      setTheme() {},
      setSkills() {},
      setAudioPlaying() {},
      setExploded() {},
      setWireframe() {},
      resetView() {},
      destroy() {},
      getMode() { return "none"; },
    };
  }

  const reduced = Boolean(opts.reducedMotion ?? window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const isTouch = window.matchMedia("(pointer: coarse)").matches;
  const saveData = Boolean(navigator.connection?.saveData);
  const pinsContainer = opts.pinsContainer || container.querySelector("#core3d-pins");
  const onSelectSkill = typeof opts.onSelectSkill === "function" ? opts.onSelectSkill : () => {};
  const onHoverSkill = typeof opts.onHoverSkill === "function" ? opts.onHoverSkill : () => {};
  const onModeChange = typeof opts.onModeChange === "function" ? opts.onModeChange : () => {};

  const s = {
    theme: opts.theme === "light" ? "light" : "dark",
    skills: Array.isArray(opts.skills) && opts.skills.length ? opts.skills : FALLBACK_SKILLS,
    audioPlaying: Boolean(opts.audioPlaying),
    exploded: Boolean(opts.exploded),
    wireframe: Boolean(opts.wireframe),
    explodeT: opts.exploded ? 1 : 0,
    rotX: 0.32,
    rotY: 0.58,
    velX: 0,
    velY: 0,
    parX: 0,
    parY: 0,
    targetParX: 0,
    targetParY: 0,
    hoveredIdx: -1,
    dragging: false,
    dragDist: 0,
    lastPx: 0,
    lastPy: 0,
    visible: true,
    destroyed: false,
    mode: "2d",
    webglTried: false,
    webglActive: false,
    time: 0,
    width: 560,
    height: 440,
    dpr: 1,
    nodePositions: [],
    screenNodes: [],
  };

  function recomputeNodePositions() {
    const n = s.skills.length || 25;
    s.nodePositions = s.skills.map((sk, i) => ({
      ...fibSphere(i, n, 2.02),
      color: catColor(sk.category, i),
      skill: sk,
      phase: i * 0.43,
    }));
  }
  recomputeNodePositions();

  /* ==================== FLOATING INTERACTIVE SKILL PINS ==================== */
  const pinEls = new Map();

  function buildPins() {
    if (!pinsContainer) return;
    pinsContainer.textContent = "";
    pinEls.clear();
    const skillMap = new Map(s.nodePositions.map((np, i) => [np.skill.name, { np, idx: i }]));
    for (const name of PIN_NAMES) {
      const hit = skillMap.get(name);
      if (!hit) continue;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "core3d-pin";
      btn.dataset.skill = name;
      btn.setAttribute("aria-label", name + " skill details");
      const dot = document.createElement("span");
      dot.className = "core3d-pin-dot";
      dot.style.background = hit.np.color;
      const label = document.createElement("span");
      label.textContent = name;
      btn.append(dot, label);
      btn.addEventListener("pointerdown", (ev) => ev.stopPropagation());
      btn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        onSelectSkill(name);
      });
      pinsContainer.append(btn);
      pinEls.set(name, { btn, idx: hit.idx, order: pinEls.size });
    }
  }
  buildPins();

  function updatePins(projectedNodes) {
    if (!pinsContainer || !pinEls.size) return;
    const isTiny = s.width < 390;
    const padX = 48;
    const padY = 44;
    for (const [, entry] of pinEls) {
      const { btn, idx, order } = entry;
      if (isTiny && order >= 3) {
        btn.style.opacity = "0";
        btn.style.pointerEvents = "none";
        continue;
      }
      const p = projectedNodes[idx];
      if (!p || p.z < -0.25) {
        btn.style.opacity = "0";
        btn.style.pointerEvents = "none";
        continue;
      }
      const x = Math.max(padX, Math.min(s.width - padX, p.x));
      const y = Math.max(padY, Math.min(s.height - padY - 26, p.y - 16));
      const depthFade = Math.max(0.68, Math.min(1, 0.72 + p.z * 0.16));
      btn.style.opacity = p.idx === s.hoveredIdx ? "1" : depthFade.toFixed(2);
      btn.style.pointerEvents = "auto";
      btn.classList.toggle("is-hot", p.idx === s.hoveredIdx);
      btn.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -100%)`;
    }
  }

  function dialogOpen() {
    return Boolean(document.querySelector("dialog[open]"));
  }

  function activeLoop() {
    return !s.destroyed && s.visible && !document.hidden && !dialogOpen();
  }

  function palette() {
    if (s.theme === "light") {
      return {
        ring1: "#334155",
        ring1Hi: "#94a3b8",
        ring2: "#64748b",
        ring3: "#e04f16",
        coreDark: "#1e293b",
        coreMid: "#334155",
        coreEdge: "rgba(15, 23, 42, 0.42)",
        accent: "#e04f16",
        rimBlue: "#3b82f6",
        label: "#0f172a",
        line: "rgba(15, 23, 42, 0.14)",
      };
    }
    return {
      ring1: "#8b9ab0",
      ring1Hi: "#d4deec",
      ring2: "#4f5e76",
      ring3: "#ff7438",
      coreDark: "#1b2230",
      coreMid: "#3c4b66",
      coreEdge: "rgba(216, 228, 248, 0.40)",
      accent: "#ff7438",
      rimBlue: "#6aa0ff",
      label: "#e9eef5",
      line: "rgba(233, 238, 245, 0.12)",
    };
  }

  function emitMode(mode) {
    s.mode = mode;
    onModeChange(mode, s.skills.length);
  }

  function setHovered(idx) {
    if (idx === s.hoveredIdx) return;
    s.hoveredIdx = idx;
    activeCanvas.style.cursor = idx >= 0 ? "pointer" : (s.dragging ? "grabbing" : "grab");
    onHoverSkill(idx >= 0 ? s.skills[idx] : null);
  }

  /* ==================== UPGRADED CANVAS 2D ENGINE ==================== */
  let ctx2d = null;
  function ensure2D() {
    if (s.webglActive) return null;
    if (!ctx2d) ctx2d = activeCanvas.getContext("2d");
    return ctx2d;
  }

  function resize2D() {
    const rect = container.getBoundingClientRect();
    const w = Math.max(220, Math.round(rect.width || 560));
    const h = Math.max(220, Math.round(rect.height || 440));
    const dpr = Math.min(window.devicePixelRatio || 1, isTouch ? 1.5 : 2);
    s.width = w;
    s.height = h;
    s.dpr = dpr;
    if (!s.webglActive) {
      activeCanvas.width = Math.round(w * dpr);
      activeCanvas.height = Math.round(h * dpr);
      activeCanvas.style.width = w + "px";
      activeCanvas.style.height = h + "px";
    }
  }

  function project3(x, y, z, rx, ry, cx, cy, scale) {
    const cosy = Math.cos(ry), siny = Math.sin(ry);
    const x1 = x * cosy - z * siny;
    const z1 = x * siny + z * cosy;
    const cosx = Math.cos(rx), sinx = Math.sin(rx);
    const y2 = y * cosx - z1 * sinx;
    const z2 = y * sinx + z1 * cosx;
    const fov = 5.6;
    const p = fov / (fov + z2 + 0.55);
    return { x: cx + x1 * scale * p, y: cy - y2 * scale * p, z: z2, p };
  }

  function drawRing2D(ctx, r, tiltX, tiltZ, segs, color, hiColor, lineW, rx, ry, cx, cy, scale, dashed) {
    ctx.save();
    ctx.beginPath();
    const cxT = Math.cos(tiltX), sxT = Math.sin(tiltX);
    const czT = Math.cos(tiltZ), szT = Math.sin(tiltZ);
    for (let i = 0; i <= segs; i += 1) {
      const a = (i / segs) * Math.PI * 2;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      const y1 = -z * sxT;
      const z1 = z * cxT;
      const x2 = x * czT - y1 * szT;
      const y2 = x * szT + y1 * czT;
      const pt = project3(x2, y2, z1, rx, ry, cx, cy, scale);
      if (i === 0) ctx.moveTo(pt.x, pt.y);
      else ctx.lineTo(pt.x, pt.y);
    }
    const g = ctx.createLinearGradient(cx - r * scale, cy - r * scale, cx + r * scale, cy + r * scale);
    g.addColorStop(0, hiColor || color);
    g.addColorStop(0.5, color);
    g.addColorStop(1, hiColor || color);
    ctx.strokeStyle = g;
    ctx.lineWidth = lineW;
    ctx.setLineDash(dashed ? [4, 5] : []);
    ctx.stroke();
    ctx.restore();
  }

  function render2D() {
    const ctx = ensure2D();
    if (!ctx) return;
    const { width: w, height: h, dpr } = s;
    const pal = palette();
    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);

    const beat = s.audioPlaying && !reduced ? (0.045 * Math.sin(s.time * 4.4) + 0.025 * Math.sin(s.time * 8.8)) : 0;
    const cx = w * 0.5;
    const cy = h * 0.49;
    const scale = Math.min(w, h) * (0.178 + s.explodeT * -0.024);
    const rx = s.rotX + s.parX;
    const ry = s.rotY + s.parY;

    // Dual-tone studio halo (warm amber core + cool steel rim)
    const gAmber = ctx.createRadialGradient(cx + scale * 0.25, cy - scale * 0.2, 6, cx, cy, scale * (2.1 + beat * 2.2));
    gAmber.addColorStop(0, hexToRgba(pal.accent, s.theme === "light" ? 0.18 : 0.28 + beat * 1.4));
    gAmber.addColorStop(0.55, hexToRgba(pal.accent, s.theme === "light" ? 0.04 : 0.07));
    gAmber.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = gAmber;
    ctx.fillRect(0, 0, w, h);

    const gRim = ctx.createRadialGradient(cx - scale * 0.9, cy + scale * 0.6, 6, cx - scale * 0.6, cy + scale * 0.4, scale * 1.65);
    gRim.addColorStop(0, hexToRgba(pal.rimBlue, s.theme === "light" ? 0.10 : 0.16));
    gRim.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = gRim;
    ctx.fillRect(0, 0, w, h);

    // Gimbal rings with specular gradients
    const rScale = 1 + s.explodeT * 0.26 + beat * 0.35;
    drawRing2D(ctx, 1.56 * rScale, 0.52 + s.time * 0.12, 0.22, 64, pal.ring1, pal.ring1Hi, s.wireframe ? 1.2 : 2.3, rx, ry, cx, cy, scale, s.wireframe);
    drawRing2D(ctx, 1.22 * (1 + s.explodeT * 0.16), -0.78, s.time * -0.18, 56, pal.ring2, pal.ring1Hi, s.wireframe ? 1.0 : 1.7, rx, ry, cx, cy, scale, s.wireframe);
    drawRing2D(ctx, 0.94 * (1 + s.explodeT * 0.09 + audioBeatFallback(beat)), 1.16 + s.time * 0.22, 0.1, 48, pal.ring3, "#ffb38a", s.wireframe ? 1.3 : 2.4, rx, ry, cx, cy, scale, false);

    // Faceted anodized core octahedron
    const coreR = 0.62 * (1 + beat * 0.85 - s.explodeT * 0.07);
    const verts = [
      [0, coreR, 0], [0, -coreR, 0],
      [coreR, 0, 0], [-coreR, 0, 0],
      [0, 0, coreR], [0, 0, -coreR],
    ].map(([vx, vy, vz]) => project3(vx, vy, vz, rx + s.time * 0.08, ry + s.time * 0.16, cx, cy, scale));
    const faces = [
      [0, 2, 4], [0, 4, 3], [0, 3, 5], [0, 5, 2],
      [1, 4, 2], [1, 3, 4], [1, 5, 3], [1, 2, 5],
    ];
    faces.sort((a, b) => ((verts[b[0]].z + verts[b[1]].z + verts[b[2]].z) - (verts[a[0]].z + verts[a[1]].z + verts[a[2]].z)));
    for (const [i0, i1, i2] of faces) {
      const p0 = verts[i0], p1 = verts[i1], p2 = verts[i2];
      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      ctx.lineTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.closePath();
      if (!s.wireframe) {
        const fg = ctx.createLinearGradient(p0.x, p0.y, p2.x, p2.y);
        fg.addColorStop(0, hexToRgba(pal.coreMid, s.theme === "light" ? 0.55 : 0.88));
        fg.addColorStop(1, hexToRgba(pal.coreDark, s.theme === "light" ? 0.35 : 0.82));
        ctx.fillStyle = fg;
        ctx.fill();
      }
      ctx.strokeStyle = s.wireframe ? pal.accent : pal.coreEdge;
      ctx.lineWidth = s.wireframe ? 1.2 : 1.0;
      ctx.stroke();
    }

    // Orbiting 25 skill satellites + leader spokes
    const expMult = 1 + s.explodeT * 0.38;
    const projected = s.nodePositions.map((n, idx) => {
      const bob = reduced ? 0 : Math.sin(s.time * 1.4 + n.phase) * 0.045;
      const pt = project3(n.x * expMult, (n.y + bob) * expMult, n.z * expMult, rx, ry, cx, cy, scale);
      return { ...pt, idx, color: n.color, skill: n.skill };
    });
    s.screenNodes = projected;
    updatePins(projected.map((pt) => ({ ...pt, z: -pt.z })));

    ctx.lineWidth = s.explodeT > 0.16 ? 0.95 : 0.65;
    for (const n of projected) {
      if (s.explodeT > 0.06 || n.idx === s.hoveredIdx) {
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(n.x, n.y);
        ctx.strokeStyle = n.idx === s.hoveredIdx ? pal.accent : pal.line;
        ctx.stroke();
      }
    }

    const sorted = [...projected].sort((a, b) => b.z - a.z);
    for (const n of sorted) {
      const isHov = n.idx === s.hoveredIdx;
      const r = (isHov ? 7.6 : 4.6) * Math.max(0.72, Math.min(1.28, n.p));
      const sg = ctx.createRadialGradient(n.x - r * 0.32, n.y - r * 0.35, 0.5, n.x, n.y, r);
      sg.addColorStop(0, "#ffffff");
      sg.addColorStop(0.45, n.color);
      sg.addColorStop(1, hexToRgba(n.color, 0.48));
      if (isHov) {
        ctx.beginPath();
        ctx.arc(n.x, n.y, r + 6, 0, Math.PI * 2);
        ctx.fillStyle = hexToRgba(n.color, 0.28);
        ctx.fill();
      }
      ctx.beginPath();
      ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
      ctx.fillStyle = sg;
      ctx.globalAlpha = n.z > 0.9 ? 0.46 : (n.z > 0.15 ? 0.8 : 1);
      ctx.fill();
      ctx.globalAlpha = 1;
    }
    ctx.restore();
  }

  function audioBeatFallback(beat) {
    return beat * 0.55;
  }

  /* ==================== IMMEDIATE NON-BLOCKING THREE.JS WEBGL ==================== */
  let threeState = null;
  let activeCanvas = canvas;
  const boundSet = new WeakSet();

  async function tryUpgradeWebGL() {
    if (s.webglTried || s.destroyed || saveData) return;
    s.webglTried = true;

    const probe = document.createElement("canvas");
    const glOk = Boolean(probe.getContext("webgl2") || probe.getContext("webgl"));
    if (!glOk) return;

    try {
      const THREE = await import(THREE_CDN);
      if (s.destroyed) return;

      const glCanvas = document.createElement("canvas");
      glCanvas.id = "core3d-canvas";
      glCanvas.setAttribute("aria-label", activeCanvas.getAttribute("aria-label") || "Interactive 3D ARSENAL skill core");
      activeCanvas.replaceWith(glCanvas);

      const renderer = new THREE.WebGLRenderer({
        canvas: glCanvas,
        antialias: !isTouch,
        alpha: true,
        powerPreference: "low-power",
      });
      const dpr = Math.min(window.devicePixelRatio || 1, isTouch ? 1.5 : 2);
      renderer.setPixelRatio(dpr);
      renderer.setSize(s.width, s.height, false);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(38, s.width / s.height, 0.1, 40);
      camera.position.set(0, 0.2, 6.65);

      // Warm amber key + cool steel rim + hemisphere studio fill
      const hemi = new THREE.HemisphereLight(0xe4ecf8, s.theme === "light" ? 0xcbd5e1 : 0x151b26, s.theme === "light" ? 1.0 : 0.72);
      const key = new THREE.DirectionalLight(0xffb184, s.theme === "light" ? 1.6 : 2.15);
      key.position.set(4.5, 4.8, 5.0);
      const rim = new THREE.DirectionalLight(0x6aa0ff, s.theme === "light" ? 0.7 : 1.45);
      rim.position.set(-4.8, -1.8, -3.6);
      const pulseLight = new THREE.PointLight(0xff7438, s.theme === "light" ? 0.9 : 1.9, 9);
      pulseLight.position.set(0, 0, 1.4);
      scene.add(hemi, key, rim, pulseLight);

      const root = new THREE.Group();
      scene.add(root);

      const coreMat = new THREE.MeshStandardMaterial({
        color: s.theme === "light" ? 0x243449 : 0x2b364a,
        metalness: 0.82,
        roughness: 0.22,
        flatShading: true,
        wireframe: s.wireframe,
      });
      const coreMesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.66, 0), coreMat);
      root.add(coreMesh);

      const innerMat = new THREE.MeshStandardMaterial({
        color: s.theme === "light" ? 0xe04f16 : 0xff7438,
        emissive: s.theme === "light" ? 0xe04f16 : 0xff7438,
        emissiveIntensity: s.theme === "light" ? 0.45 : 0.95,
        metalness: 0.3,
        roughness: 0.28,
        wireframe: true,
      });
      const innerMesh = new THREE.Mesh(new THREE.IcosahedronGeometry(0.84, 0), innerMat);
      root.add(innerMesh);

      const ringMat1 = new THREE.MeshStandardMaterial({
        color: s.theme === "light" ? 0x475569 : 0x9aa8bd,
        metalness: 0.88,
        roughness: 0.2,
        wireframe: s.wireframe,
      });
      const ringMat2 = new THREE.MeshStandardMaterial({
        color: s.theme === "light" ? 0x64748b : 0x5c6b84,
        metalness: 0.84,
        roughness: 0.26,
        wireframe: s.wireframe,
      });
      const ringMat3 = new THREE.MeshStandardMaterial({
        color: s.theme === "light" ? 0xe04f16 : 0xff7438,
        emissive: s.theme === "light" ? 0xe04f16 : 0xff7438,
        emissiveIntensity: s.theme === "light" ? 0.3 : 0.62,
        metalness: 0.55,
        roughness: 0.24,
        wireframe: s.wireframe,
      });

      const ring1 = new THREE.Mesh(new THREE.TorusGeometry(1.56, 0.052, 16, 76), ringMat1);
      ring1.rotation.set(0.55, 0, 0.25);
      const ring2 = new THREE.Mesh(new THREE.TorusGeometry(1.22, 0.044, 16, 68), ringMat2);
      ring2.rotation.set(-0.78, 0.25, 0);
      const ring3 = new THREE.Mesh(new THREE.TorusGeometry(0.98, 0.036, 14, 60), ringMat3);
      ring3.rotation.set(1.18, 0, 0.1);
      root.add(ring1, ring2, ring3);

      // Machined hex fasteners on ring1 (1 draw call)
      const boltGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.13, 6);
      const boltMesh = new THREE.InstancedMesh(boltGeo, ringMat3, 8);
      const dummy = new THREE.Object3D();
      for (let i = 0; i < 8; i += 1) {
        const a = (i / 8) * Math.PI * 2;
        dummy.position.set(Math.cos(a) * 1.56, Math.sin(a) * 1.56, 0);
        dummy.rotation.set(0, 0, a);
        dummy.updateMatrix();
        boltMesh.setMatrixAt(i, dummy.matrix);
      }
      boltMesh.instanceMatrix.needsUpdate = true;
      ring1.add(boltMesh);

      // Instanced 25 skill satellites (1 draw call, per-instance category color)
      const nodeGeo = new THREE.IcosahedronGeometry(0.118, 1);
      const nodeMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        metalness: 0.28,
        roughness: 0.28,
        emissive: 0x11151d,
        emissiveIntensity: 0.42,
      });
      const nodeCount = s.nodePositions.length;
      const nodeMesh = new THREE.InstancedMesh(nodeGeo, nodeMat, Math.max(1, nodeCount));
      const tmpColor = new THREE.Color();
      function syncNodeColors() {
        for (let i = 0; i < s.nodePositions.length; i += 1) {
          tmpColor.set(s.nodePositions[i].color);
          nodeMesh.setColorAt(i, tmpColor);
        }
        if (nodeMesh.instanceColor) nodeMesh.instanceColor.needsUpdate = true;
      }
      syncNodeColors();
      root.add(nodeMesh);

      const lineGeo = new THREE.BufferGeometry();
      const linePos = new Float32Array(nodeCount * 6);
      lineGeo.setAttribute("position", new THREE.BufferAttribute(linePos, 3));
      const lineMat = new THREE.LineBasicMaterial({
        color: s.theme === "light" ? 0x334155 : 0x94a3b8,
        transparent: true,
        opacity: 0.16,
      });
      const spokes = new THREE.LineSegments(lineGeo, lineMat);
      root.add(spokes);

      const raycaster = new THREE.Raycaster();
      const pointer = new THREE.Vector2(-10, -10);
      const projVec = new THREE.Vector3();

      function handleContextLost(ev) {
        ev.preventDefault();
        s.webglActive = false;
        threeState = null;
        const fbCanvas = document.createElement("canvas");
        fbCanvas.id = "core3d-canvas";
        fbCanvas.setAttribute("aria-label", glCanvas.getAttribute("aria-label") || "Interactive 3D ARSENAL skill core");
        glCanvas.replaceWith(fbCanvas);
        bindPointer(fbCanvas);
        activeCanvas = fbCanvas;
        ctx2d = fbCanvas.getContext("2d");
        resize2D();
        emitMode("2d");
        render2D();
      }
      glCanvas.addEventListener("webglcontextlost", handleContextLost, false);

      activeCanvas = glCanvas;
      bindPointer(glCanvas);
      s.webglActive = true;

      threeState = {
        renderer, scene, camera, root, coreMesh, innerMesh, ring1, ring2, ring3,
        nodeMesh, spokes, lineMat, coreMat, innerMat, ringMat1, ringMat2, ringMat3,
        hemi, key, rim, pulseLight, raycaster, pointer, dummy, syncNodeColors,
        applyTheme() {
          const isLight = s.theme === "light";
          hemi.groundColor.setHex(isLight ? 0xcbd5e1 : 0x151b26);
          hemi.intensity = isLight ? 1.0 : 0.72;
          key.intensity = isLight ? 1.6 : 2.15;
          rim.intensity = isLight ? 0.7 : 1.45;
          coreMat.color.setHex(isLight ? 0x243449 : 0x2b364a);
          ringMat1.color.setHex(isLight ? 0x475569 : 0x9aa8bd);
          ringMat2.color.setHex(isLight ? 0x64748b : 0x5c6b84);
          const acc = isLight ? 0xe04f16 : 0xff7438;
          ringMat3.color.setHex(acc);
          ringMat3.emissive.setHex(acc);
          innerMat.color.setHex(acc);
          innerMat.emissive.setHex(acc);
          pulseLight.color.setHex(acc);
          lineMat.color.setHex(isLight ? 0x334155 : 0x94a3b8);
        },
        applyWireframe() {
          coreMat.wireframe = s.wireframe;
          ringMat1.wireframe = s.wireframe;
          ringMat2.wireframe = s.wireframe;
          ringMat3.wireframe = s.wireframe;
        },
        resize() {
          const rect = container.getBoundingClientRect();
          const w = Math.max(220, Math.round(rect.width || 560));
          const h = Math.max(220, Math.round(rect.height || 440));
          s.width = w;
          s.height = h;
          const nextDpr = Math.min(window.devicePixelRatio || 1, isTouch ? 1.5 : 2);
          renderer.setPixelRatio(nextDpr);
          renderer.setSize(w, h, false);
          glCanvas.style.width = w + "px";
          glCanvas.style.height = h + "px";
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
        },
        render() {
          const beat = s.audioPlaying && !reduced ? (0.06 * Math.sin(s.time * 4.4) + 0.03 * Math.sin(s.time * 8.8)) : 0;
          root.rotation.x = s.rotX + s.parX;
          root.rotation.y = s.rotY + s.parY;
          root.updateMatrixWorld(true);

          const exp = s.explodeT;
          coreMesh.rotation.y = s.time * 0.25;
          coreMesh.scale.setScalar(1 + beat * 0.7 - exp * 0.08);
          innerMesh.rotation.x = -s.time * 0.34;
          innerMesh.rotation.z = s.time * 0.2;
          innerMesh.scale.setScalar(1 + beat * 1.15 + exp * 0.16);
          innerMat.emissiveIntensity = (s.theme === "light" ? 0.44 : 0.92) + beat * 2.5;
          pulseLight.intensity = (s.theme === "light" ? 0.85 : 1.85) + beat * 4.4;

          ring1.rotation.z = 0.25 + s.time * 0.14;
          ring1.scale.setScalar(1 + exp * 0.24);
          ring2.rotation.y = 0.25 - s.time * 0.18;
          ring2.scale.setScalar(1 + exp * 0.15);
          ring3.rotation.x = 1.18 + s.time * 0.24;
          ring3.scale.setScalar(1 + exp * 0.08 + beat * 0.45);

          const expMult = 1 + exp * 0.36;
          const posArr = spokes.geometry.attributes.position.array;
          const n = s.nodePositions.length;
          const projected = [];

          for (let i = 0; i < n; i += 1) {
            const np = s.nodePositions[i];
            const bob = reduced ? 0 : Math.sin(s.time * 1.4 + np.phase) * 0.05;
            const px = np.x * expMult;
            const py = (np.y + bob) * expMult;
            const pz = np.z * expMult;
            const isHov = i === s.hoveredIdx;
            dummy.position.set(px, py, pz);
            dummy.rotation.set(s.time * 0.4 + i, s.time * 0.3, 0);
            dummy.scale.setScalar(isHov ? 1.65 : 1.0);
            dummy.updateMatrix();
            nodeMesh.setMatrixAt(i, dummy.matrix);

            const o = i * 6;
            posArr[o] = 0; posArr[o + 1] = 0; posArr[o + 2] = 0;
            posArr[o + 3] = px; posArr[o + 4] = py; posArr[o + 5] = pz;

            // Project to screen + world-space Z for live floating skill pins
            projVec.set(px, py, pz).applyMatrix4(root.matrixWorld);
            const worldZ = projVec.z;
            projVec.project(camera);
            projected.push({
              idx: i,
              x: (projVec.x * 0.5 + 0.5) * s.width,
              y: (-projVec.y * 0.5 + 0.5) * s.height,
              z: worldZ,
              color: np.color,
              skill: np.skill,
            });
          }
          nodeMesh.instanceMatrix.needsUpdate = true;
          spokes.geometry.attributes.position.needsUpdate = true;
          lineMat.opacity = exp > 0.08 ? 0.32 : 0.1;

          renderer.render(scene, camera);
          updatePins(projected);
        },
        pickNode(clientX, clientY) {
          const rect = glCanvas.getBoundingClientRect();
          if (!rect.width || !rect.height) return -1;
          pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
          pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
          raycaster.setFromCamera(pointer, camera);
          const hits = raycaster.intersectObject(nodeMesh, false);
          return hits.length && typeof hits[0].instanceId === "number" ? hits[0].instanceId : -1;
        },
        dispose() {
          glCanvas.removeEventListener("webglcontextlost", handleContextLost);
          renderer.dispose();
        },
      };

      threeState.resize();
      emitMode("webgl");
    } catch {
      s.webglActive = false;
      emitMode("2d");
    }
  }

  /* ==================== POINTER, PARALLAX & HIT-TESTING ==================== */
  function pickNode(clientX, clientY) {
    if (s.webglActive && threeState) return threeState.pickNode(clientX, clientY);
    const rect = activeCanvas.getBoundingClientRect();
    const px = clientX - rect.left;
    const py = clientY - rect.top;
    let best = -1;
    let bestD = 20;
    for (const n of s.screenNodes) {
      const d = Math.hypot(px - n.x, py - n.y);
      if (d < bestD) { bestD = d; best = n.idx; }
    }
    return best;
  }

  function onPointerDown(e) {
    if (!s.webglTried && !saveData) tryUpgradeWebGL();
    s.dragging = true;
    s.dragDist = 0;
    s.lastPx = e.clientX;
    s.lastPy = e.clientY;
    activeCanvas.style.cursor = "grabbing";
  }

  function onPointerMove(e) {
    if (s.dragging) {
      const dx = e.clientX - s.lastPx;
      const dy = e.clientY - s.lastPy;
      s.lastPx = e.clientX;
      s.lastPy = e.clientY;
      s.dragDist += Math.hypot(dx, dy);
      s.velY = dx * 0.0085;
      s.velX = dy * 0.0075;
      s.rotY += s.velY;
      s.rotX = Math.max(-1.15, Math.min(1.15, s.rotX + s.velX));
      return;
    }
    if (!isTouch) {
      if (!reduced) {
        const rect = container.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
        const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
        s.targetParY = nx * 0.24;
        s.targetParX = ny * 0.16;
      }
      setHovered(pickNode(e.clientX, e.clientY));
    }
  }

  function onPointerUp(e) {
    if (!s.dragging) return;
    s.dragging = false;
    activeCanvas.style.cursor = s.hoveredIdx >= 0 ? "pointer" : "grab";
    if (s.dragDist < 7) {
      const hit = pickNode(e.clientX, e.clientY);
      if (hit >= 0) {
        setHovered(hit);
        onSelectSkill(s.skills[hit].name);
      }
    }
  }

  function onPointerLeave() {
    if (!s.dragging) setHovered(-1);
    s.targetParX = 0;
    s.targetParY = 0;
  }

  function bindPointer(el) {
    if (!el || boundSet.has(el)) return;
    boundSet.add(el);
    el.addEventListener("pointerdown", onPointerDown);
    el.addEventListener("pointermove", onPointerMove);
    el.addEventListener("pointerleave", onPointerLeave);
    el.style.cursor = "grab";
  }
  bindPointer(activeCanvas);
  window.addEventListener("pointerup", onPointerUp);

  /* ==================== ANIMATION LOOP ==================== */
  let rafId = 0;
  let lastTs = 0;

  function tick(ts) {
    rafId = 0;
    if (!activeLoop()) return;
    const dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0.016;
    lastTs = ts;
    if (!reduced) s.time += dt;

    s.explodeT += ((s.exploded ? 1 : 0) - s.explodeT) * Math.min(1, dt * 7.5);
    s.parX += (s.targetParX - s.parX) * Math.min(1, dt * 6);
    s.parY += (s.targetParY - s.parY) * Math.min(1, dt * 6);

    if (!s.dragging) {
      s.rotY += s.velY;
      s.rotX = Math.max(-1.15, Math.min(1.15, s.rotX + s.velX));
      s.velX *= 0.92;
      s.velY *= 0.92;
      if (!reduced && Math.abs(s.velY) < 0.0012) {
        s.rotY += dt * (s.audioPlaying ? 0.34 : 0.18);
      }
    }

    if (s.webglActive && threeState) threeState.render();
    else render2D();

    rafId = requestAnimationFrame(tick);
  }

  function startLoop() {
    if (rafId || !activeLoop()) return;
    lastTs = 0;
    rafId = requestAnimationFrame(tick);
  }

  function renderOnce() {
    if (s.webglActive && threeState) threeState.render();
    else render2D();
  }

  const onResize = () => {
    resize2D();
    if (s.webglActive && threeState) threeState.resize();
    renderOnce();
  };
  window.addEventListener("resize", onResize, { passive: true });
  document.addEventListener("visibilitychange", () => {
    if (activeLoop()) startLoop();
  });

  const dialogObs = new MutationObserver(() => {
    if (activeLoop()) startLoop();
  });
  dialogObs.observe(document.body, { subtree: true, attributes: true, attributeFilter: ["open"] });

  const io = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => {
        s.visible = entries.some((en) => en.isIntersecting);
        if (s.visible) {
          startLoop();
          if (!s.webglTried && !saveData) tryUpgradeWebGL();
        }
      }, { threshold: 0.05 })
    : null;
  if (io) io.observe(container);

  // Instant 2D frame 0 + immediate non-blocking WebGL upgrade
  resize2D();
  emitMode("2d");
  render2D();
  startLoop();
  if (!saveData) tryUpgradeWebGL();

  return {
    setTheme(theme) {
      s.theme = theme === "light" ? "light" : "dark";
      if (s.webglActive && threeState) threeState.applyTheme();
      renderOnce();
    },
    setSkills(skills) {
      if (!Array.isArray(skills) || !skills.length) return;
      const sameLen = skills.length === s.skills.length;
      s.skills = skills;
      recomputeNodePositions();
      buildPins();
      if (s.webglActive && threeState && sameLen) threeState.syncNodeColors();
      onModeChange(s.mode, s.skills.length);
      renderOnce();
    },
    setAudioPlaying(playing) {
      s.audioPlaying = Boolean(playing);
    },
    setExploded(val) {
      s.exploded = Boolean(val);
      if (reduced) s.explodeT = s.exploded ? 1 : 0;
      startLoop();
      renderOnce();
    },
    setWireframe(val) {
      s.wireframe = Boolean(val);
      if (s.webglActive && threeState) threeState.applyWireframe();
      renderOnce();
    },
    resetView() {
      s.rotX = 0.32;
      s.rotY = 0.58;
      s.velX = 0;
      s.velY = 0;
      s.exploded = false;
      s.wireframe = false;
      if (reduced) s.explodeT = 0;
      if (s.webglActive && threeState) threeState.applyWireframe();
      setHovered(-1);
      startLoop();
      renderOnce();
    },
    getMode() {
      return s.mode;
    },
    destroy() {
      s.destroyed = true;
      if (rafId) cancelAnimationFrame(rafId);
      io?.disconnect();
      dialogObs.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointerup", onPointerUp);
      if (threeState) threeState.dispose();
    },
  };
}
