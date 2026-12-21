"use strict";
const $ = (id) => document.getElementById(id);
const categories = ["All","Video & Motion","Audio & SFX","Content & Growth","Design & Web","3D, VRoid & CAD","Robotics, CV & RE","Cloud GPU","DevOps & Ops"];
const installRepo = "https://github.com/triwahyu45/ARSENAL.git";
const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const hoverFine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const isTouch = window.matchMedia("(pointer: coarse)").matches;

const I18N = {
  en: {
    navDemos: "Demos", navAudio: "Audio", navStacks: "Stacks", navSkills: "Skills", navSupport: "Support",
    heroBadge: "OPEN SOURCE · LOCAL-FIRST AGENT SKILLS",
    heroEm: "23 free", heroRest: "skills built for real outputs",
    heroLede: "Watch finished clips made with ARSENAL, play our original generated soundtracks, pick a workflow combo, and install only what your agent needs.",
    ctaDemos: "Watch real demos ↓", ctaPlay: "♪ Play Soundtrack", ctaPause: "⏸ Pause Soundtrack", ctaSupport: "♥ Support & Donate",
    audioCue: "♪ Tap: play Gundul Pacul",
    statFlagships: "Flagships", statDemos: "Demos", statTracks: "Tracks", statLicense: "License",
    tfAll: "All (36)", tfDaerah: "Regional (31)", tfBand: "Full Band (5)",
    openQueue: "☰ All 36", queueTitle: "Song List (36)", searchTracks: "Search song title...",
    tapQueue: "· Tap for list · swipe to skip", queueEmpty: "No songs match your search.",
    installTitle: "Install ARSENAL", targetLabel: "Target", tabSingle: "Single Skill",
    gitReq: "Git required · free & open source", copyInstall: "Copy Install",
    soundLabel: "ORIGINAL AUDIO LAB", soundTitle: "Listen while you explore",
    soundHint: "Generated & composed in-house with our audio workflow — tap play to turn on the vibe.",
    showLabel: "REAL OUTPUTS", showTitle: "See it in action",
    ioInput: "INPUT", ioOutput: "OUTPUT", skillsUsed: "SKILLS USED",
    examplePrompt: "EXAMPLE PROMPT", copyPrompt: "Copy Prompt",
    buildLabel: "WORKFLOW COMBOS", buildTitle: "What do you want to build?",
    buildHint: "Pick a goal to get the exact skill combo, prompt, and install command.",
    comboSkills: "COMBO SKILLS", starterPrompt: "STARTER PROMPT",
    installCombo: "INSTALL THIS COMBO", copyCombo: "Copy Combo",
    catLabel: "THE CATALOG", catTitle: "Explore all 23 skills",
    searchPlaceholder: "Search skills or tools ( / )", hasDemo: "▶ Has demo",
    startLabel: "QUICK START", startTitle: "From install to first output",
    s1Title: "Install", s1Body: "Pick your agent and shell above (or grab a mission combo), then run the command in your terminal.",
    s2Title: "Ask with a prompt", s2Body: "Copy any starter prompt from the demos or skill drawers into Antigravity, OpenCode, Claude Code, or Codex.",
    s3Title: "Updates & privacy", s3Body: "Optional read-only update check runs at most once every 7 days. Zero telemetry; feedback is strictly opt-in.",
    privacyLine: "Every release passes a local secret scan and SkillSpector audit before pushing to GitHub.",
    supLabel: "SUPPORT THE CREATOR", supTitle: "Built from scratch. Free forever.",
    supNote: "Honestly, building, testing, documenting, and maintaining 23+ real-world AI skills takes huge time, hardware, and sleepless nights. Everything stays 100% free & MIT licensed — if ARSENAL helps your work, even a small coffee/tip truly keeps me going and funds future updates. Kind feedback and a GitHub Star mean the world too!",
    supGlobalBadge: "🌍 GLOBAL · RECOMMENDED",
    supGlobalPay: "PayPal · Visa · Mastercard · Amex · UnionPay · Apple Pay · Google Pay",
    supBtnGlobal: "Support Globally ↗",
    supIdBadge: "🇮🇩 INDONESIA", supIdBadge2: "🇮🇩 INDONESIA",
    supTrakteerPay: "QRIS · GoPay · DANA · OVO · Bank Transfer (international cards limited)",
    supBtnTrakteer: "Treat a Coffee on Trakteer ↗",
    supSaweriaPay: "QRIS · GoPay · DANA · OVO · ShopeePay · Virtual Account",
    supBtnSaweria: "Support on Saweria ↗",
    supStar: "⭐ Star on GitHub", supFeedback: "💬 Leave Kind Feedback / Bug Report",
    tryAgent: "TRY ASKING YOUR AGENT", includedTools: "Included tools and materials", copySkillInstall: "Copy Skill Install",
    copied: "Copied ✓",
    countTpl: (m, t, d) => m ? m + " of " + t + " skills" + (d ? " with demo video" : "") : "No matching skills. Try another search or clear filters.",
  },
  id: {
    navDemos: "Demo", navAudio: "Audio", navStacks: "Kombo", navSkills: "Skill", navSupport: "Dukung",
    heroBadge: "OPEN SOURCE · SKILL AGENT LOKAL",
    heroEm: "23 skill", heroRest: "gratis buat hasil nyata",
    heroLede: "Tonton hasil video asli ARSENAL, putar musik soundtrack karya sendiri, pilih paket kombo sesuai kebutuhan, lalu install cuma skill yang kamu pakai.",
    ctaDemos: "Lihat demo asli ↓", ctaPlay: "♪ Putar Musik", ctaPause: "⏸ Jeda Musik", ctaSupport: "♥ Dukung & Donasi",
    audioCue: "♪ Ketuk: putar Gundul Pacul",
    statFlagships: "Flagship", statDemos: "Demo", statTracks: "Lagu", statLicense: "Lisensi",
    tfAll: "Semua (36)", tfDaerah: "Lagu Daerah (31)", tfBand: "Musik Band (5)",
    openQueue: "☰ Semua 36", queueTitle: "Daftar Lagu (36)", searchTracks: "Cari judul lagu...",
    tapQueue: "· Ketuk buat daftar · geser buat ganti", queueEmpty: "Lagu tidak ditemukan.",
    installTitle: "Install ARSENAL", targetLabel: "Agent", tabSingle: "1 Skill",
    gitReq: "Perlu Git · gratis & open source", copyInstall: "Salin Perintah",
    soundLabel: "LAB AUDIO ASLI", soundTitle: "Dengerin musik sambil eksplor",
    soundHint: "Musik dibuat & digenerate sendiri dengan alur audio kami — klik play biar web nggak sepi.",
    showLabel: "HASIL ASLI", showTitle: "Lihat saat dipakai",
    ioInput: "MASUKAN", ioOutput: "HASIL", skillsUsed: "SKILL DIPAKAI",
    examplePrompt: "CONTOH PROMPT", copyPrompt: "Salin Prompt",
    buildLabel: "KOMBO WORKFLOW", buildTitle: "Kamu mau bikin apa?",
    buildHint: "Pilih tujuan buat langsung dapat urutan skill, contoh prompt, dan perintah install gabungan.",
    comboSkills: "SKILL DALAM KOMBO", starterPrompt: "PROMPT AWAL",
    installCombo: "INSTALL KOMBO INI", copyCombo: "Salin Kombo",
    catLabel: "KATALOG SKILL", catTitle: "Jelajahi semua 23 skill",
    searchPlaceholder: "Cari skill atau alat ( / )", hasDemo: "▶ Ada demo",
    startLabel: "MULAI CEPAT", startTitle: "Dari install sampai hasil pertama",
    s1Title: "Install", s1Body: "Pilih agent dan shell di atas (atau pakai kombo), lalu jalankan perintahnya di terminal.",
    s2Title: "Pakai prompt", s2Body: "Salin contoh prompt dari demo atau detail skill ke Antigravity, OpenCode, Claude Code, atau Codex.",
    s3Title: "Update & privasi", s3Body: "Cek update opsional hanya baca maksimal 7 hari sekali. Nol telemetri; feedback cuma jalan kalau kamu izinkan.",
    privacyLine: "Setiap rilis melewati scan secret lokal dan audit SkillSpector sebelum dipush ke GitHub.",
    supLabel: "DUKUNG PEMBUATNYA", supTitle: "Dibikin dari nol. Tetap gratis.",
    supNote: "Jujur, bikin, menguji, merapikan, dan update 23+ skill AI ini butuh banyak waktu, perangkat, dan begadang. Semua tetap aku bagikan 100% gratis & open source (MIT) — kalau ARSENAL membantu kerjaanmu, traktir kopi/donasi kecil aja sudah sangat berarti buat terus lanjut update. Feedback positif & bintang di GitHub juga sangat aku harapkan!",
    supGlobalBadge: "🌍 GLOBAL · INTERNASIONAL",
    supGlobalPay: "PayPal · Visa · Mastercard · Amex · UnionPay · Apple Pay · Google Pay",
    supBtnGlobal: "Dukung dari Luar Negeri ↗",
    supIdBadge: "🇮🇩 INDONESIA", supIdBadge2: "🇮🇩 INDONESIA",
    supTrakteerPay: "QRIS · GoPay · DANA · OVO · Transfer Bank (kartu luar negeri terbatas)",
    supBtnTrakteer: "Traktir Kopi di Trakteer ↗",
    supSaweriaPay: "QRIS · GoPay · DANA · OVO · ShopeePay · Virtual Account",
    supBtnSaweria: "Dukung lewat Saweria ↗",
    supStar: "⭐ Beri Bintang di GitHub", supFeedback: "💬 Kirim Feedback / Laporan Bug",
    tryAgent: "COBA TANYA KE AGENTMU", includedTools: "Alat dan materi di dalamnya", copySkillInstall: "Salin Install Skill",
    copied: "Tersalin ✓",
    countTpl: (m, t, d) => m ? m + " dari " + t + " skill" + (d ? " dengan video demo" : "") : "Tidak ada skill yang cocok. Coba kata kunci atau filter lain.",
  }
};

