"use strict";
const $ = (id) => document.getElementById(id);
const categories = ["All","Video & Motion","Audio & SFX","Content & Growth","Design & Web","3D, VRoid & CAD","Robotics, CV & RE","Cloud GPU","DevOps & Ops"];
const installRepo = "https://github.com/triwahyu45/ARSENAL.git";
const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const hoverFine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const isTouch = window.matchMedia("(pointer: coarse)").matches;

/* INLINE SVG ICON SYSTEM (zero innerHTML, zero emojis) */
const SVG_NS = "http://www.w3.org/2000/svg";
const ICON_DEFS = {
  play: { fill: true, paths: [{ d: "M8 5.14v13.72c0 .79.87 1.27 1.54.84l10.67-6.86a1 1 0 0 0 0-1.68L9.54 4.3A1 1 0 0 0 8 5.14Z" }] },
  pause: { fill: true, paths: [{ tag: "rect", x: "6", y: "4.5", width: "4.5", height: "15", rx: "1" }, { tag: "rect", x: "13.5", y: "4.5", width: "4.5", height: "15", rx: "1" }] },
  spinner: { paths: [{ d: "M21 12a9 9 0 1 1-6.219-8.56" }], spin: true },
  music: { paths: [{ d: "M9 18V5l12-2v13" }, { tag: "circle", cx: "6", cy: "18", r: "3" }, { tag: "circle", cx: "18", cy: "16", r: "3" }] },
  volume: { paths: [{ d: "M11 5 6 9H2v6h4l5 4V5Z" }, { d: "M15.54 8.46a5 5 0 0 1 0 7.07" }, { d: "M19.07 4.93a10 10 0 0 1 0 14.14" }] },
  mute: { paths: [{ d: "M11 5 6 9H2v6h4l5 4V5Z" }, { d: "m22 9-6 6" }, { d: "m16 9 6 6" }] },
  check: { paths: [{ d: "M20 6 9 17l-5-5" }] },
  ext: { paths: [{ d: "M7 17 17 7" }, { d: "M7 7h10v10" }] },
  film: { paths: [{ tag: "rect", x: "2", y: "4", width: "20", height: "16", rx: "2" }, { d: "m10 9 5 3-5 3V9Z" }] },
  camera: { paths: [{ d: "M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z" }, { tag: "circle", cx: "12", cy: "13", r: "3" }] },
  globe: { paths: [{ tag: "circle", cx: "12", cy: "12", r: "10" }, { d: "M2 12h20" }, { d: "M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z" }] },
  pen: { paths: [{ d: "M12 20h9" }, { d: "M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" }] },
  headphones: { paths: [{ d: "M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" }] },
  cpu: { paths: [{ tag: "rect", x: "5", y: "5", width: "14", height: "14", rx: "2" }, { tag: "rect", x: "9", y: "9", width: "6", height: "6" }, { d: "M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3" }] },
  shield: { paths: [{ d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" }] },
  file: { paths: [{ d: "M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2Z" }, { d: "M14 2v6h6" }] },
  gamepad: { paths: [{ tag: "rect", x: "2", y: "6", width: "20", height: "12", rx: "4" }, { d: "M7 10v4M5 12h4M16 11h.01M18 13h.01" }] },
  sun: { paths: [{ tag: "circle", cx: "12", cy: "12", r: "4" }, { d: "M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" }] },
  moon: { paths: [{ d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" }] },
};

function makeIcon(name, sizeClass = "ico") {
  const def = ICON_DEFS[name] || ICON_DEFS.ext;
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("class", sizeClass + (def.spin ? " ico-spin" : ""));
  if (def.fill) {
    svg.setAttribute("fill", "currentColor");
  } else {
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.85");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
  }
  for (const spec of def.paths) {
    const el = document.createElementNS(SVG_NS, spec.tag || "path");
    for (const [k, v] of Object.entries(spec)) {
      if (k !== "tag") el.setAttribute(k, String(v));
    }
    svg.append(el);
  }
  return svg;
}

function setIconLabel(btn, iconName, text, sizeClass = "ico ico-sm") {
  if (!btn) return;
  btn.replaceChildren(makeIcon(iconName, sizeClass), node("span", text));
}

function setBtnIcon(btn, iconName, sizeClass = "ico") {
  if (!btn) return;
  btn.replaceChildren(makeIcon(iconName, sizeClass));
}

const I18N = {
  en: {
    navDemos: "Demos", navAudio: "Audio", navStacks: "Stacks", navSkills: "Skills", navSupport: "Support",
    heroBadge: "Open source · Local-first agent skills",
    heroEm: "25 free", heroRest: "skills built for real outputs",
    heroLede: "Watch finished clips made with ARSENAL, play original generated soundtracks, pick a workflow combo, and install only what your agent needs.",
    ctaDemos: "Watch demos", ctaPlay: "Play soundtrack", ctaPause: "Pause soundtrack", ctaSupport: "Support",
    audioCue: "Tap to play Gundul Pacul",
    statFlagships: "Flagships", statDemos: "Demos", statTracks: "Tracks", statLicense: "License",
    stripCount: "25 flagship skills",
    stripMit: "MIT licensed",
    stripTracks: "37 original tracks",
    stripPriv: "Zero telemetry",
    tfAll: "All (37)", tfDaerah: "Regional (31)", tfBand: "Full band (6)",
    openQueue: "All 37", queueTitle: "Song list (37)", searchTracks: "Search song title...",
    tapQueue: "· List", queueEmpty: "No songs match your search.",
    viewCards: "Cards", viewList: "List",
    themeToDark: "Switch to dark theme", themeToLight: "Switch to light theme",
    ctaInstall: "Install",
    core3dHint: "Drag to orbit · Tap a node",
    core3dExplode: "Explode", core3dAssemble: "Assemble",
    core3dWire: "Wireframe", core3dReset: "Reset",
    stageInstallLbl: "Install these skills",
    catFeaturedLbl: "Featured visual demos",
    catSpecsLbl: "Specialist skills",
    toolsCountTpl: (n) => n ? n + (n === 1 ? " tool" : " tools") : "Reference kit",
    installTitle: "Install ARSENAL", targetLabel: "Target", tabSingle: "Single skill",
    gitReq: "Git required · Free and open source", copyInstall: "Copy install",
    soundLabel: "Original audio lab", soundTitle: "Listen while you explore",
    soundHint: "Scroll sideways to browse, tap any track to play, or open the full queue.",
    showLabel: "Real outputs", showTitle: "See it in action",
    ioInput: "Input", ioOutput: "Output", skillsUsed: "Skills used",
    examplePrompt: "Example prompt", copyPrompt: "Copy prompt",
    buildLabel: "Workflow combos", buildTitle: "Start from a workflow combo",
    buildHint: "Pick a pipeline to get the ordered skill list, prompt, and install command.",
    comboSkills: "Combo skills", starterPrompt: "Starter prompt",
    installCombo: "Install this combo", copyCombo: "Copy combo",
    catLabel: "The catalog", catTitle: "Explore all 25 skills",
    searchPlaceholder: "Search skills or tools ( / )", hasDemo: "Has demo",
    startLabel: "Quick start", startTitle: "From install to first output",
    s1Title: "Install", s1Body: "Pick your agent and shell above (or grab a workflow combo), then run the command in your terminal.",
    s2Title: "Ask with a prompt", s2Body: "Copy any starter prompt from the demos or skill drawers into Antigravity, OpenCode, Claude Code, or Codex.",
    s3Title: "Updates and privacy", s3Body: "Optional read-only update check runs at most once every 7 days. Zero telemetry; feedback is strictly opt-in.",
    privacyLine: "Every release passes a local secret scan and SkillSpector audit before pushing to GitHub.",
    supLabel: "Support the project", supTitle: "Built from scratch. Free forever.",
    supNote: "Building, testing, documenting, and maintaining 25 local-first AI agent skills takes real time and hardware. Everything stays free under the MIT license. If ARSENAL saves you time, a small coffee helps fund updates. Feedback and a GitHub Star help just as much.",
    supGlobalBadge: "Global · Recommended",
    supGlobalPay: "PayPal · Visa · Mastercard · Amex · UnionPay · Apple Pay · Google Pay",
    supBtnGlobal: "Support globally",
    supIdBadge: "Indonesia", supIdBadge2: "Indonesia",
    supTrakteerPay: "QRIS · GoPay · DANA · OVO · Bank transfer (international cards limited)",
    supBtnTrakteer: "Support on Trakteer",
    supSaweriaPay: "QRIS · GoPay · DANA · OVO · ShopeePay · Virtual account",
    supBtnSaweria: "Support on Saweria",
    supQrisBadge: "Indonesia · 0% fee",
    supQrisPay: "Scan directly with any bank or e-wallet app (GoPay, DANA, OVO, ShopeePay, m-Banking). No login needed.",
    qrisTitle: "Direct QRIS",
    qrisSub: "DETRONICS ID - ELECTRONICS · Scan with any bank or e-wallet app.",
    qrisCopy: "Copy NMID", qrisDownload: "Download QRIS", qrisZoom: "Zoom QRIS",
    supStar: "Star on GitHub", supFeedback: "Send feedback or bug report",
    tryAgent: "Try asking your agent", includedTools: "Included tools and materials", copySkillInstall: "Copy skill install",
    realOutput: "Real output example", starterCode: "Starter code template", openGithub: "GitHub", copyCode: "Copy code",
    gitSingleFileNote: "Single-file Git versioning: keep one working file, commit every revision, and roll back to any version anytime without duplicate v2/final copies.",
    comLabel: "Community comments", comTitle: "Leave a comment or skill review",
    comHint: "Comment on the overall showcase or pick any specific skill below.",
    comTargetLbl: "Topic / skill", comNameLbl: "Name (optional)", comBodyLbl: "Your comment",
    comNamePlaceholder: "Your name", comTextPlaceholder: "Share thoughts or skill feedback...",
    comSubmit: "Post on GitHub", comAlt: "Note via SociaBuzz",
    comFilterLbl: "Filter", comViewAll: "All threads on GitHub",
    comGeneral: "Showcase general (all)", comEmpty: "No comments yet. Be the first to comment.",
    comSavedMsg: "GitHub comment form opened. Saved a local preview for your session.",
    detailComHead: "Comments on this skill", detailComBtn: "Write comment",
    copied: "Copied",
    countTpl: (m, t, d) => m ? m + " of " + t + " skills" + (d ? " with demo video" : "") : "No matching skills. Try another search or clear filters.",
    finderLabel: "Quick skill finder",
    finderTitle: "What do you want to make?",
    finderHint: "Type what you need or pick a goal below to find matching skills instantly.",
    finderPlaceholder: "What skill are you looking for? e.g. game, video, robot, PDF...",
    finderEmptyTpl: (q) => "No exact match for \"" + q + "\". Try: game, video, 3D, robot, PDF, clean PC.",
    finderMatchTpl: (n, q) => n + " matching skill" + (n === 1 ? "" : "s") + " for \"" + q + "\"",
    finderFilterBtn: "Filter in catalog",
    finderClear: "Show all 25",
    finderActiveTpl: (label, n) => "Showing " + n + " skills for: " + label,
    dirLabel: "Complete index",
    dirTitle: "All 25 skills by category",
    dirHint: "Scan every skill at a glance. Click any row to open its drawer and install command.",
    dirDemo: "Demo",
    dirCountTpl: (n) => n + (n === 1 ? " skill" : " skills"),
    ossLabel: "Powered by open source",
    ossTitle: "Built on amazing open-source tools",
    ossHint: "Every external CLI, engine, and library credited here stays with its own repo and license.",
    ossGrpAgent: "Agent, Docs & Token",
    ossGrpMedia: "Video, Audio & Web",
    ossGrp3d: "3D, CAD & Robotics",
    ossGrpQa: "QA, Security & RE",
    footerPrefix: "By TriWahyu45 · Free and ",
    footerMit: "MIT licensed",
    footerSuffix: ". Support is completely optional.",
  },
  id: {
    navDemos: "Demo", navAudio: "Audio", navStacks: "Kombo", navSkills: "Skill", navSupport: "Dukung",
    heroBadge: "Open source · Skill agent lokal",
    heroEm: "25 skill", heroRest: "gratis buat hasil nyata",
    heroLede: "Tonton hasil video asli ARSENAL, putar musik soundtrack karya sendiri, pilih paket kombo sesuai kebutuhan, lalu install cuma skill yang kamu pakai.",
    ctaDemos: "Lihat demo", ctaPlay: "Putar musik", ctaPause: "Jeda musik", ctaSupport: "Dukung",
    audioCue: "Ketuk untuk putar Gundul Pacul",
    statFlagships: "Flagship", statDemos: "Demo", statTracks: "Lagu", statLicense: "Lisensi",
    stripCount: "25 skill flagship",
    stripMit: "Lisensi MIT",
    stripTracks: "37 lagu orisinal",
    stripPriv: "Nol telemetri",
    tfAll: "Semua (37)", tfDaerah: "Lagu daerah (31)", tfBand: "Musik band (6)",
    openQueue: "Semua 37", queueTitle: "Daftar lagu (37)", searchTracks: "Cari judul lagu...",
    tapQueue: "· Daftar", queueEmpty: "Lagu tidak ditemukan.",
    viewCards: "Kartu", viewList: "Daftar",
    themeToDark: "Ganti ke tema gelap", themeToLight: "Ganti ke tema terang",
    ctaInstall: "Install",
    core3dHint: "Geser putar · Ketuk node",
    core3dExplode: "Pecah", core3dAssemble: "Rakit",
    core3dWire: "Wireframe", core3dReset: "Reset",
    stageInstallLbl: "Install skill klip ini",
    catFeaturedLbl: "Demo visual pilihan",
    catSpecsLbl: "Skill spesialis",
    toolsCountTpl: (n) => n ? n + " alat" : "Kit referensi",
    installTitle: "Install ARSENAL", targetLabel: "Agent", tabSingle: "1 skill",
    gitReq: "Perlu Git · Gratis dan open source", copyInstall: "Salin perintah",
    soundLabel: "Lab audio asli", soundTitle: "Dengerin musik sambil eksplor",
    soundHint: "Geser ke samping untuk mencari, ketuk lagu untuk memutar, atau buka daftar lengkap.",
    showLabel: "Hasil asli", showTitle: "Lihat saat dipakai",
    ioInput: "Masukan", ioOutput: "Hasil", skillsUsed: "Skill dipakai",
    examplePrompt: "Contoh prompt", copyPrompt: "Salin prompt",
    buildLabel: "Kombo workflow", buildTitle: "Mulai dari kombo alur kerja",
    buildHint: "Pilih tujuan untuk dapat urutan skill, contoh prompt, dan perintah install gabungan.",
    comboSkills: "Skill dalam kombo", starterPrompt: "Prompt awal",
    installCombo: "Install kombo ini", copyCombo: "Salin kombo",
    catLabel: "Katalog skill", catTitle: "Jelajahi semua 25 skill",
    searchPlaceholder: "Cari skill atau alat ( / )", hasDemo: "Ada demo",
    startLabel: "Mulai cepat", startTitle: "Dari install sampai hasil pertama",
    s1Title: "Install", s1Body: "Pilih agent dan shell di atas (atau pakai kombo), lalu jalankan perintahnya di terminal.",
    s2Title: "Pakai prompt", s2Body: "Salin contoh prompt dari demo atau detail skill ke Antigravity, OpenCode, Claude Code, atau Codex.",
    s3Title: "Update dan privasi", s3Body: "Cek update opsional hanya baca maksimal 7 hari sekali. Nol telemetri; feedback cuma jalan jika diizinkan.",
    privacyLine: "Setiap rilis melewati scan secret lokal dan audit SkillSpector sebelum dipush ke GitHub.",
    supLabel: "Dukung pembuatnya", supTitle: "Dibikin dari nol. Tetap gratis.",
    supNote: "Membangun, menguji, merapikan, dan memperbarui 25 skill AI ini butuh banyak waktu dan perangkat. Semuanya tetap gratis di bawah lisensi MIT. Jika ARSENAL membantu pekerjaanmu, dukungan kecil sangat membantu pembaruan berikutnya. Feedback dan bintang di GitHub juga berarti besar.",
    supGlobalBadge: "Global · Direkomendasikan",
    supGlobalPay: "PayPal · Visa · Mastercard · Amex · UnionPay · Apple Pay · Google Pay",
    supBtnGlobal: "Dukung dari luar negeri",
    supIdBadge: "Indonesia", supIdBadge2: "Indonesia",
    supTrakteerPay: "QRIS · GoPay · DANA · OVO · Transfer bank (kartu luar negeri terbatas)",
    supBtnTrakteer: "Dukung lewat Trakteer",
    supSaweriaPay: "QRIS · GoPay · DANA · OVO · ShopeePay · Virtual account",
    supBtnSaweria: "Dukung lewat Saweria",
    supQrisBadge: "Indonesia · 0% potongan",
    supQrisPay: "Scan langsung dari semua m-Banking dan e-wallet (GoPay, DANA, OVO, ShopeePay). Tanpa login.",
    qrisTitle: "QRIS langsung",
    qrisSub: "DETRONICS ID - ELECTRONICS · Scan pakai m-Banking atau e-wallet mana saja.",
    qrisCopy: "Salin NMID", qrisDownload: "Unduh QRIS", qrisZoom: "Perbesar QRIS",
    supStar: "Beri bintang di GitHub", supFeedback: "Kirim feedback / laporan bug",
    tryAgent: "Coba tanya ke agentmu", includedTools: "Alat dan materi di dalamnya", copySkillInstall: "Salin install skill",
    realOutput: "Contoh hasil nyata", starterCode: "Template kode asli (starter)", openGithub: "GitHub", copyCode: "Salin kode",
    gitSingleFileNote: "Versi Git 1 file: cukup revisi di 1 file utama dan commit tiap perubahan — mau balik ke versi lama tinggal sebut versinya, nggak perlu numpuk file v2/final dobel.",
    comLabel: "Kolom komentar", comTitle: "Kirim komentar atau ulasan skill",
    comHint: "Bisa berkomentar soal showcase secara umum atau pilih masing-masing skill.",
    comTargetLbl: "Untuk / skill", comNameLbl: "Nama (opsional)", comBodyLbl: "Isi komentar",
    comNamePlaceholder: "Namamu", comTextPlaceholder: "Tulis masukan atau pengalaman pakai skill...",
    comSubmit: "Kirim via GitHub", comAlt: "Pesan lewat SociaBuzz",
    comFilterLbl: "Filter", comViewAll: "Semua diskusi di GitHub",
    comGeneral: "Showcase umum (semua)", comEmpty: "Belum ada komentar. Jadilah yang pertama.",
    comSavedMsg: "Halaman kirim komentar GitHub dibuka. Pratinjau tersimpan di sesimu.",
    detailComHead: "Komentar untuk skill ini", detailComBtn: "Tulis komentar",
    copied: "Tersalin",
    countTpl: (m, t, d) => m ? m + " dari " + t + " skill" + (d ? " dengan video demo" : "") : "Tidak ada skill yang cocok. Coba kata kunci atau filter lain.",
    finderLabel: "Pencari skill cepat",
    finderTitle: "Mau bikin apa?",
    finderHint: "Ketik kebutuhanmu atau ketuk tujuan di bawah untuk langsung menemukan skill yang pas.",
    finderPlaceholder: "Mau cari skill apa? mis. bikin game, edit video, robot, PDF...",
    finderEmptyTpl: (q) => "Belum ada yang pas untuk \"" + q + "\". Coba: game, video, 3D, robot, PDF, laptop lag.",
    finderMatchTpl: (n, q) => n + " skill cocok untuk \"" + q + "\"",
    finderFilterBtn: "Lihat di katalog",
    finderClear: "Tampilkan semua 25",
    finderActiveTpl: (label, n) => "Menampilkan " + n + " skill untuk: " + label,
    dirLabel: "Indeks lengkap",
    dirTitle: "Daftar 25 skill per kategori",
    dirHint: "Lihat semua skill sekilas. Klik baris mana saja untuk buka detail dan perintah install.",
    dirDemo: "Demo",
    dirCountTpl: (n) => n + " skill",
    ossLabel: "Didukung open source",
    ossTitle: "Dibangun di atas ekosistem open-source keren",
    ossHint: "Semua CLI, engine, dan library eksternal di sini tetap berada di repo dan lisensi aslinya masing-masing.",
    ossGrpAgent: "Agent, Dokumen & Token",
    ossGrpMedia: "Video, Audio & Web",
    ossGrp3d: "3D, CAD & Robotika",
    ossGrpQa: "QA, Keamanan & RE",
    footerPrefix: "Oleh TriWahyu45 · Gratis dan berlisensi ",
    footerMit: "MIT",
    footerSuffix: ". Dukungan bersifat sepenuhnya opsional.",
  }
};

const FINDER_GROUPS = [
  {
    id: "video",
    icon: "film",
    skills: ["DIRECTOR", "STUDIO", "SAMURAI", "LENS"],
    en: { title: "Edit and make videos", desc: "Storyboards, kinetic reels, deterministic MP4, and AI hybrid cinema." },
    id: { title: "Edit dan bikin video", desc: "Storyboard, reel kinetik, render MP4 presisi, dan sinema hybrid AI." },
  },
  {
    id: "game",
    icon: "gamepad",
    skills: ["PRISM", "KURA", "ATELIER", "KAGAMI", "SONIC"],
    en: { title: "Build 2D / 3D games", desc: "Browser WebGL/Three.js games, PWA shell, lightweight 3D props, rigged characters, and game SFX." },
    id: { title: "Bikin game 2D / 3D", desc: "Game web Three.js/PWA, properti 3D ringan, karakter rig VRM, dan efek suara game." },
  },
  {
    id: "photo",
    icon: "camera",
    skills: ["PRISM", "LENS", "ATELIER"],
    en: { title: "Photo and anti-slop images", desc: "Optical image prompts, keyframe-first shots, and Blender softbox renders." },
    id: { title: "Foto dan gambar anti-slop", desc: "Prompt gambar optik anti-slop, keyframe sinematik, dan render softbox 3D." },
  },
  {
    id: "web3d",
    icon: "globe",
    skills: ["PRISM", "KURA", "KAGAMI"],
    en: { title: "Web UI/UX and interactive 3D", desc: "Clean interfaces, optimized CC0 3D props, and VRoid/VRM character rigs." },
    id: { title: "UI/UX web dan 3D interaktif", desc: "Desain web modern, aset properti 3D ringan, dan rig karakter VRoid/VRM." },
  },
  {
    id: "writing",
    icon: "pen",
    skills: ["SCRIBE", "SIGNAL", "KITSUNE", "FOLIO"],
    en: { title: "Writing, docs, and vectors", desc: "Humanized scripts, hooks, office templates, A4 print layouts, and exact SVG tracing." },
    id: { title: "Tulisan, dokumen, dan vektor", desc: "Skrip natural, hook, cloning template kantor, handout A4, dan tracing SVG presisi." },
  },
  {
    id: "audio",
    icon: "headphones",
    skills: ["SONIC", "ECHO"],
    en: { title: "Audio, music, and SFX", desc: "Voiceovers, SFX spotting, loudness polish, and royalty-free music." },
    id: { title: "Audio, musik, dan SFX", desc: "Voiceover, efek suara, mixing rapi, dan cari musik bebas royalti." },
  },
  {
    id: "robotics",
    icon: "cpu",
    skills: ["TITAN", "FORGE", "XRAY"],
    en: { title: "Robotics, embedded, and CAD", desc: "Drivetrain math, STM32/ESP32, parametric CAD, and authorized BLE/FW RE." },
    id: { title: "Robotika, embedded, dan CAD", desc: "Hitung motor/firmware, desain CAD parametrik, dan analisis BLE/firmware." },
  },
  {
    id: "ops",
    icon: "shield",
    skills: ["AEGIS", "PILOT", "SWEEP", "WARP", "RAZOR", "STACK", "NOVA"],
    en: { title: "Security, PC cleanup, and token saving", desc: "SAST/CI checks, workspace handoffs, disk cleanup, low-latency RDP, lean tokens, free OSS picks, and cloud GPU planning." },
    id: { title: "Keamanan, PC, dan hemat token", desc: "Audit keamanan/CI, rapikan repo, bersihkan disk PC, optimasi RDP, hemat token, alternatif OSS gratis, dan rencana GPU cloud." },
  },
];

const DIR_SUMMARY_ID = {
  DIRECTOR: "Rencanakan shot, storyboard 11 blok, dan timing edit video.",
  SAMURAI: "Validasi scene_spec.json dan render MP4 deterministik.",
  STUDIO: "Buat video kinetik, MV sinkron beat, dan edit talking-head.",
  LENS: "Forensik klip, prompt keyframe hemat kredit, dan loop mulus.",
  LOOM: "Dekompilasi MP4 H.264 ke SVG+JSON & motion vector bit-exact.",
  SONIC: "Voiceover TTS, efek suara SFX, ducking, dan normalisasi audio.",
  ECHO: "Cari musik bebas royalti lengkap dengan lisensi dan CREDITS.txt.",
  SCRIBE: "Tulis hook 0-2 detik, skrip natural, dan copywriting anti-slop.",
  KITSUNE: "Audit profil Instagram /100 dan alur balas pesan aman.",
  SIGNAL: "Skor hook/judul YouTube, potong jeda, dan analisis retensi.",
  PRISM: "Bangun UI/UX web, gerak GSAP/Three.js, dan prompt gambar anti-slop.",
  FOLIO: "Cloning template DOCX/PPTX/XLSX, dokumen cetak A4, dan tracing SVG presisi.",
  ATELIER: "Render 3D PBR softbox dan animasi exploded di Blender headless.",
  KURA: "Koleksi aset properti 3D CC0 ringan dan optimasi GLB.",
  KAGAMI: "Buat avatar VRoid dan periksa rig VRM untuk web/VTuber.",
  FORGE: "Desain CAD parametrik (STEP/STL) dan cek interferensi/DFM.",
  TITAN: "Hitung motor/baterai robot, firmware STM32/ESP32, dan ROS 2.",
  XRAY: "Dokumentasi analisis APK, firmware, dan paket BLE berizin.",
  NOVA: "Estimasi VRAM dan rencana offload GPU cloud Colab/Kaggle.",
  PILOT: "Rapikan repo, jaga handoff sesi, dan audit sebelum push.",
  WARP: "Optimasi latensi RDP dan streaming Moonlight/Sunshine 60fps.",
  STACK: "Cari alternatif OSS gratis lokal dan bandingkan lisensi.",
  RAZOR: "Pangkas pemborosan token dan konteks agent tetap akurat.",
  AEGIS: "Jalankan tes, scan secret, SAST, dan hardening CI/CD.",
  SWEEP: "Audit ruang disk, file duplikat, dan performa Windows aman.",
};

const SKILL_INTENTS = {
  DIRECTOR: "video storyboard shotlist timeline film reels tiktok shorts iklan promosi naskah visual cut scene sutradara konten",
  SAMURAI: "video mp4 render deterministik spec json katana animasi kode otomatis",
  STUDIO: "video edit musik music mv lirik kinetic talking head subtitle reels tiktok shorts remotion puppet 2d potong jeda capcut",
  LENS: "video ai veo omni seedance prompt keyframe loop sinematik anime pov generate clip gambar foto photo image",
  LOOM: "video mp4 decompile code svg json motion vector residual bit exact h264 reverse engineering layer",
  SONIC: "audio suara voice sound tts voiceover dubbing sfx efek suara mixing loudness game sound narasi podcast mic noise jernih edit suara",
  ECHO: "musik music lagu bgm soundtrack backsound bebas royalti royalty free gratis copyright youtube game audio instrument",
  SCRIBE: "nulis naskah script hook copywriting caption jualan artikel storytelling reels tiktok promosi iklan brand makalah esai tulisan",
  KITSUNE: "instagram ig reels profil bio dm webhook sosmed audit pertumbuhan followers",
  SIGNAL: "youtube yt judul thumbnail retensi chapter outlier analitik konten view",
  PRISM: "game web website ui ux desain design html css react landing page portfolio 3d threejs webgl gsap pwa animasi gambar foto photo prompt anti slop antislop maps peta banner poster dashboard aplikasi app figma canva",
  FOLIO: "pdf docx pptx xlsx word excel powerpoint laporan proposal sertifikat handout surat logo svg vektor trace cetak skripsi jurnal cv resume brosur flyer presentasi desain design typst canva",
  ATELIER: "3d blender render pbr animasi game asset produk exploded cutaway softbox realism naga dragon creature karakter photo foto",
  KURA: "3d asset properti prop game environment glb gltf pohon bangunan kota cc0 gratis free unity godot unreal",
  KAGAMI: "3d karakter avatar vtuber vroid vrm rig animasi wajah rambut kain game character foto ke 3d photo gnm glr nedo humanoit",
  FORGE: "3d cad step stl print 3d printer petg pla fdm mekanik gearbox desain teknik inventor freecad sculta forma fem bracket baut",
  TITAN: "robot robotika arduino esp32 stm32 ros2 mujoco opencv sensor lidar encoder motor pid swerve mecanum omni ackermann firmware embedded cv kamera yolo iot",
  XRAY: "reverse engineer apk android firmware ble bluetooth iot decompile jadx apktool frida keamanan hardware malware binari inspect cek aplikasi mencurigakan",
  NOVA: "gpu cloud colab kaggle training ml yolo whisper ai berat llm render gratis free vram deep learning",
  PILOT: "rapikan folder workspace project git push handoff keamanan repo lanjut chat backup rahasia secret skillspector",
  WARP: "remote desktop moonlight sunshine rdp latency tablet 60fps streaming wifi internet ping laggy slow",
  STACK: "gratis free oss open source alternatif saas llm litellm router n8n webhook otomatisasi scraping cli selfhost docker",
  RAZOR: "hemat token context rtk adhd singkat efisien mcp cache kuota irit llm",
  AEGIS: "antivirus anti virus antivirus malware trojan ransomware spyware phishing hack bobol defender firewall proteksi protek aman keamanan security scan cek virus vuln owasp secret gitleaks bandit semgrep sast test testing unit e2e playwright ci cd github actions k6 load test docker bug error",
  SWEEP: "antivirus anti virus malware virus trojan spyware defender scan bersihkan laptop lag lemot lambat slow berat disk storage ssd cache duplikat windows performa startup ram panas",
};

const SKILL_PRIMARY = {
  game: ["PRISM", "KURA", "ATELIER", "KAGAMI"],
  "edit suara": ["SONIC"],
  suara: ["SONIC"],
  audio: ["SONIC", "ECHO"],
  musik: ["ECHO", "SONIC"],
  music: ["ECHO", "SONIC"],
  free: ["STACK", "ECHO", "NOVA", "KURA"],
  gratis: ["STACK", "ECHO", "NOVA", "KURA"],
  photo: ["LENS", "PRISM", "ATELIER"],
  foto: ["LENS", "PRISM", "ATELIER"],
  desain: ["PRISM", "FOLIO", "FORGE"],
  design: ["PRISM", "FOLIO", "FORGE"],
  "anti slop": ["PRISM", "LENS"],
  antislop: ["PRISM", "LENS"],
  "anti virus": ["AEGIS", "SWEEP"],
  antivirus: ["AEGIS", "SWEEP"],
  "laptop lag": ["SWEEP"],
  "laptop lambat": ["SWEEP"],
  "pc slow": ["SWEEP"],
  sculta: ["FORGE"],
  video: ["DIRECTOR", "STUDIO", "SAMURAI", "LENS"],
  "3d": ["FORGE", "ATELIER", "KURA", "KAGAMI"],
};

function isEditDistanceOne(a, b) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  let j = 0;
  let edits = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      i += 1;
      j += 1;
      continue;
    }
    edits += 1;
    if (edits > 1) return false;
    if (a.length > b.length) i += 1;
    else if (b.length > a.length) j += 1;
    else {
      i += 1;
      j += 1;
    }
  }
  if (i < a.length || j < b.length) edits += 1;
  return edits === 1;
}

const FINDER_SUGGESTIONS = {
  en: [
    { label: "Game", query: "game" },
    { label: "Video / Reels", query: "video reels" },
    { label: "3D / CAD", query: "3d cad" },
    { label: "Robot / ESP32", query: "robot esp32" },
    { label: "Web / UI", query: "web ui" },
    { label: "PDF / Logo", query: "pdf logo" },
    { label: "Save Tokens", query: "token" },
    { label: "Clean PC", query: "clean pc" },
  ],
  id: [
    { label: "Game", query: "game" },
    { label: "Video / Reels", query: "video reels" },
    { label: "3D / Print", query: "3d print" },
    { label: "Robot / ESP32", query: "robot esp32" },
    { label: "Web / UI", query: "web ui" },
    { label: "PDF / Logo", query: "pdf logo" },
    { label: "Hemat Token", query: "hemat token" },
    { label: "Laptop Lag", query: "laptop lag" },
  ],
};

function normalizeQuery(text) {
  return String(text || "").toLowerCase().replace(/[^\p{L}\p{N}\s]+/gu, " ").trim();
}

function scoreSkillQuery(skill, rawQuery) {
  const q = normalizeQuery(rawQuery);
  if (!q) return 0;
  const tokens = q.split(/\s+/).filter((t) => t.length >= 2 || /^\d+$/.test(t));
  const stop = new Set(["bikin", "buat", "cari", "mau", "yang", "untuk", "dan", "apa", "skill", "ada", "gak", "make", "for", "and", "the", "with", "want", "find", "need", "how"]);
  const active = tokens.filter((t) => !stop.has(t));
  const checkTokens = active.length ? active : tokens;
  if (!checkTokens.length) return 0;

  const phraseKey = checkTokens.join(" ");
  const joinedKey = checkTokens.length === 2 && (checkTokens[0] === "anti" || checkTokens[0] === "non")
    ? checkTokens[0] + checkTokens[1]
    : null;

  const name = skill.name.toLowerCase();
  const intent = (SKILL_INTENTS[skill.name] || "").toLowerCase();
  const summaryId = (DIR_SUMMARY_ID[skill.name] || "").toLowerCase();
  const body = [skill.category, skill.description, skill.prompt || "", ...(skill.tools || [])].join(" ").toLowerCase();

  const intentTokens = new Set(intent.split(/\s+/).filter(Boolean));
  const summaryTokens = new Set(normalizeQuery(summaryId).split(/\s+/).filter(Boolean));
  const bodyWords = new Set(normalizeQuery(body).split(/\s+/).filter(Boolean));

  const primaryBoostList = SKILL_PRIMARY[phraseKey] || (joinedKey && SKILL_PRIMARY[joinedKey]) || null;
  let primaryBonus = 0;
  if (primaryBoostList) {
    const idx = primaryBoostList.indexOf(skill.name);
    if (idx !== -1) primaryBonus = Math.max(1, 5 - idx);
  }

  // Compound match support (e.g. "anti-slop" -> matches "anti slop" OR "antislop"; "anti-virus" -> "antivirus")
  if (joinedKey) {
    if (intentTokens.has(joinedKey) || (intentTokens.has(checkTokens[0]) && intentTokens.has(checkTokens[1]))) {
      return 10 + primaryBonus;
    }
    return 0;
  }

  let score = 0;
  let matched = 0;
  for (const tok of checkTokens) {
    let hit = 0;
    if (name === tok) hit = 12;
    else if (name.includes(tok) && tok.length >= 3) hit = 8;
    else if (intentTokens.has(tok)) hit = 6;
    else if (tok.length >= 5 && [...intentTokens].some((w) => w.startsWith(tok) || (w.length >= 5 && tok.startsWith(w)))) hit = 5;
    else if (summaryTokens.has(tok)) hit = 4;
    else if (bodyWords.has(tok)) hit = 2;
    else if (tok.length >= 5 && [...intentTokens].some((w) => w.length >= 5 && isEditDistanceOne(tok, w))) hit = 3;
    if (hit > 0) {
      matched += 1;
      score += hit;
    }
  }
  if (matched === checkTokens.length) return score + primaryBonus;
  if (matched > 0 && checkTokens.length > 1) return matched + (primaryBonus > 0 ? 1 : 0);
  return 0;
}

function rankSkillsByQuery(rawQuery) {
  return state.skills
    .map((skill) => ({ skill, score: scoreSkillQuery(skill, rawQuery) }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || a.skill.name.localeCompare(b.skill.name))
    .map((entry) => entry.skill);
}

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

function makeFlagSvg(code) {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 24 16");
  svg.setAttribute("class", "flag-ico");
  svg.setAttribute("aria-hidden", "true");
  const add = (tag, attrs) => {
    const el = document.createElementNS(ns, tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
    svg.append(el);
  };
  if (code === "id") {
    add("rect", { width: 24, height: 8, fill: "#ce1126" });
    add("rect", { y: 8, width: 24, height: 8, fill: "#f8fafc" });
  } else {
    // Crisp Union Jack (UK) for English — renders identically on Windows/macOS/mobile
    add("rect", { width: 24, height: 16, fill: "#012169" });
    add("path", { d: "M0 0 L24 16 M24 0 L0 16", stroke: "#ffffff", "stroke-width": 3.2 });
    add("path", { d: "M0 0 L24 16 M24 0 L0 16", stroke: "#c8102e", "stroke-width": 1.6 });
    add("path", { d: "M12 0 V16 M0 8 H24", stroke: "#ffffff", "stroke-width": 5.2 });
    add("path", { d: "M12 0 V16 M0 8 H24", stroke: "#c8102e", "stroke-width": 3 });
  }
  return svg;
}

function renderLangToggle(active) {
  const btn = $("lang-toggle");
  if (!btn) return;
  const makeOpt = (code, label) => {
    const opt = document.createElement("span");
    opt.className = "lang-opt" + (active === code ? " is-active" : "");
    opt.append(makeFlagSvg(code), node("span", label));
    return opt;
  };
  btn.replaceChildren(makeOpt("id", "ID"), makeOpt("en", "EN"));
  btn.setAttribute("aria-label", active === "id" ? "Bahasa Indonesia aktif. Klik untuk ganti ke English" : "English active. Click to switch to Bahasa Indonesia");
  btn.title = active === "id" ? "Switch to English" : "Ganti ke Bahasa Indonesia";
}

function applyLang(lang) {
  state.lang = lang === "id" ? "id" : "en";
  document.documentElement.lang = state.lang;
  const dict = I18N[state.lang];
  for (const el of document.querySelectorAll("[data-i18n]")) {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  }
  $("search").placeholder = dict.searchPlaceholder;
  if ($("finder-query")) $("finder-query").placeholder = dict.finderPlaceholder;
  if ($("queue-search")) $("queue-search").placeholder = dict.searchTracks;
  if ($("comment-author")) $("comment-author").placeholder = dict.comNamePlaceholder;
  if ($("comment-text")) $("comment-text").placeholder = dict.comTextPlaceholder;
  if ($("audio-cue")) $("audio-cue").hidden = true;
  renderLangToggle(state.lang);
  // Keep category filter pill label localized ("All" -> "Semua" in ID mode)
  for (const item of filters.children) {
    if (item.dataset.cat === "All") item.textContent = state.lang === "id" ? "Semua" : "All";
  }
  syncThemeUI();
  syncCore3dButtons();
  syncAudioUI();
  if (state.tracks.length) {
    renderTracks();
    renderQueueList();
  }
  if (state.skills.length) {
    renderFinder();
    renderFinderSuggest();
    renderFinderResults();
    renderDirectory();
    renderCards();
    populateCommentTargets();
    renderCommentsFeed();
    if (state.detail) {
      const outText = state.detail.outputExample?.[state.lang] || state.detail.outputExample?.en || "";
      if ($("detail-output")) $("detail-output").textContent = outText;
      renderSkillComments(state.detail.name);
    }
  }
  scheduleScrollReveal();
  try { localStorage.setItem("arsenal_lang", state.lang); } catch {}
}

function loadPref(key, fallback) {
  try {
    const v = localStorage.getItem(key);
    return v === null ? fallback : v;
  } catch {
    return fallback;
  }
}

function savePref(key, value) {
  try {
    localStorage.setItem(key, String(value));
  } catch {}
}

function syncCore3dButtons() {
  const dict = I18N[state.lang];
  const expBtn = $("core3d-explode");
  if (expBtn) {
    expBtn.setAttribute("aria-pressed", String(state.core3dExploded));
    expBtn.textContent = state.core3dExploded ? dict.core3dAssemble : dict.core3dExplode;
  }
  const wireBtn = $("core3d-wire");
  if (wireBtn) {
    wireBtn.setAttribute("aria-pressed", String(state.core3dWire));
  }
}

function syncCore3dBadge(mode, count) {
  const badge = $("core3d-badge");
  if (!badge) return;
  const n = count || state.skills.length || 25;
  badge.textContent = (mode === "webgl" ? "3D WEBGL" : "3D LITE") + " · " + n + " NODES";
}

function initCore3D() {
  const wrap = $("core3d-wrap");
  if (!wrap || core3d) return;
  const hud = $("core3d-hud");
  let activeHudSkill = null;
  import("./core3d.js").then(({ mountArsenal3D }) => {
    core3d = mountArsenal3D(wrap, {
      theme: state.theme,
      skills: state.skills,
      pinsContainer: $("core3d-pins"),
      audioPlaying: !audio.paused && !!audio.src,
      exploded: state.core3dExploded,
      wireframe: state.core3dWire,
      reducedMotion: REDUCED,
      onModeChange: syncCore3dBadge,
      onSelectSkill: (name) => {
        const sk = skillByName(name);
        if (sk) openSkill(sk, $("core3d-wrap"));
      },
      onHoverSkill: (sk) => {
        activeHudSkill = sk;
        if (!hud) return;
        if (!sk) {
          hud.hidden = true;
          return;
        }
        hud.hidden = false;
        hud.textContent = sk.name + " · " + (sk.category || "Flagship");
      },
    });
    hud?.addEventListener("click", () => {
      if (activeHudSkill) openSkill(skillByName(activeHudSkill.name) || activeHudSkill, hud);
    });
  }).catch(() => {});
}

function initScrollAndTiltMotion() {
  const bar = $("scroll-progress");
  if (bar) {
    let ticking = false;
    const updateBar = () => {
      ticking = false;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const p = Math.max(0, Math.min(1, window.scrollY / max));
      bar.style.setProperty("--scroll-p", p.toFixed(4));
    };
    window.addEventListener("scroll", () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateBar);
      }
    }, { passive: true });
    updateBar();
  }

  if (hoverFine && !REDUCED) {
    const bindZone = (sel) => {
      const zone = document.querySelector(sel);
      if (!zone) return;
      let lastCard = null;
      zone.addEventListener("pointermove", (e) => {
        const card = e.target.closest(".card, .finder-card, .support-card, .terminal");
        if (!card) return;
        if (lastCard && lastCard !== card) {
          lastCard.style.removeProperty("--rx");
          lastCard.style.removeProperty("--ry");
        }
        lastCard = card;
        const r = card.getBoundingClientRect();
        if (!r.width || !r.height) return;
        const px = e.clientX - r.left;
        const py = e.clientY - r.top;
        card.style.setProperty("--mx", px.toFixed(0) + "px");
        card.style.setProperty("--my", py.toFixed(0) + "px");
        if (card.matches(".card, .finder-card")) {
          const rx = ((py / r.height - 0.5) * -4.2).toFixed(2);
          const ry = ((px / r.width - 0.5) * 4.2).toFixed(2);
          card.style.setProperty("--rx", rx + "deg");
          card.style.setProperty("--ry", ry + "deg");
        }
      }, { passive: true });
      zone.addEventListener("pointerleave", () => {
        if (lastCard) {
          lastCard.style.removeProperty("--rx");
          lastCard.style.removeProperty("--ry");
          lastCard = null;
        }
      }, { passive: true });
    };
    bindZone("#cards");
    bindZone("#finder-grid");
    bindZone(".support-grid");
    bindZone("#install-bench");
  }
}

let core3d = null;

const savedView = loadPref("arsenal_catalog_view", "");
const savedMode = loadPref("arsenal_install_mode", "windows");
const savedTarget = loadPref("arsenal_target", "antigravity");
const savedSingleShell = loadPref("arsenal_single_shell", "windows");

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
      tag: "Jawa Tengah",
      duration: "1:16",
      src: "audio/gundul_pacul.mp3",
      group: "daerah",
    },
  ],
  trackGroup: "all",
  queueGroup: "all",
  trackLoading: false,
  trackIndex: 0,
  clipIndex: 0,
  missionId: loadPref("arsenal_mission", "video"),
  category: "All",
  finderId: null,
  demoOnly: false,
  catalogView: savedView === "cards" || savedView === "list"
    ? savedView
    : (window.matchMedia("(max-width: 640px)").matches ? "list" : "cards"),
  theme: document.documentElement.dataset.theme === "light" ? "light" : "dark",
  mode: ["windows", "unix", "single"].includes(savedMode) ? savedMode : "windows",
  target: ["antigravity", "opencode", "claude", "codex"].includes(savedTarget) ? savedTarget : "antigravity",
  singleShell: savedSingleShell === "unix" ? "unix" : "windows",
  core3dExploded: loadPref("arsenal_3d_exploded", "0") === "1",
  core3dWire: loadPref("arsenal_3d_wire", "0") === "1",
  detail: null,
};

