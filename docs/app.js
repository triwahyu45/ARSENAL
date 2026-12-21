"use strict";
const $ = (id) => document.getElementById(id);
const categories = ["All","Video & Motion","Audio & SFX","Content & Growth","Design & Web","3D, VRoid & CAD","Robotics, CV & RE","Cloud GPU","DevOps & Ops"];
const installRepo = "https://github.com/triwahyu45/ARSENAL.git";
const state = {skills: [], category: "All", mode: "windows", detail: null};
const filters = $("filters");
const dialog = $("detail");
let previousCard = null;

function node(tag, text, className) {
  const element = document.createElement(tag);
  if (text) element.textContent = text;
  if (className) element.className = className;
  return element;
}

function command(shell, skill) {
  const target = $("target").value;
  const clone = "git clone --depth 1 " + installRepo;
  const choice = skill || "all";
  const run = shell === "unix"
    ? "bash ARSENAL/install.sh --target " + target + " --skills " + choice
    : ".\\ARSENAL\\install.ps1 -Target " + target + " -Skills " + choice;
  return clone + "\n" + run;
}

function renderCommands() {
  $("single").hidden = state.mode !== "single";
  $("command").textContent = command(state.mode === "single" ? $("single-shell").value : state.mode,
    state.mode === "single" ? $("single-skill").value : null);
  if (state.detail) $("detail-command").textContent = command($("detail-shell").value, state.detail.name);
}

function wireCopy(button, source) {
  const label = button.textContent;
  let timer;
  button.setAttribute("aria-live", "polite");
  button.addEventListener("click", async () => {
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(source.textContent);
      button.textContent = "Copied ✓";
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(source);
      selection.removeAllRanges();
      selection.addRange(range);
      button.textContent = "Selected — copy manually";
    }
    timer = setTimeout(() => { button.textContent = label; }, 2300);
  });
}

function openSkill(skill, card) {
  previousCard = card;
  state.detail = skill;
  $("detail-category").textContent = skill.category;
  $("detail-title").textContent = skill.name;
  $("detail-image").src = skill.image;
  $("detail-description").textContent = skill.description;
  const tools = [...skill.tools, ...skill.materials];
  $("detail-tools").replaceChildren(...tools.map((tool) => node("li", tool)));
  $("detail-repo").href = skill.repo;
  $("detail-doc").href = skill.skillUrl;
  $("detail-shell").value = state.mode === "unix" || (state.mode === "single" && $("single-shell").value === "unix")
    ? "unix" : "windows";
  renderCommands();
  dialog.showModal();
  $("close-detail").focus();
}

function renderCards() {
  const terms = $("search").value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const matches = state.skills.filter((skill) => {
    const haystack = [skill.name, skill.category, skill.description, ...skill.tools].join(" ").toLowerCase();
    return (state.category === "All" || skill.category === state.category) && terms.every((term) => haystack.includes(term));
  });
  const cards = matches.map((skill) => {
    const card = node("button", "", "card");
    card.type = "button";
    card.setAttribute("aria-label", skill.name + " skill details");
    const image = node("img");
    image.width = 1280;
    image.height = 640;
    image.alt = "";
    image.loading = "lazy";
    image.decoding = "async";
    image.src = skill.image;
    const body = node("span", "", "card-copy");
    const title = node("span", skill.name, "card-name");
    title.append(node("i", "↗"));
    body.append(node("span", skill.category, "card-cat"), title,
      node("span", skill.summary, "card-desc"), node("span", skill.tags.join(" · "), "tags"));
    card.append(image, body);
    card.addEventListener("click", () => openSkill(skill, card));
    return card;
  });
  $("cards").replaceChildren(...cards);
  $("count").textContent = matches.length
    ? matches.length + " of " + state.skills.length + " skills"
    : "No matching skills. Try another term or category.";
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
    for (const item of document.querySelectorAll("[data-mode]")) item.setAttribute("aria-pressed", String(item === tab));
    renderCommands();
  });
}
for (const id of ["target", "single-skill", "single-shell", "detail-shell"]) $(id).addEventListener("change", renderCommands);
$("search").addEventListener("input", renderCards);
$("close-detail").addEventListener("click", () => dialog.close());
dialog.addEventListener("close", () => previousCard?.focus());
wireCopy($("copy-install"), $("command"));
wireCopy($("copy-detail"), $("detail-command"));
renderCommands();
fetch("skills-data.json").then((response) => {
  if (!response.ok) throw new Error("Catalog unavailable");
  return response.json();
}).then((skills) => {
  state.skills = skills;
  $("single-skill").replaceChildren(...skills.map((skill) => node("option", skill.name)));
  renderCommands();
  renderCards();
}).catch(() => {
  $("count").textContent = "The skill catalog could not load. Browse the ARSENAL GitHub repository.";
});
