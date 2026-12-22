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
    tfAll: "All (37)", tfDaerah: "Regional (31)", tfBand: "Full Band (6)",
    openQueue: "☰ All 37", queueTitle: "Song List (37)", searchTracks: "Search song title...",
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
    supQrisBadge: "🇮🇩 INDONESIA · 0% FEE",
    supQrisPay: "Scan directly with any bank or e-wallet (GoPay, DANA, OVO, ShopeePay, m-Banking) — no login needed.",
    supBtnQris: "Show QRIS Code ⤢",
    qrisTitle: "Direct QRIS",
    qrisSub: "DETRONICS ID - ELECTRONICS · Scan with any bank or e-wallet app.",
    qrisCopy: "Copy NMID", qrisDownload: "⬇ Download QRIS",
    supStar: "⭐ Star on GitHub", supFeedback: "💬 Leave Kind Feedback / Bug Report",
    tryAgent: "TRY ASKING YOUR AGENT", includedTools: "Included tools and materials", copySkillInstall: "Copy Skill Install",
    comLabel: "COMMUNITY COMMENTS", comTitle: "Leave a comment or skill review",
    comHint: "Comment on the overall showcase or pick any specific skill below.",
    comTargetLbl: "Topic / Skill", comNameLbl: "Name (optional)", comBodyLbl: "Your Comment",
    comNamePlaceholder: "Your name", comTextPlaceholder: "Share thoughts or skill feedback...",
    comSubmit: "💬 Post Comment on GitHub ↗", comAlt: "Or quick note via SociaBuzz ↗",
    comFilterLbl: "Filter", comViewAll: "All threads on GitHub ↗",
    comGeneral: "Showcase General (All)", comEmpty: "No comments yet — be the first to comment!",
    comSavedMsg: "GitHub comment form opened! Saved a local preview for your session.",
    detailComHead: "COMMENTS ON THIS SKILL", detailComBtn: "💬 Write Comment ↗",
    copied: "Copied ✓",
    countTpl: (m, t, d) => m ? m + " of " + t + " skills" + (d ? " with demo video" : "") : "No matching skills. Try another search or clear filters.",
    finderLabel: "QUICK SKILL FINDER",
    finderTitle: "What do you want to make?",
    finderHint: "Tap a goal below to filter the exact matching skills in the catalog.",
    finderClear: "Show all 23",
    finderActiveTpl: (label, n) => "Showing " + n + " skills for: " + label,
    dirLabel: "COMPLETE INDEX",
    dirTitle: "All 23 skills by category",
    dirHint: "Scan every skill at a glance. Click any row to open its full drawer & install command.",
    dirDemo: "▶ Demo",
    dirCountTpl: (n) => n + (n === 1 ? " skill" : " skills"),
  },
  id: {
    navDemos: "Demo", navAudio: "Audio", navStacks: "Kombo", navSkills: "Skill", navSupport: "Dukung",
    heroBadge: "OPEN SOURCE · SKILL AGENT LOKAL",
    heroEm: "23 skill", heroRest: "gratis buat hasil nyata",
    heroLede: "Tonton hasil video asli ARSENAL, putar musik soundtrack karya sendiri, pilih paket kombo sesuai kebutuhan, lalu install cuma skill yang kamu pakai.",
    ctaDemos: "Lihat demo asli ↓", ctaPlay: "♪ Putar Musik", ctaPause: "⏸ Jeda Musik", ctaSupport: "♥ Dukung & Donasi",
    audioCue: "♪ Ketuk: putar Gundul Pacul",
    statFlagships: "Flagship", statDemos: "Demo", statTracks: "Lagu", statLicense: "Lisensi",
    tfAll: "Semua (37)", tfDaerah: "Lagu Daerah (31)", tfBand: "Musik Band (6)",
    openQueue: "☰ Semua 37", queueTitle: "Daftar Lagu (37)", searchTracks: "Cari judul lagu...",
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
    supQrisBadge: "🇮🇩 INDONESIA · TANPA POTONGAN",
    supQrisPay: "Scan langsung dari semua m-Banking & e-wallet (GoPay, DANA, OVO, ShopeePay) — tanpa login.",
    supBtnQris: "Lihat Kode QRIS ⤢",
    qrisTitle: "QRIS Langsung",
    qrisSub: "DETRONICS ID - ELECTRONICS · Scan pakai m-Banking atau e-wallet mana saja.",
    qrisCopy: "Salin NMID", qrisDownload: "⬇ Unduh QRIS",
    supStar: "⭐ Beri Bintang di GitHub", supFeedback: "💬 Kirim Feedback / Laporan Bug",
    tryAgent: "COBA TANYA KE AGENTMU", includedTools: "Alat dan materi di dalamnya", copySkillInstall: "Salin Install Skill",
    comLabel: "KOLOM KOMENTAR", comTitle: "Kirim komentar atau ulasan skill",
    comHint: "Bisa komen soal web showcase secara umum atau pilih masing-masing skill.",
    comTargetLbl: "Untuk / Skill", comNameLbl: "Nama (opsional)", comBodyLbl: "Isi Komentar",
    comNamePlaceholder: "Namamu", comTextPlaceholder: "Tulis masukan atau pengalaman pakai skill...",
    comSubmit: "💬 Kirim Komentar via GitHub ↗", comAlt: "Atau pesan cepat via SociaBuzz ↗",
    comFilterLbl: "Filter", comViewAll: "Semua diskusi di GitHub ↗",
    comGeneral: "Showcase Umum (Semua)", comEmpty: "Belum ada komentar di sini — jadilah yang pertama!",
    comSavedMsg: "Halaman kirim komentar GitHub dibuka! Pratinjau tersimpan di sesimu.",
    detailComHead: "KOMENTAR UNTUK SKILL INI", detailComBtn: "💬 Tulis Komentar ↗",
    copied: "Tersalin ✓",
    countTpl: (m, t, d) => m ? m + " dari " + t + " skill" + (d ? " dengan video demo" : "") : "Tidak ada skill yang cocok. Coba kata kunci atau filter lain.",
    finderLabel: "PENCARI SKILL CEPAT",
    finderTitle: "Mau bikin apa?",
    finderHint: "Ketuk tujuan di bawah untuk langsung menyaring skill yang pas di katalog.",
    finderClear: "Tampilkan semua 23",
    finderActiveTpl: (label, n) => "Menampilkan " + n + " skill untuk: " + label,
    dirLabel: "INDEKS LENGKAP",
    dirTitle: "Daftar 23 skill per kategori",
    dirHint: "Lihat semua skill sekilas. Klik baris mana saja untuk buka detail & perintah install.",
    dirDemo: "▶ Demo",
    dirCountTpl: (n) => n + " skill",
  }
};