function syncThemeUI() {
  const btn = $("theme-toggle");
  if (!btn) return;
  const isDark = state.theme === "dark";
  setBtnIcon(btn, isDark ? "sun" : "moon", "ico ico-sm");
  const label = isDark ? I18N[state.lang].themeToLight : I18N[state.lang].themeToDark;
  btn.setAttribute("aria-label", label);
  btn.title = label;
}

function applyTheme(theme) {
  state.theme = theme === "light" ? "light" : "dark";
  document.documentElement.dataset.theme = state.theme;
  // Keep category filter pill label localized ("All" -> "Semua" in ID mode)
  for (const item of filters.children) {
    if (item.dataset.cat === "All") item.textContent = state.lang === "id" ? "Semua" : "All";
  }
  syncThemeUI();
  core3d?.setTheme(state.theme);
  savePref("arsenal_theme", state.theme);
}

function syncCatalogView() {
  const cardsEl = $("cards");
  const dirEl = $("directory-grid");
  const isList = state.catalogView === "list";
  if (cardsEl) cardsEl.hidden = isList;
  if (dirEl) dirEl.hidden = !isList;
  $("view-cards")?.setAttribute("aria-pressed", String(!isList));
  $("view-list")?.setAttribute("aria-pressed", String(isList));
}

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