function detectLang() {
  try {
    const saved = localStorage.getItem("arsenal_lang");
    if (saved === "id" || saved === "en") return saved;
  } catch {}
  const langs = navigator.languages?.length ? navigator.languages : [navigator.language || "en"];
  for (const l of langs) {
    const low = String(l).toLowerCase();
    if (low.startsWith("id") || low.startsWith("ms") || low.startsWith("jv") || low.startsWith("su")) return "id";
  }
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    if (/Jakarta|Makassar|Jayapura|Pontianak/i.test(tz)) return "id";
  } catch {}
  return "en";
}

function applyLang(lang) {
  state.lang = lang === "id" ? "id" : "en";
  document.documentElement.lang = state.lang;
  const dict = I18N[state.lang];
  for (const el of document.querySelectorAll("[data-i18n]")) {
    const key = el.dataset.i18n;
    if (dict[key]) {
      el.textContent = dict[key];
      if (!REDUCED && el.dataset.wordRevealed === "1") {
        animateWordReveal(el, true);
      }
    }
  }
  $("search").placeholder = dict.searchPlaceholder;
  if ($("queue-search")) $("queue-search").placeholder = dict.searchTracks;
  if ($("audio-cue")) $("audio-cue").textContent = dict.audioCue;
  $("lang-toggle").textContent = state.lang === "id" ? "ID · EN" : "EN · ID";
  $("lang-toggle").title = state.lang === "id" ? "Switch to English" : "Ganti ke Bahasa Indonesia";
  syncAudioUI();
  if (state.tracks.length) {
    renderTracks();
    renderQueueList();
  }
  if (state.skills.length) renderCards();
  try { localStorage.setItem("arsenal_lang", state.lang); } catch {}
}