const FINDER_GROUPS = [
  {
    id: "video",
    icon: "🎬",
    accent: "#ccff00",
    skills: ["DIRECTOR", "STUDIO", "SAMURAI", "LENS"],
    en: { title: "Edit & Make Videos", desc: "Storyboards, kinetic reels, deterministic MP4 & AI hybrid cinema." },
    id: { title: "Edit / Bikin Video", desc: "Storyboard, reel kinetik, render MP4 presisi & sinema hybrid AI." },
  },
  {
    id: "photo",
    icon: "📸",
    accent: "#00f0ff",
    skills: ["PRISM", "LENS", "ATELIER"],
    en: { title: "Photo & Anti-Slop Images", desc: "Optical image prompts, keyframe-first shots & Blender softbox renders." },
    id: { title: "Foto & Gambar Anti-Slop", desc: "Prompt gambar optik anti-slop, keyframe sinematik & render softbox 3D." },
  },
  {
    id: "web3d",
    icon: "🌐",
    accent: "#a78bfa",
    skills: ["PRISM", "KURA", "KAGAMI"],
    en: { title: "Web UI/UX & Interactive 3D", desc: "Modern interfaces, optimized CC0 3D props & VRoid/VRM character rigs." },
    id: { title: "UI/UX Web & 3D", desc: "Desain web modern, aset properti 3D ringan & rig karakter VRoid/VRM." },
  },
  {
    id: "writing",
    icon: "✍️",
    accent: "#ff7a18",
    skills: ["SCRIBE", "SIGNAL", "KITSUNE"],
    en: { title: "Writing, Hooks & Unslop", desc: "Humanized scripts, 0-2s hooks, YouTube packaging & safe IG ops." },
    id: { title: "Tulisan, Hook & Unslop", desc: "Skrip natural anti-slop, hook 0-2 detik, audit YT & ops IG aman." },
  },
  {
    id: "audio",
    icon: "🎧",
    accent: "#ffd166",
    skills: ["SONIC", "ECHO"],
    en: { title: "Audio, Music & SFX", desc: "Voiceovers, SFX spotting, loudness polish & royalty-free music." },
    id: { title: "Audio, Musik & SFX", desc: "Voiceover, efek suara, mixing rapi & cari musik bebas royalti." },
  },
  {
    id: "robotics",
    icon: "🤖",
    accent: "#6ee7b7",
    skills: ["TITAN", "FORGE", "XRAY"],
    en: { title: "Robotics, Embedded & CAD", desc: "Drivetrain math, STM32/ESP32, parametric CAD & authorized BLE/FW RE." },
    id: { title: "Robotika, Embedded & CAD", desc: "Hitung motor/firmware, desain CAD parametrik & analisis BLE/firmware." },
  },
  {
    id: "ops",
    icon: "🛡️",
    accent: "#38bdf8",
    wide: true,
    skills: ["AEGIS", "PILOT", "SWEEP", "WARP", "RAZOR", "STACK", "NOVA"],
    en: { title: "Security, PC Cleanup & Token Saving", desc: "SAST/CI checks, workspace handoffs, disk cleanup, low-latency RDP, lean tokens, free OSS picks & cloud GPU planning." },
    id: { title: "Keamanan, PC & Hemat Token", desc: "Audit keamanan/CI, rapikan repo, bersihkan disk PC, optimasi RDP, hemat token, alternatif OSS gratis & rencana GPU cloud." },
  },
];