/* NATIVE 60FPS INTERSECTION-OBSERVER REVEAL */
let revealObserver = null;

function tagStaggerTargets() {
  let idx = 0;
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
    el.style.setProperty("--sd", ((idx % 3) * 100 + 80) + "ms");
    idx += 1;
  }
}

function ensureRevealObserver() {
  if (revealObserver || !("IntersectionObserver" in window)) return;
  revealObserver = new IntersectionObserver((entries) => {
    const vh = window.innerHeight || document.documentElement.clientHeight || 800;
    for (let i = 0; i < entries.length; i += 1) {
      const en = entries[i];
      const target = en.target;
      const rect = en.boundingClientRect;
      if (en.isIntersecting || (rect.top < vh && rect.bottom > 0)) {
        target.classList.add("is-revealed");
        target.classList.remove("is-scrolled-above");
      } else if (rect.bottom <= 0) {
        target.classList.remove("is-revealed");
        target.classList.add("is-scrolled-above");
      } else if (rect.top >= vh) {
        target.classList.remove("is-revealed");
        target.classList.remove("is-scrolled-above");
      }
    }
  }, { root: null, rootMargin: "0px 0px -16% 0px", threshold: [0, 0.06] });
}

function updateScrollReveals() {
  const all = document.querySelectorAll(".reveal, .reveal [data-stagger]");
  if (REDUCED || !("IntersectionObserver" in window)) {
    for (const el of all) {
      el.classList.add("is-revealed");
      el.classList.remove("is-scrolled-above");
    }
    return;
  }
  ensureRevealObserver();
  const vh = window.innerHeight || document.documentElement.clientHeight || 800;
  for (const el of all) {
    if (el.closest(".hero")) {
      el.classList.add("is-revealed");
      el.classList.remove("is-scrolled-above");
      continue;
    }
    const rect = el.getBoundingClientRect();
    if (rect.top < vh * 0.84 && rect.bottom > 0) {
      el.classList.add("is-revealed");
      el.classList.remove("is-scrolled-above");
    } else if (rect.bottom <= 0) {
      el.classList.remove("is-revealed");
      el.classList.add("is-scrolled-above");
    }
    revealObserver.observe(el);
  }
}

