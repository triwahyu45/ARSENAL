"use strict";

/**
 * ARSENAL Interactive 3D Core & Constellation
 * - Instant zero-dependency Canvas 2D fallback (works offline, saveData, low-end, or CDN-blocked)
 * - Lazy Three.js ESM WebGL upgrade loaded on visibility/idle or first pointer interaction
 * - Pauses rAF offscreen, on hidden tab, or when a modal dialog is open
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
    rotX: 0.34,
    rotY: 0.62,
    velX: 0,
    velY: 0,
    targetRotX: 0.34,
    targetRotY: 0.62,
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
    width: 480,
    height: 360,
    dpr: 1,
    nodePositions: [],
    screenNodes: [],
  };

  function recomputeNodePositions() {
    const n = s.skills.length || 25;
    s.nodePositions = s.skills.map((sk, i) => ({
      ...fibSphere(i, n, 2.08),
      color: catColor(sk.category, i),
      skill: sk,
      phase: i * 0.43,
    }));
  }
  recomputeNodePositions();

  function dialogOpen() {
    return Boolean(document.querySelector("dialog[open]"));
  }

  function activeLoop() {
    return !s.destroyed && s.visible && !document.hidden && !dialogOpen();
  }

  function palette() {
    if (s.theme === "light") {
      return {
        bgTop: "#eef1f6",
        bgBot: "#e3e8f0",
        ring1: "#334155",
        ring2: "#64748b",
        ring3: "#e04f16",
        core: "#1e293b",
        coreEdge: "#475569",
        accent: "#e04f16",
        label: "#0f172a",
        line: "rgba(15, 23, 42, 0.14)",
        dot: "rgba(15, 23, 42, 0.10)",
      };
    }
    return {
      bgTop: "#131823",
      bgBot: "#0b0e14",
      ring1: "#8b98ad",
      ring2: "#505d73",
      ring3: "#ff7438",
      core: "#222938",
      coreEdge: "#6c7a93",
      accent: "#ff7438",
      label: "#e9eef5",
      line: "rgba(233, 238, 245, 0.13)",
      dot: "rgba(233, 238, 245, 0.08)",
    };
  }

  function emitMode(mode) {
    s.mode = mode;
    onModeChange(mode, s.skills.length);
  }

  function setHovered(idx) {
    if (idx === s.hoveredIdx) return;
    s.hoveredIdx = idx;
    canvas.style.cursor = idx >= 0 ? "pointer" : (s.dragging ? "grabbing" : "grab");
    onHoverSkill(idx >= 0 ? s.skills[idx] : null);
  }

  /* ==================== INSTANT CANVAS 2D ENGINE ==================== */
  let ctx2d = null;
  function ensure2D() {
    if (s.webglActive) return null;
    if (!ctx2d) ctx2d = canvas.getContext("2d");
    return ctx2d;
  }

  function resize2D() {
    const rect = container.getBoundingClientRect();
    const w = Math.max(200, Math.round(rect.width || 480));
    const h = Math.max(200, Math.round(rect.height || 360));
    const dpr = Math.min(window.devicePixelRatio || 1, isTouch ? 1.5 : 2);
    s.width = w;
    s.height = h;
    s.dpr = dpr;
    if (!s.webglActive) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
    }
  }

  function project3(x, y, z, rx, ry, cx, cy, scale) {
    const cosy = Math.cos(ry), siny = Math.sin(ry);
    const x1 = x * cosy - z * siny;
    const z1 = x * siny + z * cosy;
    const cosx = Math.cos(rx), sinx = Math.sin(rx);
    const y2 = y * cosx - z1 * sinx;
    const z2 = y * sinx + z1 * cosx;
    const fov = 5.8;
    const p = fov / (fov + z2 + 0.6);
    return { x: cx + x1 * scale * p, y: cy - y2 * scale * p, z: z2, p };
  }

  function drawRing2D(ctx, r, tiltX, tiltZ, segs, color, lineW, rx, ry, cx, cy, scale, dashed) {
    ctx.beginPath();
    const cxT = Math.cos(tiltX), sxT = Math.sin(tiltX);
    const czT = Math.cos(tiltZ), szT = Math.sin(tiltZ);
    for (let i = 0; i <= segs; i += 1) {
      const a = (i / segs) * Math.PI * 2;
      let x = Math.cos(a) * r;
      let y = 0;
      let z = Math.sin(a) * r;
      const y1 = y * cxT - z * sxT;
      const z1 = y * sxT + z * cxT;
      const x2 = x * czT - y1 * szT;
      const y2 = x * szT + y1 * czT;
      const pt = project3(x2, y2, z1, rx, ry, cx, cy, scale);
      if (i === 0) ctx.moveTo(pt.x, pt.y);
      else ctx.lineTo(pt.x, pt.y);
    }
    ctx.strokeStyle = color;
    ctx.lineWidth = lineW;
    ctx.setLineDash(dashed ? [4, 5] : []);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  function render2D() {
    const ctx = ensure2D();
    if (!ctx) return;
    const { width: w, height: h, dpr } = s;
    const pal = palette();
    ctx.save();
    ctx.scale(dpr, dpr);

    // Subtle radial backdrop
    const grad = ctx.createRadialGradient(w * 0.5, h * 0.48, 12, w * 0.5, h * 0.5, Math.max(w, h) * 0.68);
    grad.addColorStop(0, pal.bgTop);
    grad.addColorStop(1, pal.bgBot);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Gentle pulse
    const audioBeat = s.audioPlaying && !reduced ? (0.045 * Math.sin(s.time * 4.4) + 0.025 * Math.sin(s.time * 8.8)) : 0;
    const cx = w * 0.5;
    const cy = h * 0.49;
    const scale = Math.min(w, h) * (0.165 + s.explodeT * -0.022);
    const rx = s.rotX;
    const ry = s.rotY;

    // Subtle ambient glow under core
    const glowR = scale * (1.85 + audioBeat * 2.4 + s.explodeT * 0.4);
    const glow = ctx.createRadialGradient(cx, cy, 4, cx, cy, glowR);
    glow.addColorStop(0, hexToRgba(pal.accent, s.theme === "light" ? 0.14 : 0.22 + audioBeat * 1.4));
    glow.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    // Coaxial rings
    const rScale = 1 + s.explodeT * 0.28 + audioBeat * 0.35;
    drawRing2D(ctx, 1.56 * rScale, 0.55 + s.time * 0.12, 0.25, 64, pal.ring1, s.wireframe ? 1.1 : 1.9, rx, ry, cx, cy, scale, s.wireframe);
    drawRing2D(ctx, 1.24 * (1 + s.explodeT * 0.18), -0.78, s.time * -0.18, 56, pal.ring2, 1.5, rx, ry, cx, cy, scale, s.wireframe);
    drawRing2D(ctx, 0.96 * (1 + s.explodeT * 0.1 + audioBeat * 0.6), 1.18 + s.time * 0.22, 0.1, 48, pal.ring3, s.wireframe ? 1.2 : 2.1, rx, ry, cx, cy, scale, false);

    // Core octahedron wireframe/faceted
    const coreR = 0.56 * (1 + audioBeat * 0.9 - s.explodeT * 0.08);
    const verts = [
      [0, coreR, 0], [0, -coreR, 0],
      [coreR, 0, 0], [-coreR, 0, 0],
      [0, 0, coreR], [0, 0, -coreR],
    ].map(([vx, vy, vz]) => project3(vx, vy, vz, rx + s.time * 0.08, ry + s.time * 0.14, cx, cy, scale));
    const faces = [
      [0, 2, 4], [0, 4, 3], [0, 3, 5], [0, 5, 2],
      [1, 4, 2], [1, 3, 4], [1, 5, 3], [1, 2, 5],
    ];
    faces.sort((a, b) => {
      const za = (verts[a[0]].z + verts[a[1]].z + verts[a[2]].z) / 3;
      const zb = (verts[b[0]].z + verts[b[1]].z + verts[b[2]].z) / 3;
      return zb - za;
    });
    for (const [i0, i1, i2] of faces) {
      const p0 = verts[i0], p1 = verts[i1], p2 = verts[i2];
      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      ctx.lineTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.closePath();
      if (!s.wireframe) {
        const shade = Math.max(0.25, Math.min(1, 0.72 - ((p0.z + p1.z + p2.z) / 3) * 0.55));
        ctx.fillStyle = s.theme === "light"
          ? `rgba(30, 41, 59, ${0.14 + shade * 0.25})`
          : `rgba(52, 66, 92, ${0.28 + shade * 0.36})`;
        ctx.fill();
      }
      ctx.strokeStyle = s.wireframe ? pal.accent : pal.coreEdge;
      ctx.lineWidth = s.wireframe ? 1.15 : 1;
      ctx.stroke();
    }

    // Orbiting 25 skill satellites + leader spokes when exploded
    const expMult = 1 + s.explodeT * 0.42;
    const projected = s.nodePositions.map((n, idx) => {
      const bob = reduced ? 0 : Math.sin(s.time * 1.4 + n.phase) * 0.045;
      const pt = project3(n.x * expMult, (n.y + bob) * expMult, n.z * expMult, rx, ry, cx, cy, scale);
      return { ...pt, idx, color: n.color, skill: n.skill };
    });
    s.screenNodes = projected;

    // Leader lines
    ctx.strokeStyle = pal.line;
    ctx.lineWidth = s.explodeT > 0.2 ? 0.9 : 0.65;
    for (const n of projected) {
      if (s.explodeT > 0.08 || n.idx === s.hoveredIdx) {
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(n.x, n.y);
        ctx.strokeStyle = n.idx === s.hoveredIdx ? pal.accent : pal.line;
        ctx.stroke();
      }
    }

    projected.sort((a, b) => b.z - a.z);
    for (const n of projected) {
      const isHov = n.idx === s.hoveredIdx;
      const baseR = (isHov ? 7.2 : 4.2) * Math.max(0.7, Math.min(1.3, n.p));
      if (isHov) {
        ctx.beginPath();
        ctx.arc(n.x, n.y, baseR + 5, 0, Math.PI * 2);
        ctx.fillStyle = hexToRgba(n.color, 0.28);
        ctx.fill();
      }
      ctx.beginPath();
      ctx.arc(n.x, n.y, baseR, 0, Math.PI * 2);
      ctx.fillStyle = n.color;
      ctx.globalAlpha = n.z > 1.0 ? 0.45 : (n.z > 0.2 ? 0.78 : 1);
      ctx.fill();
      ctx.globalAlpha = 1;
      if (isHov) {
        ctx.font = '600 11px "JetBrains Mono", ui-monospace, monospace';
        const tw = ctx.measureText(n.skill.name).width + 12;
        const lx = Math.max(8, Math.min(w - tw - 8, n.x - tw / 2));
        const ly = Math.max(36, n.y - baseR - 24);
        ctx.fillStyle = s.theme === "light" ? "rgba(255,255,255,0.92)" : "rgba(15,19,27,0.92)";
        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect ? ctx.roundRect(lx, ly, tw, 19, 5) : ctx.rect(lx, ly, tw, 19);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = pal.label;
        ctx.fillText(n.skill.name, lx + 6, ly + 13);
      }
    }
    ctx.restore();
  }

  /* ==================== LAZY THREE.JS WEBGL ENGINE ==================== */
  let threeState = null;

  async function tryUpgradeWebGL() {
    if (s.webglTried || s.destroyed || saveData) return;
    s.webglTried = true;

    // Pre-check WebGL support without creating permanent errors
    const probe = document.createElement("canvas");
    const glOk = Boolean(probe.getContext("webgl2") || probe.getContext("webgl"));
    if (!glOk) return;

    try {
      const THREE = await import(THREE_CDN);
      if (s.destroyed) return;

      // Replace canvas node cleanly so 2D context never conflicts with WebGL context
      const glCanvas = document.createElement("canvas");
      glCanvas.id = "core3d-canvas";
      glCanvas.setAttribute("aria-label", canvas.getAttribute("aria-label") || "Interactive 3D ARSENAL skill core");
      canvas.replaceWith(glCanvas);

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
      renderer.toneMappingExposure = 1.08;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(40, s.width / s.height, 0.1, 40);
      camera.position.set(0, 0.25, 6.2);

      // Lights
      const amb = new THREE.AmbientLight(0xdbe6f6, s.theme === "light" ? 0.95 : 0.65);
      const key = new THREE.DirectionalLight(0xfff1e6, s.theme === "light" ? 1.45 : 1.75);
      key.position.set(4, 5, 5);
      const rim = new THREE.DirectionalLight(0x7aa2f7, s.theme === "light" ? 0.55 : 0.95);
      rim.position.set(-4, -2, -4);
      const pulseLight = new THREE.PointLight(0xff7438, s.theme === "light" ? 0.8 : 1.5, 9);
      pulseLight.position.set(0, 0, 1.5);
      scene.add(amb, key, rim, pulseLight);

      const root = new THREE.Group();
      scene.add(root);

      // Central precision faceted core
      const coreMat = new THREE.MeshStandardMaterial({
        color: s.theme === "light" ? 0x263449 : 0x2b3446,
        metalness: 0.72,
        roughness: 0.28,
        flatShading: true,
        wireframe: s.wireframe,
      });
      const coreMesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.62, 0), coreMat);
      root.add(coreMesh);

      // Inner glowing energy octahedron
      const innerMat = new THREE.MeshStandardMaterial({
        color: s.theme === "light" ? 0xe04f16 : 0xff7438,
        emissive: s.theme === "light" ? 0xe04f16 : 0xff7438,
        emissiveIntensity: s.theme === "light" ? 0.45 : 0.85,
        metalness: 0.2,
        roughness: 0.35,
        wireframe: true,
      });
      const innerMesh = new THREE.Mesh(new THREE.IcosahedronGeometry(0.76, 0), innerMat);
      root.add(innerMesh);

      // Coaxial mechanical gimbal rings
      const ringMat1 = new THREE.MeshStandardMaterial({
        color: s.theme === "light" ? 0x475569 : 0x8b98ad,
        metalness: 0.82,
        roughness: 0.24,
        wireframe: s.wireframe,
      });
      const ringMat2 = new THREE.MeshStandardMaterial({
        color: s.theme === "light" ? 0x64748b : 0x526078,
        metalness: 0.78,
        roughness: 0.3,
        wireframe: s.wireframe,
      });
      const ringMat3 = new THREE.MeshStandardMaterial({
        color: s.theme === "light" ? 0xe04f16 : 0xff7438,
        emissive: s.theme === "light" ? 0xe04f16 : 0xff7438,
        emissiveIntensity: s.theme === "light" ? 0.25 : 0.48,
        metalness: 0.45,
        roughness: 0.3,
        wireframe: s.wireframe,
      });

      const ring1 = new THREE.Mesh(new THREE.TorusGeometry(1.56, 0.045, 14, 72), ringMat1);
      ring1.rotation.set(0.55, 0, 0.25);
      const ring2 = new THREE.Mesh(new THREE.TorusGeometry(1.24, 0.04, 14, 64), ringMat2);
      ring2.rotation.set(-0.78, 0.25, 0);
      const ring3 = new THREE.Mesh(new THREE.TorusGeometry(0.98, 0.032, 12, 56), ringMat3);
      ring3.rotation.set(1.18, 0, 0.1);
      root.add(ring1, ring2, ring3);

      // Instanced orbital fasteners on ring1 (adds tactile machined detail in 1 draw call)
      const boltGeo = new THREE.CylinderGeometry(0.035, 0.035, 0.11, 6);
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

      // Instanced 25 orbiting skill satellites (1 draw call, per-instance color!)
      const nodeGeo = new THREE.IcosahedronGeometry(0.115, 1);
      const nodeMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        metalness: 0.25,
        roughness: 0.35,
        emissive: 0x11151d,
        emissiveIntensity: 0.35,
      });
      let nodeCount = s.nodePositions.length;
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

      // Thin orbital constellation ring lines (1 draw call)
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

      // Raycaster for crisp hover/click selection
      const raycaster = new THREE.Raycaster();
      const pointer = new THREE.Vector2(-10, -10);

      function handleContextLost(ev) {
        ev.preventDefault();
        s.webglActive = false;
        threeState = null;
        // Restore a clean 2D fallback canvas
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
        THREE,
        renderer,
        scene,
        camera,
        root,
        coreMesh,
        innerMesh,
        ring1,
        ring2,
        ring3,
        nodeMesh,
        spokes,
        lineMat,
        coreMat,
        innerMat,
        ringMat1,
        ringMat2,
        ringMat3,
        amb,
        key,
        rim,
        pulseLight,
        raycaster,
        pointer,
        dummy,
        syncNodeColors,
        applyTheme() {
          const isLight = s.theme === "light";
          amb.intensity = isLight ? 0.95 : 0.65;
          key.intensity = isLight ? 1.45 : 1.75;
          rim.intensity = isLight ? 0.55 : 0.95;
          coreMat.color.setHex(isLight ? 0x263449 : 0x2b3446);
          ringMat1.color.setHex(isLight ? 0x475569 : 0x8b98ad);
          ringMat2.color.setHex(isLight ? 0x64748b : 0x526078);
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
          const w = Math.max(200, Math.round(rect.width || 480));
          const h = Math.max(200, Math.round(rect.height || 360));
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
          root.rotation.x = s.rotX;
          root.rotation.y = s.rotY;

          const exp = s.explodeT;
          coreMesh.rotation.y = s.time * 0.25;
          coreMesh.scale.setScalar(1 + beat * 0.7 - exp * 0.08);
          innerMesh.rotation.x = -s.time * 0.34;
          innerMesh.rotation.z = s.time * 0.2;
          innerMesh.scale.setScalar(1 + beat * 1.15 + exp * 0.16);
          innerMat.emissiveIntensity = (s.theme === "light" ? 0.42 : 0.8) + beat * 2.5;
          pulseLight.intensity = (s.theme === "light" ? 0.75 : 1.45) + beat * 4.2;

          ring1.rotation.z = 0.25 + s.time * 0.14;
          ring1.scale.setScalar(1 + exp * 0.24);
          ring2.rotation.y = 0.25 - s.time * 0.18;
          ring2.scale.setScalar(1 + exp * 0.15);
          ring3.rotation.x = 1.18 + s.time * 0.24;
          ring3.scale.setScalar(1 + exp * 0.08 + beat * 0.45);

          const expMult = 1 + exp * 0.36;
          const posArr = spokes.geometry.attributes.position.array;
          const n = s.nodePositions.length;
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
          }
          nodeMesh.instanceMatrix.needsUpdate = true;
          spokes.geometry.attributes.position.needsUpdate = true;
          lineMat.opacity = exp > 0.08 ? 0.28 : 0.08;

          renderer.render(scene, camera);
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
      // Clean silent fallback to 2D Canvas if CDN blocked or WebGL failed
      s.webglActive = false;
      emitMode("2d");
    }
  }

  /* ==================== POINTER & HIT-TESTING ==================== */
  let activeCanvas = canvas;
  const boundSet = new WeakSet();

  function pickNode(clientX, clientY) {
    if (s.webglActive && threeState) {
      return threeState.pickNode(clientX, clientY);
    }
    const rect = activeCanvas.getBoundingClientRect();
    const px = clientX - rect.left;
    const py = clientY - rect.top;
    let best = -1;
    let bestD = 18;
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

    // Spring-interpolate explode state
    const targetExp = s.exploded ? 1 : 0;
    s.explodeT += (targetExp - s.explodeT) * Math.min(1, dt * 7.5);

    // Gentle inertia & idle rotation
    if (!s.dragging) {
      s.rotY += s.velY;
      s.rotX = Math.max(-1.15, Math.min(1.15, s.rotX + s.velX));
      s.velX *= 0.92;
      s.velY *= 0.92;
      if (!reduced && Math.abs(s.velY) < 0.0012) {
        s.rotY += dt * (s.audioPlaying ? 0.36 : 0.19);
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

  /* ==================== OBSERVERS & LIFECYCLE ==================== */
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
          if (!s.webglTried && !saveData) scheduleUpgrade();
        }
      }, { threshold: 0.05 })
    : null;
  if (io) io.observe(container);

  function scheduleUpgrade() {
    if (s.webglTried || s.destroyed || saveData) return;
    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(() => tryUpgradeWebGL(), { timeout: 900 });
    } else {
      window.setTimeout(() => tryUpgradeWebGL(), 180);
    }
  }

  // Paint instant 2D frame immediately on mount
  resize2D();
  emitMode("2d");
  render2D();
  startLoop();
  scheduleUpgrade();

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
      s.rotX = 0.34;
      s.rotY = 0.62;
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