const DIR_SUMMARY_ID = {
  DIRECTOR: "Rencanakan shot, storyboard 11 blok & timing edit video.",
  SAMURAI: "Validasi scene_spec.json & render MP4 deterministik.",
  STUDIO: "Buat video kinetik, MV sinkron beat & edit talking-head.",
  LENS: "Forensik klip, prompt keyframe hemat kredit & loop mulus.",
  SONIC: "Voiceover TTS, efek suara SFX, ducking & normalisasi audio.",
  ECHO: "Cari musik bebas royalti lengkap dengan lisensi & CREDITS.txt.",
  SCRIBE: "Tulis hook 0-2 detik, skrip natural & copywriting anti-slop.",
  KITSUNE: "Audit profil Instagram /100 & alur balas pesan aman.",
  SIGNAL: "Skor hook/judul YouTube, potong jeda & analisis retensi.",
  PRISM: "Bangun UI/UX web, gerak GSAP/Three.js & prompt gambar anti-slop.",
  ATELIER: "Render 3D PBR softbox & animasi exploded di Blender headless.",
  KURA: "Koleksi aset properti 3D CC0 ringan & optimasi GLB.",
  KAGAMI: "Buat avatar VRoid & periksa rig VRM untuk web/VTuber.",
  FORGE: "Desain CAD parametrik (STEP/STL) & cek interferensi/DFM.",
  TITAN: "Hitung motor/baterai robot, firmware STM32/ESP32 & ROS 2.",
  XRAY: "Dokumentasi analisis APK, firmware & paket BLE berizin.",
  NOVA: "Estimasi VRAM & rencana offload GPU cloud Colab/Kaggle.",
  PILOT: "Rapikan repo, jaga handoff sesi & audit sebelum push.",
  WARP: "Optimasi latensi RDP & streaming Moonlight/Sunshine 60fps.",
  STACK: "Cari alternatif OSS gratis lokal & bandingkan lisensi.",
  RAZOR: "Pangkas pemborosan token & konteks agent tetap akurat.",
  AEGIS: "Jalankan tes, scan secret, SAST & hardening CI/CD.",
  SWEEP: "Audit ruang disk, file duplikat & performa Windows aman.",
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
    }
  }
  $("search").placeholder = dict.searchPlaceholder;
  if ($("queue-search")) $("queue-search").placeholder = dict.searchTracks;
  if ($("comment-author")) $("comment-author").placeholder = dict.comNamePlaceholder;
  if ($("comment-text")) $("comment-text").placeholder = dict.comTextPlaceholder;
  if ($("audio-cue")) $("audio-cue").textContent = dict.audioCue;
  $("lang-toggle").textContent = state.lang === "id" ? "ID · EN" : "EN · ID";
  $("lang-toggle").title = state.lang === "id" ? "Switch to English" : "Ganti ke Bahasa Indonesia";
  syncAudioUI();
  if (state.tracks.length) {
    renderTracks();
    renderQueueList();
  }
  if (state.skills.length) {
    renderFinder();
    renderDirectory();
    renderCards();
    populateCommentTargets();
    renderCommentsFeed();
    if (state.detail) renderSkillComments(state.detail.name);
  }
  scheduleScrollReveal();
  try { localStorage.setItem("arsenal_lang", state.lang); } catch {}
}