function scheduleScrollReveal() {
  updateScrollReveals();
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
  updateScrollReveals();
  for (const dd of document.querySelectorAll("[data-count]")) {
    const target = Number(dd.dataset.count);
    if (Number.isFinite(target)) animateCount(dd, target);
  }
}

/* SOUNDTRACK JUKEBOX (NATIVE <audio>, ZERO AudioContext) */
function fmtTime(sec) {
  if (!isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return m + ":" + String(s).padStart(2, "0");
}

function formatTag(tag) {
  if (!tag) return "";
  const s = String(tag);
  if (s !== s.toUpperCase()) return s;
  return s.toLowerCase().replace(/\b[a-z]/g, (ch) => ch.toUpperCase());
}

function trackIconState(loading, playing) {
  if (loading) return "spinner";
  return playing ? "pause" : "play";
}

function syncAudioUI() {
  const playing = !audio.paused && !!audio.src;
  const loading = !!state.trackLoading;
  const tr = state.tracks[state.trackIndex];
  const dict = I18N[state.lang];
  const dock = $("audio-dock");
  dock.classList.toggle("is-playing", playing);
  dock.classList.toggle("is-loading", loading);
  setBtnIcon($("dock-play"), trackIconState(loading, playing), "ico");
  $("dock-play").setAttribute("aria-label", playing ? "Pause soundtrack" : "Play soundtrack");
  setIconLabel($("hero-play-btn"), trackIconState(loading, playing), playing ? dict.ctaPause : dict.ctaPlay, "ico ico-sm");
  if (tr) {
    $("dock-title").textContent = tr.title;
    if ($("dock-count")) $("dock-count").textContent = (state.trackIndex + 1) + " / " + state.tracks.length;
    $("dock-time").textContent = fmtTime(audio.currentTime) + " / " + (isFinite(audio.duration) ? fmtTime(audio.duration) : tr.duration);
  }
  $("dock-viz").classList.toggle("anim", playing && !loading && audio.readyState >= 2);
  core3d?.setAudioPlaying(playing);

  for (const card of $("track-grid").children) {
    const isCurrent = Number(card.dataset.idx) === state.trackIndex;
    const isPlaying = isCurrent && playing;
    const isLoading = isCurrent && loading;
    card.classList.toggle("is-active", isCurrent);
    card.classList.toggle("is-playing", isPlaying);
    card.classList.toggle("is-loading", isLoading);
    const btn = card.querySelector(".track-play");
    if (btn) setBtnIcon(btn, trackIconState(isLoading, isPlaying), "ico ico-sm");
  }
  const queueList = $("queue-list");
  if (queueList) {
    for (const row of queueList.children) {
      if (!row.dataset?.idx) continue;
      const isCurrent = Number(row.dataset.idx) === state.trackIndex;
      const isPlaying = isCurrent && playing;
      const isLoading = isCurrent && loading;
      row.classList.toggle("is-active", isCurrent);
      row.classList.toggle("is-playing", isPlaying);
      const dot = row.querySelector(".queue-play-dot");
      if (dot) setBtnIcon(dot, trackIconState(isLoading, isPlaying), "ico ico-xs");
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
  /* Disabled floating banner so content on mobile/desktop is never obscured */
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
    savePref("arsenal_track", state.tracks[nextIdx].id);
  }
  state.trackIndex = nextIdx;
  state.trackLoading = true;
  const tr = state.tracks[state.trackIndex];
  const reqId = ++playReqId;
  syncAudioUI();
  scrollRailToActive($("track-grid"), ".track-card.is-active");

  if (audio.getAttribute("src") !== tr.src) audio.src = tr.src;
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
    const playIcon = node("span", "", "track-play");
    playIcon.setAttribute("aria-hidden", "true");
    playIcon.append(makeIcon("play", "ico ico-sm"));
    const copy = node("span", "", "track-copy");
    const meta = node("span", "", "track-meta-line");
    meta.append(node("span", formatTag(tr.tag), "track-tag"), node("span", "·"), node("span", tr.duration, "track-dur"));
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
    const num = node("span", String(idx + 1), "queue-num");
    const dot = node("span", "", "queue-play-dot");
    dot.setAttribute("aria-hidden", "true");
    dot.append(makeIcon("play", "ico ico-xs"));
    const copy = node("span", "", "queue-copy");
    copy.append(node("strong", tr.title), node("span", formatTag(tr.tag), "queue-tag"));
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

// Swipe left/right on floating dock info area to skip tracks on mobile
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
  setBtnIcon($("dock-mute"), audio.muted ? "mute" : "volume", "ico ico-sm");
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
  const clip = state.showcase[state.clipIndex];
  if (clip && $("stage-install-cmd")) {
    $("stage-install-cmd").textContent = buildCommand(activeShell(), clip.skills.join(","));
  }
}

async function copyText(text, button) {
  if (!button) return;
  const prev = button.dataset.i18n ? I18N[state.lang][button.dataset.i18n] : button.textContent;
  clearTimeout(button._copyTimer);
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.append(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
  }
  setIconLabel(button, "check", I18N[state.lang].copied, "ico ico-xs");
  button._copyTimer = setTimeout(() => { button.textContent = prev; }, 2000);
}

function wireCopy(button, getText) {
  if (!button) return;
  button.setAttribute("aria-live", "polite");
  button.addEventListener("click", () => {
    const text = typeof getText === "function" ? getText() : getText.textContent;
    copyText(text, button);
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

  const outBox = $("detail-output-box");
  const outText = skill.outputExample?.[state.lang] || skill.outputExample?.en || "";
  if (outBox) {
    outBox.hidden = !outText;
    $("detail-output").textContent = outText;
  }

  const tmplBox = $("detail-template-box");
  const tmpl = skill.template;
  if (tmplBox) {
    if (tmpl && tmpl.code) {
      tmplBox.hidden = false;
      $("detail-template-path").textContent = tmpl.path;
      $("detail-template-link").href = tmpl.url;
      $("detail-template-code").textContent = tmpl.code;
    } else {
      tmplBox.hidden = true;
    }
  }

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
  const playOverlay = $("stage-play-overlay");
  const theatre = document.querySelector(".theatre");
  const frame = document.querySelector(".stage-frame");
  const backdrop = $("stage-backdrop");
  const asp = String(clip.aspect || "16:9");
  const layoutCls = asp === "9:16" ? "is-vertical" : (asp === "4:5" ? "is-portrait" : "is-landscape");
  for (const el of [theatre, frame]) {
    if (!el) continue;
    el.classList.remove("is-vertical", "is-portrait", "is-landscape");
    el.classList.add(layoutCls);
  }
  if (frame) {
    frame.classList.add("is-switching");
    setTimeout(() => frame.classList.remove("is-switching"), 180);
  }
  if (backdrop && clip.poster) {
    backdrop.style.backgroundImage = `url("${clip.poster}")`;
  }
  video.pause();
  video.preload = "none";
  if (clip.video) {
    if (img) img.hidden = true;
    video.hidden = false;
    video.poster = clip.poster;
    if (video.getAttribute("src") !== clip.video) {
      video.src = clip.video;
      if (autoplay) video.load();
    }
    if (playOverlay) playOverlay.hidden = Boolean(autoplay);
    if (autoplay) video.play().catch(() => { if (playOverlay) playOverlay.hidden = false; });
  } else {
    video.removeAttribute("src");
    video.hidden = true;
    if (playOverlay) playOverlay.hidden = true;
    if (img) {
      img.hidden = false;
      img.src = clip.poster;
      img.alt = clip.title;
    }
  }
  if ($("stage-install-cmd")) {
    $("stage-install-cmd").textContent = buildCommand(activeShell(), clip.skills.join(","));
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
  if (autoplay) savePref("arsenal_clip", clip.id);
}

function renderPlaylist() {
  const pl = $("playlist");
  const len = state.showcase.length;
  let cols = 5;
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
      savePref("arsenal_mission", m.id);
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

function renderFinderSuggest() {
  const wrap = $("finder-suggest");
  if (!wrap) return;
  const activeQ = normalizeQuery($("finder-query")?.value || "");
  const list = FINDER_SUGGESTIONS[state.lang] || FINDER_SUGGESTIONS.en;
  wrap.replaceChildren(...list.map((item) => {
    const chip = node("button", item.label, "finder-suggest-chip" + (activeQ === normalizeQuery(item.query) ? " is-active" : ""));
    chip.type = "button";
    chip.addEventListener("click", () => {
      const inp = $("finder-query");
      if (!inp) return;
      inp.value = activeQ === normalizeQuery(item.query) ? "" : item.query;
      renderFinderSuggest();
      renderFinderResults();
      inp.focus();
    });
    return chip;
  }));
}

function renderFinderResults() {
  const box = $("finder-results");
  const clearBtn = $("finder-query-clear");
  const raw = ($("finder-query")?.value || "").trim();
  if (clearBtn) clearBtn.hidden = !raw;
  if (!box) return;
  if (!raw) {
    box.hidden = true;
    box.replaceChildren();
    document.body.classList.remove("finder-searching");
    return;
  }
  document.body.classList.add("finder-searching");
  const dict = I18N[state.lang];
  const ranked = rankSkillsByQuery(raw);
  box.hidden = false;
  if (!ranked.length) {
    const emptyMsg = node("div", dict.finderEmptyTpl(raw), "finder-match-desc");
    const tryRow = node("div", "", "finder-suggest");
    const fallbackChips = (FINDER_SUGGESTIONS[state.lang] || FINDER_SUGGESTIONS.en).slice(0, 4);
    tryRow.append(...fallbackChips.map((item) => {
      const chip = node("button", item.label, "finder-chip");
      chip.type = "button";
      chip.addEventListener("click", () => {
        const inp = $("finder-query");
        if (!inp) return;
        inp.value = item.query;
        renderFinderSuggest();
        renderFinderResults();
        inp.focus();
      });
      return chip;
    }));
    box.replaceChildren(emptyMsg, tryRow);
    return;
  }
  const head = node("div", "", "finder-results-head");
  const countEl = node("span", dict.finderMatchTpl(ranked.length, raw));
  const jumpBtn = node("button", dict.finderFilterBtn, "btn tiny-btn");
  jumpBtn.type = "button";
  jumpBtn.addEventListener("click", () => {
    state.finderId = null;
    state.category = "All";
    $("search").value = raw;
    for (const item of filters.children) {
      item.setAttribute("aria-pressed", String(item.textContent === "All"));
    }
    renderFinder();
    renderCards();
    $("catalog")?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  head.append(countEl, jumpBtn);

  const list = node("div", "", "finder-results-list");
  list.append(...ranked.slice(0, 6).map((skill) => {
    const btn = node("button", "", "finder-match");
    btn.type = "button";
    const top = node("div", "", "finder-match-top");
    top.append(node("strong", skill.name), node("span", skill.category, "finder-match-cat"));
    const descText = state.lang === "id" ? (DIR_SUMMARY_ID[skill.name] || skill.description) : skill.description;
    const desc = node("span", descText.slice(0, 96) + (descText.length > 96 ? "..." : ""), "finder-match-desc");
    btn.append(top, desc);
    btn.addEventListener("click", () => openSkill(skill, btn));
    return btn;
  }));
  box.replaceChildren(head, list);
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

    const top = node("span", "", "finder-card-top");
    const icon = node("span", "", "finder-icon");
    icon.setAttribute("aria-hidden", "true");
    icon.append(makeIcon(g.icon, "ico"));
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

function filteredSkills() {
  const rawQuery = $("search").value.trim();
  const activeFinder = state.finderId ? FINDER_GROUPS.find((g) => g.id === state.finderId) : null;
  const finderSet = activeFinder ? new Set(activeFinder.skills) : null;
  const rankedSet = rawQuery ? new Map(rankSkillsByQuery(rawQuery).map((s, i) => [s.name, i])) : null;

  const matches = state.skills.filter((skill) => {
    if (finderSet && !finderSet.has(skill.name)) return false;
    if (state.demoOnly && !skill.video) return false;
    if (state.category !== "All" && skill.category !== state.category) return false;
    if (!rawQuery) return true;
    const haystack = [skill.name, skill.category, skill.description, skill.prompt || "", ...(skill.tools || []), SKILL_INTENTS[skill.name] || ""].join(" ").toLowerCase();
    const terms = rawQuery.toLowerCase().split(/\s+/).filter(Boolean);
    return (rankedSet && rankedSet.has(skill.name)) || terms.every((t) => haystack.includes(t));
  });
  if (rankedSet) {
    matches.sort((a, b) => (rankedSet.get(a.name) ?? 999) - (rankedSet.get(b.name) ?? 999));
  }
  return { matches, activeFinder, finderSet };
}

function renderDirectory(preFiltered) {
  const grid = $("directory-grid");
  if (!grid || !state.skills.length) return;
  const dict = I18N[state.lang];
  const pool = preFiltered || filteredSkills().matches;
  const groups = categories.slice(1).map((cat) => ({
    cat,
    items: pool.filter((s) => s.category === cat),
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
      const badge = node("span", "", "dir-demo-dot" + (skill.video ? " has-demo" : ""));
      if (skill.video) {
        badge.append(makeIcon("play", "ico ico-xs"), node("span", dict.dirDemo));
      } else {
        badge.append(makeIcon("ext", "ico ico-xs"));
      }
      row.append(
        node("span", skill.name, "dir-name"),
        node("span", purpose, "dir-purpose"),
        badge
      );
      row.addEventListener("click", () => openSkill(skill, row));
      list.append(row);
    }
    box.append(head, list);
    return box;
  }));
  tagStaggerTargets();
}

const REAL_VISUAL_SKILLS = new Set(["DIRECTOR", "SAMURAI", "ATELIER", "FORGE", "TITAN", "KAGAMI"]);
const CAT_DOT_COLORS = {
  "Video & Motion": "#ff7438",
  "Audio & SFX": "#38bdf8",
  "Content & Growth": "#a78bfa",
  "Design & Web": "#f59e0b",
  "3D, VRoid & CAD": "#2dd4bf",
  "Robotics, CV & RE": "#4ade80",
  "Cloud GPU": "#60a5fa",
  "DevOps & Ops": "#f472b6",
};

function buildSkillCard(skill, dict, finderSet) {
  const showMedia = REAL_VISUAL_SKILLS.has(skill.name);
  const card = node("button", "", "card " + (showMedia ? "has-media" : "is-spec") + (finderSet && finderSet.has(skill.name) ? " is-highlighted" : ""));
  card.type = "button";
  card.setAttribute("aria-label", skill.name + " skill details");

  if (showMedia) {
    const media = node("span", "", "card-media");
    const img = node("img");
    img.width = 1280;
    img.height = 640;
    img.alt = "";
    img.loading = "lazy";
    img.decoding = "async";
    img.src = skill.poster || skill.image;
    media.append(img);

    if (skill.video) {
      const demoBadge = node("span", "", "demo-badge");
      demoBadge.append(makeIcon("play", "ico ico-xs"), node("span", "Demo"));
      media.append(demoBadge);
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
    card.append(media);
  }

  const body = node("span", "", "card-copy");
  const catRow = node("span", "", "card-cat");
  const dot = node("span", "", "card-cat-dot");
  dot.style.background = CAT_DOT_COLORS[skill.category] || "#ff7438";
  catRow.append(dot, node("span", skill.category));
  const title = node("span", "", "card-name");
  title.append(node("span", skill.name), makeIcon("ext", "ico ico-sm"));
  const localizedDesc = state.lang === "id" ? (DIR_SUMMARY_ID[skill.name] || skill.summary) : skill.summary;
  const toolCount = (skill.tools || []).length;
  const metaLabel = dict.toolsCountTpl(toolCount) + (skill.video ? " · Demo" : "");
  body.append(
    catRow,
    title,
    node("span", localizedDesc, "card-desc"),
    node("span", metaLabel, "tags")
  );
  card.append(body);
  card.addEventListener("click", () => openSkill(skill, card));
  return card;
}

function renderCards() {
  const { matches, activeFinder, finderSet } = filteredSkills();
  const dict = I18N[state.lang];

  const bar = $("finder-active-bar");
  if (bar) {
    if (activeFinder) {
      const fLabel = (activeFinder[state.lang] || activeFinder.en).title;
      $("finder-active-text").textContent = dict.finderActiveTpl(fLabel, matches.length);
      bar.hidden = false;
    } else {
      bar.hidden = true;
    }
  }

  const featured = matches.filter((sk) => REAL_VISUAL_SKILLS.has(sk.name));
  const specs = matches.filter((sk) => !REAL_VISUAL_SKILLS.has(sk.name));
  const blocks = [];

  if (featured.length) {
    if (specs.length) blocks.push(node("p", dict.catFeaturedLbl, "cards-group-label"));
    const grid = node("div", "", "cards-grid cards-featured");
    grid.replaceChildren(...featured.map((sk) => buildSkillCard(sk, dict, finderSet)));
    blocks.push(grid);
  }
  if (specs.length) {
    if (featured.length) blocks.push(node("p", dict.catSpecsLbl, "cards-group-label"));
    const grid = node("div", "", "cards-grid cards-specs");
    grid.replaceChildren(...specs.map((sk) => buildSkillCard(sk, dict, finderSet)));
    blocks.push(grid);
  }

  $("cards").replaceChildren(...blocks);

  renderDirectory(matches);
  syncCatalogView();
  $("count").textContent = dict.countTpl(matches.length, state.skills.length, state.demoOnly);
}

for (const category of categories) {
  const button = node("button", category);
  button.type = "button";
  button.dataset.cat = category;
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
  tab.setAttribute("aria-pressed", String(tab.dataset.mode === state.mode));
  tab.addEventListener("click", () => {
    state.mode = tab.dataset.mode;
    savePref("arsenal_install_mode", state.mode);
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
  $(id).addEventListener("change", () => {
    if (id === "target") savePref("arsenal_target", $("target").value);
    if (id === "single-shell") savePref("arsenal_single_shell", $("single-shell").value);
    renderCommands();
  });
}
$("finder-query")?.addEventListener("input", () => {
  renderFinderSuggest();
  renderFinderResults();
});
$("finder-query-clear")?.addEventListener("click", () => {
  const inp = $("finder-query");
  if (!inp) return;
  inp.value = "";
  renderFinderSuggest();
  renderFinderResults();
  inp.focus();
});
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
wireCopy($("copy-stage-install"), $("stage-install-cmd"));
$("stage-play-overlay")?.addEventListener("click", () => {
  const vid = $("stage-video");
  if (!vid || !vid.getAttribute("src")) return;
  vid.load();
  vid.play().catch(() => {});
});
$("stage-video")?.addEventListener("play", () => {
  if ($("stage-play-overlay")) $("stage-play-overlay").hidden = true;
});
$("stage-video")?.addEventListener("pause", () => {
  const clip = state.showcase[state.clipIndex];
  if ($("stage-play-overlay") && clip?.video) $("stage-play-overlay").hidden = false;
});
wireCopy($("copy-detail-prompt"), $("detail-prompt"));
wireCopy($("copy-detail-template"), $("detail-template-code"));
wireCopy($("copy-combo-prompt"), $("combo-prompt"));
wireCopy($("copy-combo-install"), $("combo-command"));
$("lang-toggle").addEventListener("click", () => applyLang(state.lang === "id" ? "en" : "id"));
$("theme-toggle")?.addEventListener("click", () => applyTheme(state.theme === "dark" ? "light" : "dark"));
$("view-cards")?.addEventListener("click", () => { state.catalogView = "cards"; savePref("arsenal_catalog_view", "cards"); syncCatalogView(); });
$("view-list")?.addEventListener("click", () => { state.catalogView = "list"; savePref("arsenal_catalog_view", "list"); syncCatalogView(); });
$("core3d-explode")?.addEventListener("click", () => {
  state.core3dExploded = !state.core3dExploded;
  savePref("arsenal_3d_exploded", state.core3dExploded ? "1" : "0");
  core3d?.setExploded(state.core3dExploded);
  syncCore3dButtons();
});
$("core3d-wire")?.addEventListener("click", () => {
  state.core3dWire = !state.core3dWire;
  savePref("arsenal_3d_wire", state.core3dWire ? "1" : "0");
  core3d?.setWireframe(state.core3dWire);
  syncCore3dButtons();
});
$("core3d-reset")?.addEventListener("click", () => {
  state.core3dExploded = false;
  state.core3dWire = false;
  savePref("arsenal_3d_exploded", "0");
  savePref("arsenal_3d_wire", "0");
  core3d?.resetView();
  syncCore3dButtons();
});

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
    top.append(node("span", c.author || "Visitor"), node("span", c.target === "GENERAL" ? "Showcase" : c.target, "comment-tag"));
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
  flt.replaceChildren(...[{ v: "ALL", t: dict.comGeneral }, { v: "GENERAL", t: "Showcase only" }, ...state.skills.map((s) => ({ v: s.name, t: s.name }))].map((o) => {
    const op = node("option", o.t); op.value = o.v; return op;
  }));
  sel.value = prevSel;
  flt.value = prevFlt;
}
function renderCommentsFeed() {
  const flt = $("comment-filter")?.value || "ALL";
  const items = buildCommentItems(flt);
  $("comments-layout")?.classList.toggle("is-empty", items.length === 0);
  renderCommentNodes($("comment-feed"), items);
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
    if (state.detail) {
      const outText = state.detail.outputExample?.[state.lang] || state.detail.outputExample?.en || "";
      if ($("detail-output")) $("detail-output").textContent = outText;
      renderSkillComments(state.detail.name);
    }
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
$("qris-inline-copy")?.addEventListener("click", () => copyText("ID1026581652942", $("qris-inline-copy")));

$("target").value = state.target;
$("single-shell").value = state.singleShell;
applyLang(detectLang());
syncCore3dButtons();
renderFinder();
renderFinderSuggest();
initMotion();
initScrollAndTiltMotion();
initCore3D();
renderCommands();

Promise.all([
  fetch("skills-data.json").then((r) => { if (!r.ok) throw new Error("skills"); return r.json(); }),
  fetch("showcase-data.json").then((r) => { if (!r.ok) throw new Error("showcase"); return r.json(); }),
]).then(([skills, extra]) => {
  state.skills = skills;
  state.showcase = extra.showcase || [];
  state.missions = extra.missions || [];
  state.tracks = extra.tracks || [];
  const savedMission = state.missions.find((m) => m.id === state.missionId);
  if (!savedMission && state.missions.length) state.missionId = state.missions[0].id;
  const savedTrackId = loadPref("arsenal_track", "");
  const savedTrackIdx = state.tracks.findIndex((t) => t.id === savedTrackId);
  if (savedTrackIdx >= 0) {
    state.trackIndex = savedTrackIdx;
    audio.src = state.tracks[savedTrackIdx].src;
  }
  const savedClipId = loadPref("arsenal_clip", "");
  const savedClipIdx = state.showcase.findIndex((c) => c.id === savedClipId);
  $("single-skill").replaceChildren(...skills.map((s) => node("option", s.name)));
  animateCount($("stat-flagships"), state.skills.length);
  animateCount($("stat-demos"), state.showcase.length);
  animateCount($("stat-tracks"), state.tracks.length);
  renderCommands();
  renderTracks();
  syncAudioUI();
  renderPlaylist();
  showClip(savedClipIdx >= 0 ? savedClipIdx : 0, false);
  core3d?.setSkills(state.skills);
  renderFinder();
  renderFinderSuggest();
  renderFinderResults();
  renderMissions();
  renderCards();
  renderDirectory();
  populateCommentTargets();
  renderCommentsFeed();
  tagStaggerTargets();
  updateScrollReveals();
  loadComments();
}).catch(() => {
  $("count").textContent = "Catalog unavailable right now. Browse the ARSENAL GitHub repository.";
});
