"use strict";
const $ = (id) => document.getElementById(id);
const categories = ["All","Video & Motion","Audio & SFX","Content & Growth","Design & Web","3D, VRoid & CAD","Robotics, CV & RE","Cloud GPU","DevOps & Ops"];
const installRepo = "https://github.com/triwahyu45/ARSENAL.git";
const state = {
  skills: [],
  showcase: [],
  missions: [],
  clipIndex: 0,
  missionId: "video",
  category: "All",
  demoOnly: false,
  mode: "windows",
  detail: null,
};
const filters = $("filters");
const dialog = $("detail");
let previousFocus = null;
const hoverFine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const isTouch = window.matchMedia("(pointer: coarse)").matches;
if (isTouch || navigator.connection?.saveData) {
  $("stage-video").preload = "none";
}

function node(tag, text, className) {
  const el = document.createElement(tag);
  if (text !== undefined && text !== null && text !== "") el.textContent = text;
  if (className) el.className = className;
  return el;
}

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
  const label = button.textContent;
  let timer;
  button.setAttribute("aria-live", "polite");
  button.addEventListener("click", async () => {
    clearTimeout(timer);
    const text = typeof getText === "function" ? getText() : getText.textContent;
    try {
      await navigator.clipboard.writeText(text);
      button.textContent = "Copied ✓";
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.append(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      button.textContent = "Copied ✓";
    }
    timer = setTimeout(() => { button.textContent = label; }, 2100);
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

  $("count").textContent = matches.length
    ? matches.length + " of " + state.skills.length + " skills" + (state.demoOnly ? " with demo video" : "")
    : "No matching skills. Try another search or clear filters.";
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
renderCommands();

Promise.all([
  fetch("skills-data.json").then((r) => { if (!r.ok) throw new Error("skills"); return r.json(); }),
  fetch("showcase-data.json").then((r) => { if (!r.ok) throw new Error("showcase"); return r.json(); }),
]).then(([skills, extra]) => {
  state.skills = skills;
  state.showcase = extra.showcase || [];
  state.missions = extra.missions || [];
  $("single-skill").replaceChildren(...skills.map((s) => node("option", s.name)));
  renderCommands();
  renderPlaylist();
  showClip(0, false);
  renderMissions();
  renderCards();
}).catch(() => {
  $("count").textContent = "Catalog unavailable right now. Browse the ARSENAL GitHub repository.";
});