const state = {
  lang: "en",
  skills: [],
  showcase: [],
  missions: [],
  tracks: [
    {
      id: "gundul_pacul",
      title: "Gundul Pacul",
      artist: "Jawa Tengah",
      tag: "JAWA TENGAH",
      duration: "1:16",
      src: "audio/gundul_pacul.mp3",
      accent: "#ff7a18",
      group: "daerah",
    },
  ],
  trackGroup: "all",
  queueGroup: "all",
  trackLoading: false,
  trackIndex: 0,
  clipIndex: 0,
  missionId: "video",
  category: "All",
  finderId: null,
  demoOnly: false,
  mode: "windows",
  detail: null,
};

const filters = $("filters");
const dialog = $("detail");
const audio = $("bg-audio");
let previousFocus = null;
let userPaused = false;

if (isTouch || navigator.connection?.saveData) {
  $("stage-video").preload = "none";
}

function node(tag, text, className) {
  const el = document.createElement(tag);
  if (text !== undefined && text !== null && text !== "") el.textContent = text;
  if (className) el.className = className;
  return el;
}

/* SILKY GPU-ONLY MOTION: ZERO-FEEDBACK SCROLL-LINKED REVEAL & POINTER SPOTLIGHT */
const TILT_SELECTOR = ".card, .track-card, .support-card, .finder-card, .hero-emblem";
let scrollRaf = 0;
let revealCache = [];
let cachedDocH = 0;

function smoothstep(t) {
  return t * t * (3 - 2 * t);
}

function getStaticDocTop(el) {
  let top = 0;
  let cur = el;
  while (cur) {
    top += cur.offsetTop || 0;
    cur = cur.offsetParent;
  }
  return top;
}

function tagStaggerTargets() {
  for (const el of document.querySelectorAll(
    ".reveal:not(.hero .reveal) .support-card, " +
    ".reveal:not(.hero .reveal) .finder-card, " +
    ".reveal:not(.hero .reveal) .quick li, " +
    ".reveal:not(.hero .reveal) .theatre, " +
    ".reveal:not(.hero .reveal) .combo-panel, " +
    ".reveal:not(.hero .reveal) .comments-layout, " +
    ".reveal:not(.hero .reveal) .dir-group"
  )) {
    el.setAttribute("data-stagger", "1");
  }
}

function measureScrollTargets() {
  cachedDocH = Math.max(
    document.body.scrollHeight,
    document.documentElement.scrollHeight
  );
  const items = [];
  for (const el of document.querySelectorAll(".reveal")) {
    if (el.closest(".hero")) {
      applyScrollProgress(el, 1, 0);
      continue;
    }
    items.push({ el, top: getStaticDocTop(el), maxY: 24, offset: 0 });
  }
  let idx = 0;
  for (const el of document.querySelectorAll(".reveal [data-stagger]")) {
    if (el.closest(".hero")) {
      applyScrollProgress(el, 1, 0);
      continue;
    }
    const offset = (idx % 3) * 16;
    idx += 1;
    items.push({ el, top: getStaticDocTop(el), maxY: 16, offset });
  }
  revealCache = items;
}

function applyScrollProgress(el, progress, maxY) {
  const q = progress >= 0.999 ? 1 : progress <= 0.001 ? 0 : Math.round(progress * 500) / 500;
  if (el._rvP === q) return;
  el._rvP = q;
  if (q === 1) {
    el.classList.add("is-settled");
    el.style.opacity = "1";
    el.style.transform = "";
    return;
  }
  el.classList.remove("is-settled");
  const y = (1 - q) * maxY;
  el.style.opacity = q === 0 ? "0" : q.toFixed(3);
  el.style.transform = "translate3d(0," + y.toFixed(1) + "px,0)";
}

function updateScrollReveals(remeasure) {
  scrollRaf = 0;
  if (REDUCED) {
    for (const el of document.querySelectorAll(".reveal, .reveal [data-stagger]")) {
      el._rvP = 1;
      el.classList.add("is-settled");
      el.style.opacity = "1";
      el.style.transform = "";
    }
    return;
  }

  if (remeasure === true || !revealCache.length) {
    measureScrollTargets();
  }

  const vh = window.innerHeight || document.documentElement.clientHeight || 800;
  const scrollY = window.scrollY || window.pageYOffset || 0;
  const bottomDist = cachedDocH - (scrollY + vh);
  const bottomBoost = Math.max(0, Math.min(1, (80 - bottomDist) / 80));

  for (let i = 0; i < revealCache.length; i += 1) {
    const it = revealCache[i];
    const relTop = it.top - scrollY;
    let raw = (vh * 0.96 - (relTop + it.offset)) / (vh * 0.40);
    if (bottomBoost > 0 && relTop < vh * 1.15) {
      raw = Math.max(raw, bottomBoost);
    }
    const p = smoothstep(Math.max(0, Math.min(1, raw)));
    applyScrollProgress(it.el, p, it.maxY);
  }
}