const state = {
  lang: "en",
  skills: [],
  showcase: [],
  missions: [],
  tracks: [],
  trackGroup: "all",
  queueGroup: "all",
  trackLoading: false,
  trackIndex: 0,
  clipIndex: 0,
  missionId: "video",
  category: "All",
  demoOnly: false,
  mode: "windows",
  detail: null,
};

const filters = $("filters");
const dialog = $("detail");
const audio = $("bg-audio");
let previousFocus = null;
let audioCtx = null;
let analyser = null;
let vizRaf = 0;
let userPaused = false;
const trackBlobCache = new Map();
const TRACK_CACHE_NAME = "arsenal-audio-v1";

function cacheTrackInBackground(src) {
  if (trackBlobCache.has(src) || !("caches" in window)) return;
  caches.open(TRACK_CACHE_NAME).then(async (cache) => {
    const existing = await cache.match(src);
    if (existing) {
      const blob = await existing.blob();
      trackBlobCache.set(src, URL.createObjectURL(blob));
      return;
    }
    const resp = await fetch(src);
    if (resp.ok) cache.put(src, resp).catch(() => {});
  }).catch(() => {});
}

async function resolveFastTrackUrl(src) {
  if (trackBlobCache.has(src)) return trackBlobCache.get(src);
  if ("caches" in window) {
    try {
      const cache = await caches.open(TRACK_CACHE_NAME);
      const cached = await cache.match(src);
      if (cached) {
        const blob = await cached.blob();
        const url = URL.createObjectURL(blob);
        trackBlobCache.set(src, url);
        return url;
      }
    } catch {}
  }
  // Never block playback waiting for full MP3 download: stream directly & cache silently!
  return src;
}

if (isTouch || navigator.connection?.saveData) {
  $("stage-video").preload = "none";
}

function node(tag, text, className) {
  const el = document.createElement(tag);
  if (text !== undefined && text !== null && text !== "") el.textContent = text;
  if (className) el.className = className;
  return el;
}

/* SILKY GPU-ONLY MOTION: SCROLL REVEAL, WORD REVEAL & POINTER SPOTLIGHT */
const TILT_SELECTOR = ".card, .track-card, .support-card, .hero-emblem";
const WORD_EASE = "cubic-bezier(0.16, 1, 0.3, 1)";

function wrapWords(el) {
  if (el.children.length > 0 && !el.querySelector(".reveal-word")) return null;
  const text = el.textContent;
  if (!text || !text.trim()) return null;
  const frag = document.createDocumentFragment();
  const words = [];
  for (const part of text.split(/(\s+)/)) {
    if (!part) continue;
    if (/^\s+$/.test(part)) {
      frag.append(part);
    } else {
      const span = document.createElement("span");
      span.className = "reveal-word";
      span.textContent = part;
      span.style.display = "inline-block";
      span.style.willChange = "transform, opacity";
      frag.append(span);
      words.push(span);
    }
  }
  if (!words.length) return null;
  el.replaceChildren(frag);
  return words;
}

function animateWordReveal(el, fast = false) {
  if (REDUCED) return;
  const words = wrapWords(el);
  if (!words) return;
  el.dataset.wordRevealed = "1";
  const dur = fast ? 260 : 420;
  const step = fast ? 22 : 34;
  const maxDelay = fast ? 140 : 240;
  const y = fast ? 7 : 11;
  words.forEach((w, idx) => {
    const delay = Math.min(idx * step, maxDelay);
    w.classList.remove("word-in");
    if (typeof w.animate === "function") {
      w.style.opacity = "0";
      w.style.transform = "translate3d(0," + y + "px,0)";
      const anim = w.animate(
        [
          { opacity: 0, transform: "translate3d(0," + y + "px,0)" },
          { opacity: 1, transform: "translate3d(0,0,0)" },
        ],
        { duration: dur, delay, easing: WORD_EASE, fill: "forwards" }
      );
      anim.onfinish = () => {
        w.style.opacity = "";
        w.style.transform = "";
        w.style.willChange = "";
        w.classList.add("word-in");
        anim.cancel();
      };
    } else {
      w.style.opacity = "1";
      w.style.transform = "translate3d(0,0,0)";
      w.style.willChange = "";
      w.classList.add("word-in");
    }
  });
}

function pulseWordHover(el) {
  if (REDUCED || el.dataset.wordHovering === "1") return;
  const words = el.querySelectorAll(".reveal-word");
  const targets = words.length ? words : [el];
  el.dataset.wordHovering = "1";
  let done = 0;
  targets.forEach((t, idx) => {
    if (typeof t.animate !== "function") {
      done += 1;
      return;
    }
    const anim = t.animate(
      [
        { opacity: 1, transform: "translate3d(0,0,0)" },
        { opacity: 0.72, transform: "translate3d(0,-2px,0)" },
        { opacity: 1, transform: "translate3d(0,0,0)" },
      ],
      { duration: 300, delay: Math.min(idx * 18, 120), easing: WORD_EASE }
    );
    anim.onfinish = () => {
      done += 1;
      if (done >= targets.length) el.dataset.wordHovering = "0";
    };
  });
  setTimeout(() => { el.dataset.wordHovering = "0"; }, 500);
}

function resetTilt(el) {
  if (!el) return;
  el.style.removeProperty("--mx");
  el.style.removeProperty("--my");
  el.style.removeProperty("--rx");
  el.style.removeProperty("--ry");
}