function scheduleScrollReveal() {
  if (scrollRaf) return;
  scrollRaf = requestAnimationFrame(() => updateScrollReveals(false));
}

function scheduleResizeReveal() {
  if (scrollRaf) return;
  scrollRaf = requestAnimationFrame(() => updateScrollReveals(true));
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

function animateCount(el, target) {
  if (!el || !Number.isFinite(target)) return;
  el.dataset.count = String(target);
  if (REDUCED) {
    el.textContent = String(target);
    return;
  }
  const start = performance.now();
  const dur = 520;
  const tick = (now) => {
    const t = Math.min((now - start) / dur, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = String(t < 1 ? Math.round(target * eased) : target);
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function initMotion() {
  tagStaggerTargets();
  updateScrollReveals(true);
  if (!REDUCED) {
    window.addEventListener("scroll", scheduleScrollReveal, { passive: true });
    window.addEventListener("resize", scheduleResizeReveal, { passive: true });
    window.addEventListener("load", scheduleResizeReveal, { passive: true });
    if (window.ResizeObserver) {
      let roT = 0;
      const ro = new ResizeObserver(() => {
        clearTimeout(roT);
        roT = setTimeout(scheduleResizeReveal, 80);
      });
      ro.observe(document.body);
    }
  }
  bindPointerSpotlight();

  // Crisp 520ms cubic ease-out hero stat count-up for initial known stats
  for (const dd of document.querySelectorAll("[data-count]")) {
    const target = Number(dd.dataset.count);
    if (Number.isFinite(target)) animateCount(dd, target);
  }
}

/* SOUNDTRACK JUKEBOX */
function fmtTime(sec) {
  if (!isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return m + ":" + String(s).padStart(2, "0");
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
  $("dock-viz").classList.toggle("anim", playing && !loading && audio.readyState >= 2);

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

function ensureUnlockListeners() {
  if (unlockCleanup || userPaused || !audio.paused) return;
  const onGesture = (ev) => {
    if (userPaused) { clearUnlockListeners(); hideCue(); return; }
    const t = ev.target;
    if (t && t.closest && t.closest("#dock-play, #hero-play-btn, .track-card, .queue-row, #dock-prev, #dock-next, #dock-mute, #dock-queue, #dock-info-btn, #audio-cue")) {
      return;
    }
    if (!audio.paused) { clearUnlockListeners(); hideCue(); return; }
    playTrack(state.trackIndex, false, true);
  };
  const events = ["pointerdown", "touchend", "click", "keydown"];
  for (const evName of events) window.addEventListener(evName, onGesture, { passive: true, capture: true });
  unlockCleanup = () => {
    for (const evName of events) window.removeEventListener(evName, onGesture, { capture: true });
  };
}

let playReqId = 0;

function playTrack(index, toggleIfSame = false, fromAuto = false) {
  if (!state.tracks.length) return;
  const len = state.tracks.length;
  const nextIdx = ((index % len) + len) % len;
  if (toggleIfSame && nextIdx === state.trackIndex && !audio.paused && audio.dataset.trackId) {
    userPaused = true;
    ++playReqId;
    state.trackLoading = false;
    clearUnlockListeners();
    hideCue();
    audio.pause();
    syncAudioUI();
    return;
  }
  if (!fromAuto) {
    userPaused = false;
  }
  state.trackIndex = nextIdx;
  state.trackLoading = true;
  const tr = state.tracks[state.trackIndex];
  const reqId = ++playReqId;
  syncAudioUI();
  scrollRailToActive($("track-grid"), ".track-card.is-active");

  // Keep the native media stream and call play() in the same user gesture.
  if (audio.getAttribute("src") !== tr.src) {
    audio.src = tr.src;
  }
  audio.dataset.trackId = tr.id;
  const p = audio.play();
  if (p && typeof p.then === "function") {
    p.then(() => {
      if (reqId !== playReqId) return;
      userPaused = false;
      state.trackLoading = false;
      clearUnlockListeners();
      hideCue();
      syncAudioUI();
    }).catch(() => {
      if (reqId !== playReqId) return;
      state.trackLoading = false;
      syncAudioUI();
      if (fromAuto && !userPaused) {
        showCue();
        ensureUnlockListeners();
      }
    });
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
  renderSkillComments(skill.name);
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
  const img = $("stage-image");
  video.pause();
  if (clip.video) {
    if (img) img.hidden = true;
    video.hidden = false;
    video.poster = clip.poster;
    if (video.getAttribute("src") !== clip.video) {
      video.src = clip.video;
      video.load();
    }
    if (autoplay) video.play().catch(() => {});
  } else {
    video.removeAttribute("src");
    video.hidden = true;
    if (img) {
      img.hidden = false;
      img.src = clip.poster;
      img.alt = clip.title;
    }
  }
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
  const pl = $("playlist");
  const len = state.showcase.length;
  let cols = 7;
  if (len <= 6 && len > 0) cols = len;
  else if (len === 12) cols = 6;
  else if (len === 15) cols = 5;
  else if (len === 14 || len === 13) cols = 7;
  else if (len % 6 === 0) cols = 6;
  pl.style.setProperty("--pl-cols", String(cols));

  pl.replaceChildren(...state.showcase.map((clip, idx) => {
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

function selectFinderGroup(groupId) {
  state.finderId = state.finderId === groupId ? null : groupId;
  state.category = "All";
  state.demoOnly = false;
  $("search").value = "";
  $("demo-only").setAttribute("aria-pressed", "false");
  for (const item of filters.children) {
    item.setAttribute("aria-pressed", String(item.textContent === "All"));
  }
  renderFinder();
  renderCards();
  if (state.finderId) {
    $("catalog")?.scrollIntoView({ behavior: REDUCED ? "auto" : "smooth", block: "start" });
  }
  scheduleScrollReveal();
}

function renderFinder() {
  const grid = $("finder-grid");
  if (!grid) return;
  const lang = state.lang;
  grid.replaceChildren(...FINDER_GROUPS.map((g) => {
    const copy = g[lang] || g.en;
    const btn = node("button", "", "finder-card" + (g.wide ? " finder-card-wide" : "") + (state.finderId === g.id ? " is-selected" : ""));
    btn.type = "button";
    btn.dataset.finder = g.id;
    btn.setAttribute("role", "listitem");
    btn.setAttribute("aria-pressed", String(state.finderId === g.id));
    btn.style.setProperty("--fc", g.accent);

    const top = node("span", "", "finder-card-top");
    const icon = node("span", g.icon, "finder-icon");
    icon.setAttribute("aria-hidden", "true");
    const textWrap = node("span", "", "finder-copy");
    textWrap.append(node("strong", copy.title, "finder-title"), node("span", copy.desc, "finder-desc"));
    top.append(icon, textWrap);

    const pills = node("span", "", "finder-pills");
    for (const sName of g.skills) {
      pills.append(node("span", sName, "finder-pill"));
    }

    btn.append(top, pills);
    btn.addEventListener("click", () => selectFinderGroup(g.id));
    return btn;
  }));
}

function renderDirectory() {
  const grid = $("directory-grid");
  if (!grid || !state.skills.length) return;
  const dict = I18N[state.lang];
  const groups = categories.slice(1).map((cat) => ({
    cat,
    items: state.skills.filter((s) => s.category === cat),
  })).filter((g) => g.items.length > 0);

  grid.replaceChildren(...groups.map(({ cat, items }) => {
    const box = node("div", "", "dir-group");
    const head = node("div", "", "dir-group-head");
    head.append(node("strong", cat), node("span", dict.dirCountTpl(items.length), "dir-count"));
    const list = node("div", "", "dir-list");
    for (const skill of items) {
      const row = node("button", "", "dir-row");
      row.type = "button";
      row.dataset.skill = skill.name;
      const purpose = state.lang === "id" ? (DIR_SUMMARY_ID[skill.name] || skill.summary) : skill.summary;
      row.append(
        node("span", skill.name, "dir-name"),
        node("span", purpose, "dir-purpose"),
        node("span", skill.video ? dict.dirDemo : "↗", "dir-demo-dot")
      );
      row.addEventListener("click", () => openSkill(skill, row));
      list.append(row);
    }
    box.append(head, list);
    return box;
  }));
  tagStaggerTargets();
}

function renderCards() {
  const terms = $("search").value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const activeFinder = state.finderId ? FINDER_GROUPS.find((g) => g.id === state.finderId) : null;
  const finderSet = activeFinder ? new Set(activeFinder.skills) : null;

  const matches = state.skills.filter((skill) => {
    if (finderSet && !finderSet.has(skill.name)) return false;
    if (state.demoOnly && !skill.video) return false;
    const haystack = [skill.name, skill.category, skill.description, skill.prompt || "", ...skill.tools].join(" ").toLowerCase();
    return (state.category === "All" || skill.category === state.category) && terms.every((t) => haystack.includes(t));
  });

  const bar = $("finder-active-bar");
  if (bar) {
    if (activeFinder) {
      const fLabel = (activeFinder[state.lang] || activeFinder.en).title;
      $("finder-active-text").textContent = I18N[state.lang].finderActiveTpl(fLabel, matches.length);
      bar.hidden = false;
    } else {
      bar.hidden = true;
    }
  }

  $("cards").replaceChildren(...matches.map((skill) => {
    const card = node("button", "", "card" + (finderSet && finderSet.has(skill.name) ? " is-highlighted" : ""));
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
    state.finderId = null;
    state.category = category;
    for (const item of filters.children) item.setAttribute("aria-pressed", String(item === button));
    renderFinder();
    renderCards();
    scheduleScrollReveal();
  });
  filters.append(button);
}

$("finder-clear")?.addEventListener("click", () => {
  state.finderId = null;
  renderFinder();
  renderCards();
  scheduleScrollReveal();
});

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
  state.finderId = null;
  state.demoOnly = !state.demoOnly;
  $("demo-only").setAttribute("aria-pressed", String(state.demoOnly));
  renderFinder();
  renderCards();
  scheduleScrollReveal();
});
for (const id of ["target", "single-skill", "single-shell", "detail-shell"]) {
  $(id).addEventListener("change", renderCommands);
}
$("search").addEventListener("input", () => {
  if (state.finderId) {
    state.finderId = null;
    renderFinder();
  }
  renderCards();
  scheduleScrollReveal();
});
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

/* COMMUNITY & PER-SKILL COMMENTS (GITHUB ISSUES + LOCAL PREVIEW) */
let ghComments = [];
function getLocalComments() {
  try {
    const raw = localStorage.getItem("arsenal_comments_preview");
    return raw ? JSON.parse(raw) : [];
  } catch { return []; }
}
function saveLocalComment(entry) {
  try {
    const list = getLocalComments();
    list.unshift(entry);
    localStorage.setItem("arsenal_comments_preview", JSON.stringify(list.slice(0, 20)));
  } catch {}
}
function buildCommentItems(targetFilter) {
  const all = [...getLocalComments(), ...ghComments];
  return all.filter((c) => !targetFilter || targetFilter === "ALL" || c.target === targetFilter);
}
function renderCommentNodes(container, list) {
  if (!container) return;
  if (!list.length) {
    container.replaceChildren(node("p", I18N[state.lang].comEmpty, "comment-empty"));
    return;
  }
  container.replaceChildren(...list.slice(0, 25).map((c) => {
    const card = node("div", "", "comment-item");
    const top = node("div", "", "comment-item-top");
    top.append(node("span", c.author || "Visitor"), node("span", c.target === "GENERAL" ? "SHOWCASE" : c.target, "comment-tag"));
    card.append(top, node("p", c.body));
    return card;
  }));
}
function populateCommentTargets() {
  const sel = $("comment-skill");
  const flt = $("comment-filter");
  if (!sel || !flt) return;
  const prevSel = sel.value || "GENERAL";
  const prevFlt = flt.value || "ALL";
  const dict = I18N[state.lang];
  const opts = [{ v: "GENERAL", t: dict.comGeneral }, ...state.skills.map((s) => ({ v: s.name, t: s.name }))];
  sel.replaceChildren(...opts.map((o) => { const op = node("option", o.t); op.value = o.v; return op; }));
  flt.replaceChildren(...[{ v: "ALL", t: dict.comGeneral }, { v: "GENERAL", t: "Showcase Only" }, ...state.skills.map((s) => ({ v: s.name, t: s.name }))].map((o) => {
    const op = node("option", o.t); op.value = o.v; return op;
  }));
  sel.value = prevSel;
  flt.value = prevFlt;
}
function renderCommentsFeed() {
  const flt = $("comment-filter")?.value || "ALL";
  renderCommentNodes($("comment-feed"), buildCommentItems(flt));
}
function renderSkillComments(skillName) {
  renderCommentNodes($("detail-comment-list"), buildCommentItems(skillName));
}
async function loadComments() {
  try {
    const r = await fetch("https://api.github.com/repos/triwahyu45/ARSENAL/issues?labels=comment&state=all&per_page=40");
    if (!r.ok) return;
    const issues = await r.json();
    const skillSet = new Set(state.skills.map((s) => s.name));
    ghComments = (Array.isArray(issues) ? issues : []).map((iss) => {
      const m = String(iss.title || "").match(/^\[Comment\]\[([^\]]+)\]/i);
      const fromTitle = m ? m[1].toUpperCase() : "";
      const fromLabel = (iss.labels || []).map((l) => String(l.name || "").toUpperCase()).find((n) => skillSet.has(n));
      const target = skillSet.has(fromTitle) ? fromTitle : (fromLabel || "GENERAL");
      return { author: iss.user?.login ? "@" + iss.user.login : "GitHub User", target, body: String(iss.body || iss.title || "").slice(0, 400) };
    });
    renderCommentsFeed();
    if (state.detail) renderSkillComments(state.detail.name);
  } catch {}
}
$("comment-filter")?.addEventListener("change", renderCommentsFeed);
$("comment-form")?.addEventListener("submit", (ev) => {
  ev.preventDefault();
  const target = $("comment-skill").value || "GENERAL";
  const author = ($("comment-author").value || "").trim() || "Visitor";
  const body = ($("comment-text").value || "").trim();
  if (!body) return;
  saveLocalComment({ target, author, body });
  $("comment-text").value = "";
  $("comment-status").textContent = I18N[state.lang].comSavedMsg;
  renderCommentsFeed();
  if (state.detail) renderSkillComments(state.detail.name);
  const ghUrl = "https://github.com/triwahyu45/ARSENAL/issues/new?labels=comment&title="
    + encodeURIComponent("[Comment][" + target + "] " + body.slice(0, 64))
    + "&body=" + encodeURIComponent("From: " + author + "\nTarget: " + target + "\n\n" + body);
  window.open(ghUrl, "_blank", "noopener");
});
$("detail-open-com")?.addEventListener("click", () => {
  const target = state.detail ? state.detail.name : "GENERAL";
  dialog.close();
  if ($("comment-skill")) $("comment-skill").value = target;
  if ($("comment-filter")) $("comment-filter").value = target;
  renderCommentsFeed();
  $("comments")?.scrollIntoView({ behavior: REDUCED ? "auto" : "smooth", block: "start" });
  $("comment-text")?.focus();
});

const qrisDialog = $("qris-dialog");
document.querySelectorAll("[data-open-qris]").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (dialog?.open) dialog.close();
    qrisDialog?.showModal();
  });
});
$("qris-close")?.addEventListener("click", () => qrisDialog?.close());
qrisDialog?.addEventListener("click", (e) => {
  if (e.target === qrisDialog) qrisDialog.close();
});
$("qris-copy-nmid")?.addEventListener("click", () => copyText("ID1026581652942", $("qris-copy-nmid")));

applyLang(detectLang());
renderFinder();
initMotion();
renderCommands();
playTrack(0, false, true);

Promise.all([
  fetch("skills-data.json").then((r) => { if (!r.ok) throw new Error("skills"); return r.json(); }),
  fetch("showcase-data.json").then((r) => { if (!r.ok) throw new Error("showcase"); return r.json(); }),
]).then(([skills, extra]) => {
  state.skills = skills;
  state.showcase = extra.showcase || [];
  state.missions = extra.missions || [];
  state.tracks = extra.tracks || [];
  $("single-skill").replaceChildren(...skills.map((s) => node("option", s.name)));
  animateCount($("stat-flagships"), state.skills.length);
  animateCount($("stat-demos"), state.showcase.length);
  animateCount($("stat-tracks"), state.tracks.length);
  renderCommands();
  renderTracks();
  if (!userPaused && audio.paused && !audio.dataset.trackId) {
    playTrack(0, false, true);
  } else {
    syncAudioUI();
  }
  renderPlaylist();
  showClip(0, false);
  renderFinder();
  renderMissions();
  renderCards();
  renderDirectory();
  populateCommentTargets();
  renderCommentsFeed();
  tagStaggerTargets();
  updateScrollReveals(true);
  loadComments();
}).catch(() => {
  $("count").textContent = "Catalog unavailable right now. Browse the ARSENAL GitHub repository.";
});