function bindPointerSpotlight() {
  if (!hoverFine || REDUCED) return;
  let activeEl = null;
  let rafId = 0;
  let pending = null;

  const flush = () => {
    rafId = 0;
    if (!pending) return;
    const { el, x, y } = pending;
    pending = null;
    if (!el.isConnected) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = Math.max(0, Math.min(1, (x - rect.left) / rect.width));
    const py = Math.max(0, Math.min(1, (y - rect.top) / rect.height));
    el.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
    el.style.setProperty("--my", (py * 100).toFixed(1) + "%");
    el.style.setProperty("--rx", ((px - 0.5) * 5).toFixed(2) + "deg");
    el.style.setProperty("--ry", ((0.5 - py) * 5).toFixed(2) + "deg");
  };

  document.addEventListener("pointermove", (ev) => {
    if (ev.pointerType && ev.pointerType !== "mouse" && ev.pointerType !== "pen") return;
    const target = ev.target?.closest?.(TILT_SELECTOR) || null;
    if (activeEl && activeEl !== target) resetTilt(activeEl);
    activeEl = target;
    if (!target) return;
    pending = { el: target, x: ev.clientX, y: ev.clientY };
    if (!rafId) rafId = requestAnimationFrame(flush);
  }, { passive: true });

  const clearActive = () => {
    if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
    pending = null;
    resetTilt(activeEl);
    activeEl = null;
  };
  document.documentElement.addEventListener("pointerleave", clearActive, { passive: true });
  window.addEventListener("blur", clearActive, { passive: true });
}

function initMotion() {
  // Staggered scroll-reveal sections
  const reveals = document.querySelectorAll(".reveal");
  if (REDUCED || !("IntersectionObserver" in window)) {
    for (const el of reveals) el.classList.add("is-visible", "in-view");
  } else {
    const ro = new IntersectionObserver((entries) => {
      let batchIdx = 0;
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const el = e.target;
        const delay = Math.min(batchIdx * 65, 260);
        batchIdx += 1;
        if (delay > 0) {
          el.style.transitionDelay = delay + "ms";
          setTimeout(() => { el.style.transitionDelay = ""; }, delay + 600);
        }
        el.classList.add("is-visible", "in-view");
        ro.unobserve(el);
      }
    }, { threshold: 0.05, rootMargin: "0px 0px 40px 0px" });
    for (const el of reveals) ro.observe(el);
  }

  // Crisp word-reveal for headings & labels (keeps textContent / i18n intact)
  const viewWordEls = document.querySelectorAll("[data-reveal-words], [data-decrypt='view'], [data-decrypt='both']");
  if (!REDUCED && "IntersectionObserver" in window) {
    const wo = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        animateWordReveal(e.target, false);
        wo.unobserve(e.target);
      }
    }, { threshold: 0.15 });
    for (const el of viewWordEls) wo.observe(el);
  }
  if (hoverFine && !REDUCED) {
    for (const el of document.querySelectorAll("[data-decrypt='hover'], [data-decrypt='both']")) {
      el.addEventListener("pointerenter", () => pulseWordHover(el));
    }
  }

  // Lightweight desktop spotlight & gentle tilt
  bindPointerSpotlight();

  // Crisp 600ms cubic ease-out hero stat count-up
  if (!REDUCED) {
    for (const dd of document.querySelectorAll("[data-count]")) {
      const target = Number(dd.dataset.count);
      if (!Number.isFinite(target)) continue;
      const start = performance.now();
      const dur = 600;
      const tick = (now) => {
        const t = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        dd.textContent = String(t < 1 ? Math.round(target * eased) : target);
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
  }
}

/* SOUNDTRACK JUKEBOX & WEB AUDIO VISUALIZER */
function fmtTime(sec) {
  if (!isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return m + ":" + String(s).padStart(2, "0");
}

function setupAnalyser() {
  if (analyser) return;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  try {
    audioCtx = new AC();
    const src = audioCtx.createMediaElementSource(audio);
    analyser = audioCtx.createAnalyser();
    analyser.fftSize = 64;
    src.connect(analyser);
    analyser.connect(audioCtx.destination);
  } catch {
    analyser = null;
  }
}

function driveViz() {
  cancelAnimationFrame(vizRaf);
  const bars = $("dock-viz").children;
  if (!analyser || audio.paused) {
    for (const b of bars) b.style.height = "";
    return;
  }
  const bins = new Uint8Array(analyser.frequencyBinCount);
  const loop = () => {
    if (audio.paused) return;
    analyser.getByteFrequencyData(bins);
    for (let i = 0; i < bars.length; i++) {
      const v = bins[i * 2 + 1] || 0;
      bars[i].style.height = Math.max(4, Math.round((v / 255) * 24)) + "px";
    }
    vizRaf = requestAnimationFrame(loop);
  };
  vizRaf = requestAnimationFrame(loop);
}

function syncAudioUI() {
  const playing = !audio.paused && !!audio.src;
  const loading = !!state.trackLoading;
  const tr = state.tracks[state.trackIndex];
  const dict = I18N[state.lang];
  const dock = $("audio-dock");
  dock.classList.toggle("is-playing", playing);
  dock.classList.toggle("is-loading", loading);
  $("dock-play").textContent = loading ? "…" : (playing ? "⏸" : "▶");
  $("dock-play").setAttribute("aria-label", playing ? "Pause soundtrack" : "Play soundtrack");
  $("hero-play-btn").textContent = playing ? dict.ctaPause : dict.ctaPlay;
  if (tr) {
    $("dock-title").textContent = tr.title;
    if ($("dock-count")) $("dock-count").textContent = (state.trackIndex + 1) + " / " + state.tracks.length;
    $("dock-time").textContent = fmtTime(audio.currentTime) + " / " + (isFinite(audio.duration) ? fmtTime(audio.duration) : tr.duration);
  }
  const viz = $("dock-viz");
  viz.classList.toggle("anim", playing && !analyser);
  if (playing && analyser) driveViz();
  else cancelAnimationFrame(vizRaf);

  for (const card of $("track-grid").children) {
    const isCurrent = Number(card.dataset.idx) === state.trackIndex;
    const isPlaying = isCurrent && playing;
    card.classList.toggle("is-active", isCurrent);
    card.classList.toggle("is-playing", isPlaying);
    card.classList.toggle("is-loading", isCurrent && loading);
    const btn = card.querySelector(".track-play");
    if (btn) btn.textContent = isCurrent && loading ? "…" : (isPlaying ? "⏸" : "▶");
  }
  const queueList = $("queue-list");
  if (queueList) {
    for (const row of queueList.children) {
      if (!row.dataset?.idx) continue;
      const isCurrent = Number(row.dataset.idx) === state.trackIndex;
      const isPlaying = isCurrent && playing;
      row.classList.toggle("is-active", isCurrent);
      row.classList.toggle("is-playing", isPlaying);
      const dot = row.querySelector(".queue-play-dot");
      if (dot) dot.textContent = isCurrent && loading ? "…" : (isPlaying ? "⏸" : "▶");
    }
  }
}

function scrollRailToActive(container, selector) {
  const active = container?.querySelector(selector);
  if (!container || !active) return;
  const targetLeft = active.offsetLeft - Math.max(0, (container.clientWidth - active.offsetWidth) / 2);
  try {
    container.scrollTo({ left: Math.max(0, targetLeft), behavior: REDUCED ? "auto" : "smooth" });
  } catch {
    container.scrollLeft = Math.max(0, targetLeft);
  }
}

function scrollQueueToActive() {
  const list = $("queue-list");
  const active = list?.querySelector(".queue-row.is-active");
  if (!list || !active) return;
  const targetTop = active.offsetTop - Math.max(0, (list.clientHeight - active.offsetHeight) / 2);
  list.scrollTop = Math.max(0, targetTop);
}

let unlockCleanup = null;

function clearUnlockListeners() {
  if (unlockCleanup) {
    unlockCleanup();
    unlockCleanup = null;
  }
}

function hideCue() {
  const cue = $("audio-cue");
  if (cue) cue.hidden = true;
}

function showCue() {
  const cue = $("audio-cue");
  if (cue && !userPaused && audio.paused) {
    cue.textContent = I18N[state.lang].audioCue;
    cue.hidden = false;
  }
}

let playReqId = 0;

function playTrack(index, toggleIfSame = false, fromAuto = false) {
  if (!state.tracks.length) return;
  const len = state.tracks.length;
  const nextIdx = ((index % len) + len) % len;
  if (toggleIfSame && nextIdx === state.trackIndex && !audio.paused && audio.dataset.trackId) {
    userPaused = true;
    clearUnlockListeners();
    hideCue();
    audio.pause();
    syncAudioUI();
    return;
  }
  if (!fromAuto) {
    userPaused = false;
    clearUnlockListeners();
    hideCue();
  }
  state.trackIndex = nextIdx;
  state.trackLoading = true;
  const tr = state.tracks[state.trackIndex];
  const reqId = ++playReqId;
  syncAudioUI();
  scrollRailToActive($("track-grid"), ".track-card.is-active");

  const startPlayback = (resolvedUrl) => {
    if (reqId !== playReqId) return;
    if (audio.dataset.trackId !== tr.id || audio.getAttribute("src") !== resolvedUrl) {
      audio.dataset.trackId = tr.id;
      audio.src = resolvedUrl;
      audio.load();
    }
    if (!fromAuto) {
      setupAnalyser();
      if (audioCtx?.state === "suspended") audioCtx.resume().catch(() => {});
    }
    const p = audio.play();
    if (p && typeof p.then === "function") {
      p.then(() => {
        if (reqId !== playReqId) return;
        state.trackLoading = false;
        clearUnlockListeners();
        hideCue();
        if (fromAuto) {
          setupAnalyser();
          if (audioCtx?.state === "suspended") audioCtx.resume().catch(() => {});
        }
        cacheTrackInBackground(tr.src);
        syncAudioUI();
      }).catch(() => {
        if (reqId !== playReqId) return;
        state.trackLoading = false;
        syncAudioUI();
        if (fromAuto) {
          showCue();
          if (!unlockCleanup) {
            const onGesture = (ev) => {
              if (userPaused) { clearUnlockListeners(); hideCue(); return; }
              const t = ev.target;
              if (t && t.closest && t.closest("#dock-play, #hero-play-btn, .track-card, .queue-row, #dock-prev, #dock-next, #dock-mute, #dock-queue, #dock-info-btn, #audio-cue")) {
                return;
              }
              if (!audio.paused) { clearUnlockListeners(); hideCue(); return; }
              playTrack(state.trackIndex, false, false);
            };
            const events = ["click", "touchend", "keydown"];
            for (const evName of events) document.addEventListener(evName, onGesture, { passive: true });
            unlockCleanup = () => {
              for (const evName of events) document.removeEventListener(evName, onGesture);
            };
          }
        }
      });
    }
  };

  if (audio.dataset.trackId === tr.id && audio.getAttribute("src")) {
    startPlayback(audio.getAttribute("src"));
  } else if (trackBlobCache.has(tr.src)) {
    startPlayback(trackBlobCache.get(tr.src));
  } else {
    resolveFastTrackUrl(tr.src).then(startPlayback).catch(() => startPlayback(tr.src));
  }
}

function renderTracks() {
  const filtered = state.tracks
    .map((tr, idx) => ({ tr, idx }))
    .filter(({ tr }) => state.trackGroup === "all" || (tr.group || "daerah") === state.trackGroup);

  $("track-grid").replaceChildren(...filtered.map(({ tr, idx }) => {
    const card = node("button", "", "track-card");
    card.type = "button";
    card.dataset.idx = String(idx);
    card.setAttribute("role", "listitem");
    card.setAttribute("aria-label", "Play " + tr.title);
    card.style.setProperty("--accent", tr.accent || "#ccff00");
    const playIcon = node("span", "▶", "track-play");
    playIcon.setAttribute("aria-hidden", "true");
    const copy = node("span", "", "track-copy");
    const meta = node("span", "", "track-meta-line");
    meta.append(node("span", tr.tag, "track-tag"), node("span", "·"), node("span", tr.duration, "track-dur"));
    copy.append(node("h3", tr.title), meta);
    card.append(playIcon, copy);
    card.addEventListener("click", () => playTrack(idx, true));
    return card;
  }));

  syncAudioUI();
}

function renderQueueList() {
  const list = $("queue-list");
  if (!list) return;
  const term = ($("queue-search")?.value || "").trim().toLowerCase();
  const filtered = state.tracks
    .map((tr, idx) => ({ tr, idx }))
    .filter(({ tr }) => {
      const groupOk = state.queueGroup === "all" || (tr.group || "daerah") === state.queueGroup;
      const textOk = !term || tr.title.toLowerCase().includes(term) || (tr.tag || "").toLowerCase().includes(term);
      return groupOk && textOk;
    });

  if (!filtered.length) {
    list.replaceChildren(node("p", I18N[state.lang].queueEmpty, "queue-empty"));
    return;
  }

  list.replaceChildren(...filtered.map(({ tr, idx }) => {
    const row = node("button", "", "queue-row");
    row.type = "button";
    row.dataset.idx = String(idx);
    row.setAttribute("role", "listitem");
    row.style.setProperty("--accent", tr.accent || "#ccff00");
    const num = node("span", String(idx + 1), "queue-num");
    const dot = node("span", "▶", "queue-play-dot");
    dot.setAttribute("aria-hidden", "true");
    const copy = node("span", "", "queue-copy");
    copy.append(node("strong", tr.title), node("span", tr.tag, "queue-tag"));
    const dur = node("span", tr.duration, "queue-dur");
    row.append(num, dot, copy, dur);
    row.addEventListener("click", () => playTrack(idx, true));
    return row;
  }));
  syncAudioUI();
}

const queueDrawer = $("playlist-drawer");
function openQueueDrawer() {
  if (!queueDrawer) return;
  renderQueueList();
  if (!queueDrawer.open) queueDrawer.showModal();
  setTimeout(scrollQueueToActive, 40);
}

for (const btn of document.querySelectorAll("[data-tgroup]")) {
  btn.addEventListener("click", () => {
    state.trackGroup = btn.dataset.tgroup;
    for (const el of document.querySelectorAll("[data-tgroup]")) {
      el.setAttribute("aria-pressed", String(el === btn));
    }
    renderTracks();
    $("track-grid").scrollLeft = 0;
  });
}
for (const btn of document.querySelectorAll("[data-qgroup]")) {
  btn.addEventListener("click", () => {
    state.queueGroup = btn.dataset.qgroup;
    for (const el of document.querySelectorAll("[data-qgroup]")) {
      el.setAttribute("aria-pressed", String(el === btn));
    }
    renderQueueList();
  });
}
$("queue-search").addEventListener("input", renderQueueList);
$("open-queue-btn").addEventListener("click", openQueueDrawer);
$("dock-queue").addEventListener("click", openQueueDrawer);
$("dock-info-btn").addEventListener("click", openQueueDrawer);
$("close-queue").addEventListener("click", () => queueDrawer.close());
queueDrawer.addEventListener("click", (ev) => {
  if (ev.target === queueDrawer) queueDrawer.close();
});
$("rail-prev").addEventListener("click", () => {
  $("track-grid").scrollBy({ left: -320, behavior: REDUCED ? "auto" : "smooth" });
});
$("rail-next").addEventListener("click", () => {
  $("track-grid").scrollBy({ left: 320, behavior: REDUCED ? "auto" : "smooth" });
});

// Swipe left/right on floating dock info area to skip tracks smoothly on mobile
(() => {
  const dock = $("audio-dock");
  let startX = 0;
  let startY = 0;
  let tracking = false;
  dock.addEventListener("touchstart", (ev) => {
    if (ev.target.closest("#dock-seek")) { tracking = false; return; }
    const t = ev.touches[0];
    if (!t) return;
    startX = t.clientX;
    startY = t.clientY;
    tracking = true;
  }, { passive: true });
  dock.addEventListener("touchend", (ev) => {
    if (!tracking) return;
    tracking = false;
    const t = ev.changedTouches[0];
    if (!t) return;
    const dx = t.clientX - startX;
    const dy = t.clientY - startY;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.6) {
      playTrack(state.trackIndex + (dx < 0 ? 1 : -1), false);
    }
  }, { passive: true });
})();

audio.addEventListener("waiting", () => { state.trackLoading = true; syncAudioUI(); });
audio.addEventListener("canplay", () => { state.trackLoading = false; syncAudioUI(); });
audio.addEventListener("play", () => { clearUnlockListeners(); hideCue(); syncAudioUI(); });
audio.addEventListener("playing", () => { state.trackLoading = false; clearUnlockListeners(); hideCue(); syncAudioUI(); });
audio.addEventListener("pause", () => { state.trackLoading = false; syncAudioUI(); });
audio.addEventListener("ended", () => playTrack(state.trackIndex + 1, false));
audio.addEventListener("timeupdate", () => {
  if (isFinite(audio.duration) && audio.duration > 0) {
    $("dock-seek").value = String(Math.round((audio.currentTime / audio.duration) * 100));
  }
  const tr = state.tracks[state.trackIndex];
  if (tr) {
    $("dock-time").textContent = fmtTime(audio.currentTime) + " / " + (isFinite(audio.duration) ? fmtTime(audio.duration) : tr.duration);
  }
});
$("dock-seek").addEventListener("input", () => {
  if (isFinite(audio.duration) && audio.duration > 0) {
    audio.currentTime = (Number($("dock-seek").value) / 100) * audio.duration;
  }
});
$("dock-play").addEventListener("click", () => playTrack(state.trackIndex, true));
$("hero-play-btn").addEventListener("click", () => playTrack(state.trackIndex, true));
$("audio-cue").addEventListener("click", () => playTrack(state.trackIndex, false, false));
$("dock-prev").addEventListener("click", () => playTrack(state.trackIndex - 1, false));
$("dock-next").addEventListener("click", () => playTrack(state.trackIndex + 1, false));
$("dock-mute").addEventListener("click", () => {
  audio.muted = !audio.muted;
  $("dock-mute").textContent = audio.muted ? "🔇" : "🔊";
  $("dock-mute").setAttribute("aria-label", audio.muted ? "Unmute audio" : "Mute audio");
});

/* INSTALL COMMANDS & COPY */
function buildCommand(shell, skillsChoice) {
  const target = $("target").value;
  const clone = "git clone --depth 1 " + installRepo;
  const choice = skillsChoice || "all";
  const run = shell === "unix"
    ? "bash ARSENAL/install.sh --target " + target + " --skills " + choice
    : ".\\ARSENAL\\install.ps1 -Target " + target + " -Skills " + choice;
  return clone + "\n" + run;
}

function activeShell() {
  return state.mode === "unix" || (state.mode === "single" && $("single-shell").value === "unix")
    ? "unix" : "windows";
}

function renderCommands() {
  $("single").hidden = state.mode !== "single";
  $("command").textContent = buildCommand(
    state.mode === "single" ? $("single-shell").value : state.mode,
    state.mode === "single" ? $("single-skill").value : null
  );
  if (state.detail) {
    $("detail-command").textContent = buildCommand($("detail-shell").value, state.detail.name);
  }
  const mission = state.missions.find((m) => m.id === state.missionId);
  if (mission) {
    $("combo-command").textContent = buildCommand(activeShell(), mission.skills.join(","));
  }
}

function wireCopy(button, getText) {
  let timer;
  button.setAttribute("aria-live", "polite");
  button.addEventListener("click", async () => {
    clearTimeout(timer);
    const prev = button.dataset.i18n ? I18N[state.lang][button.dataset.i18n] : button.textContent;
    const text = typeof getText === "function" ? getText() : getText.textContent;
    try {
      await navigator.clipboard.writeText(text);
      button.textContent = I18N[state.lang].copied;
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.append(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      button.textContent = I18N[state.lang].copied;
    }
    timer = setTimeout(() => { button.textContent = prev; }, 2100);
  });
}

function skillByName(name) {
  return state.skills.find((s) => s.name === name);
}

function openSkill(skill, triggerEl) {
  if (!skill) return;
  previousFocus = triggerEl || document.activeElement;
  state.detail = skill;
  $("detail-category").textContent = skill.category;
  $("detail-title").textContent = skill.name;

  const vid = $("detail-video");
  const img = $("detail-image");
  if (skill.video) {
    img.hidden = true;
    vid.hidden = false;
    vid.poster = skill.poster || skill.image;
    vid.src = skill.video;
    vid.load();
    vid.play().catch(() => {});
  } else {
    vid.pause();
    vid.removeAttribute("src");
    vid.hidden = true;
    img.hidden = false;
    img.src = skill.image;
  }

  $("detail-description").textContent = skill.description;
  const flow = skill.flow || ["Input", "Process", "Output"];
  $("flow-0").textContent = flow[0] || "Input";
  $("flow-1").textContent = flow[1] || "Process";
  $("flow-2").textContent = flow[2] || "Output";
  $("detail-prompt").textContent = skill.prompt || "";

  const tools = [...skill.tools, ...skill.materials];
  $("detail-tools").replaceChildren(...tools.map((t) => node("li", t)));
  $("detail-repo").href = skill.repo;
  $("detail-doc").href = skill.skillUrl;
  $("detail-shell").value = activeShell();
  renderCommands();
  if (!dialog.open) dialog.showModal();
  $("close-detail").focus();
}

function renderSkillChips(container, names) {
  container.replaceChildren(...names.map((name) => {
    const btn = node("button", name, "skill-chip");
    btn.type = "button";
    btn.addEventListener("click", () => openSkill(skillByName(name), btn));
    return btn;
  }));
}

function showClip(index, autoplay) {
  if (!state.showcase.length) return;
  const len = state.showcase.length;
  state.clipIndex = ((index % len) + len) % len;
  const clip = state.showcase[state.clipIndex];
  const video = $("stage-video");
  video.pause();
  video.poster = clip.poster;
  if (video.getAttribute("src") !== clip.video) {
    video.src = clip.video;
    video.load();
  }
  if (autoplay) video.play().catch(() => {});
  $("stage-aspect").textContent = clip.aspect;
  $("stage-subtitle").textContent = clip.subtitle;
  $("stage-title").textContent = clip.title;
  $("stage-input").textContent = clip.input;
  $("stage-output").textContent = clip.output;
  $("stage-prompt").textContent = clip.prompt;
  $("clip-counter").textContent = (state.clipIndex + 1) + " / " + len;
  renderSkillChips($("stage-skills"), clip.skills);
  for (const item of $("playlist").children) {
    item.setAttribute("aria-pressed", String(Number(item.dataset.idx) === state.clipIndex));
  }
}

function renderPlaylist() {
  $("playlist").replaceChildren(...state.showcase.map((clip, idx) => {
    const btn = node("button", "", "playlist-item");
    btn.type = "button";
    btn.dataset.idx = String(idx);
    btn.setAttribute("role", "listitem");
    btn.setAttribute("aria-pressed", String(idx === state.clipIndex));
    const wrap = node("span", "", "thumb-wrap");
    const img = node("img");
    img.src = clip.poster;
    img.alt = "";
    img.loading = "lazy";
    img.decoding = "async";
    wrap.append(img, node("span", clip.duration, "thumb-dur"));
    const copy = node("span", "", "playlist-copy");
    copy.append(node("span", clip.skills[0]), node("strong", clip.title));
    btn.append(wrap, copy);
    btn.addEventListener("click", () => showClip(idx, true));
    return btn;
  }));
}

function renderMissions() {
  $("mission-tabs").replaceChildren(...state.missions.map((m) => {
    const btn = node("button", m.label);
    btn.type = "button";
    btn.setAttribute("aria-pressed", String(m.id === state.missionId));
    btn.addEventListener("click", () => {
      state.missionId = m.id;
      for (const el of $("mission-tabs").children) {
        el.setAttribute("aria-pressed", String(el === btn));
      }
      renderActiveMission();
    });
    return btn;
  }));
  renderActiveMission();
}

function renderActiveMission() {
  const mission = state.missions.find((m) => m.id === state.missionId);
  if (!mission) return;
  $("combo-headline").textContent = mission.headline;
  $("combo-steps").replaceChildren(...mission.steps.map((s) => node("li", s)));
  $("combo-prompt").textContent = mission.prompt;
  renderSkillChips($("combo-skills"), mission.skills);
  renderCommands();
}

function renderCards() {
  const terms = $("search").value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const matches = state.skills.filter((skill) => {
    if (state.demoOnly && !skill.video) return false;
    const haystack = [skill.name, skill.category, skill.description, skill.prompt || "", ...skill.tools].join(" ").toLowerCase();
    return (state.category === "All" || skill.category === state.category) && terms.every((t) => haystack.includes(t));
  });

  $("cards").replaceChildren(...matches.map((skill) => {
    const card = node("button", "", "card");
    card.type = "button";
    card.setAttribute("aria-label", skill.name + " skill details");

    const media = node("span", "", "card-media");
    const img = node("img");
    img.width = 1280;
    img.height = 640;
    img.alt = "";
    img.loading = "lazy";
    img.decoding = "async";
    img.src = skill.image;
    media.append(img);

    if (skill.video) {
      media.append(node("span", "▶ DEMO", "demo-badge"));
      if (hoverFine) {
        let preview = null;
        card.addEventListener("pointerenter", () => {
          if (!preview) {
            preview = document.createElement("video");
            preview.muted = true;
            preview.loop = true;
            preview.playsInline = true;
            preview.src = skill.video;
            preview.poster = skill.poster || skill.image;
            media.insertBefore(preview, media.querySelector(".demo-badge"));
          }
          preview.play().catch(() => {});
        });
        card.addEventListener("pointerleave", () => {
          if (preview) {
            preview.pause();
            preview.remove();
            preview = null;
          }
        });
      }
    }

    const body = node("span", "", "card-copy");
    const title = node("span", skill.name, "card-name");
    title.append(node("i", "↗"));
    body.append(
      node("span", skill.category, "card-cat"),
      title,
      node("span", skill.summary, "card-desc"),
      node("span", skill.tags.join(" · "), "tags")
    );
    card.append(media, body);
    card.addEventListener("click", () => openSkill(skill, card));
    return card;
  }));

  $("count").textContent = I18N[state.lang].countTpl(matches.length, state.skills.length, state.demoOnly);
}

for (const category of categories) {
  const button = node("button", category);
  button.type = "button";
  button.setAttribute("aria-pressed", String(category === "All"));
  button.addEventListener("click", () => {
    state.category = category;
    for (const item of filters.children) item.setAttribute("aria-pressed", String(item === button));
    renderCards();
  });
  filters.append(button);
}

for (const tab of document.querySelectorAll("[data-mode]")) {
  tab.addEventListener("click", () => {
    state.mode = tab.dataset.mode;
    for (const item of document.querySelectorAll("[data-mode]")) {
      item.setAttribute("aria-pressed", String(item === tab));
    }
    renderCommands();
  });
}

$("demo-only").addEventListener("click", () => {
  state.demoOnly = !state.demoOnly;
  $("demo-only").setAttribute("aria-pressed", String(state.demoOnly));
  renderCards();
});
for (const id of ["target", "single-skill", "single-shell", "detail-shell"]) {
  $(id).addEventListener("change", renderCommands);
}
$("search").addEventListener("input", renderCards);
$("prev-clip").addEventListener("click", () => showClip(state.clipIndex - 1, true));
$("next-clip").addEventListener("click", () => showClip(state.clipIndex + 1, true));
$("close-detail").addEventListener("click", () => dialog.close());
dialog.addEventListener("close", () => {
  const vid = $("detail-video");
  vid.pause();
  vid.removeAttribute("src");
  previousFocus?.focus?.();
});
document.addEventListener("keydown", (e) => {
  const tag = (e.target.tagName || "").toLowerCase();
  if (tag === "input" || tag === "textarea" || tag === "select") return;
  if (e.key === "/" && !dialog.open) {
    e.preventDefault();
    $("search").focus();
  } else if (!dialog.open && e.key === "ArrowRight" && document.activeElement?.closest("#showcase")) {
    showClip(state.clipIndex + 1, true);
  } else if (!dialog.open && e.key === "ArrowLeft" && document.activeElement?.closest("#showcase")) {
    showClip(state.clipIndex - 1, true);
  }
});

wireCopy($("copy-install"), $("command"));
wireCopy($("copy-detail"), $("detail-command"));
wireCopy($("copy-stage-prompt"), $("stage-prompt"));
wireCopy($("copy-detail-prompt"), $("detail-prompt"));
wireCopy($("copy-combo-prompt"), $("combo-prompt"));
wireCopy($("copy-combo-install"), $("combo-command"));
$("lang-toggle").addEventListener("click", () => applyLang(state.lang === "id" ? "en" : "id"));
applyLang(detectLang());
initMotion();
renderCommands();

Promise.all([
  fetch("skills-data.json").then((r) => { if (!r.ok) throw new Error("skills"); return r.json(); }),
  fetch("showcase-data.json").then((r) => { if (!r.ok) throw new Error("showcase"); return r.json(); }),
]).then(([skills, extra]) => {
  state.skills = skills;
  state.showcase = extra.showcase || [];
  state.missions = extra.missions || [];
  state.tracks = extra.tracks || [];
  $("single-skill").replaceChildren(...skills.map((s) => node("option", s.name)));
  renderCommands();
  renderTracks();
  playTrack(0, false, true);
  renderPlaylist();
  showClip(0, false);
  renderMissions();
  renderCards();
}).catch(() => {
  $("count").textContent = "Catalog unavailable right now. Browse the ARSENAL GitHub repository.";
});
