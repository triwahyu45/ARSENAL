---
name: arsenal
description: Choose ARSENAL skills, coordinate specialist workflows, or resume work across AI agents and chats (lanjut, pindah agent, serah terima).
license: MIT
---

# ARSENAL Skill Router

ARSENAL is both a portfolio of focused skills and a portable work layer across AI agents. Choose the fewest skills that materially improve the result; keep reusable skills and project handoffs readable across runtimes. Do useful work directly when a specialist adds no value.

## Bridge between agents

For cross-agent setup, project handoff, or questions about where shared skills/state belong, read [`references/agent-bridge.md`](references/agent-bridge.md). Treat it as ARSENAL's compatibility contract for Codex, Antigravity, Claude Code, OpenCode, DeepSeek Harness, and future Agent Skills-compatible runtimes.

- Keep one canonical copy of each personal skill; runtime directories should be links or thin adapters, not divergent skill copies.
- Keep project-specific decisions, progress, and next actions in the project's `.agents/WORKSPACE_STATE.md`; never rely on chat history as the only project memory.
- Follow the host's native instruction-file convention, but point it at the same project rules and state. Do not duplicate incompatible versions of the workflow.
- On resume, inspect the current state and files, validate whether the recorded next action is still valid, then continue authorized work without asking the user to restate it.
- A skill or handoff file provides workflow context, not permission for external, destructive, account, or publication actions.

## Route by outcome

| Need | Start with | Add when useful |
| --- | --- | --- |
| Plan a video, animation, or visual story | `DIRECTOR` | `SAMURAI` for deterministic scene specs; `STUDIO` for production; `LENS` for hybrid AI cinema; `SONIC` for voice and sound; `ECHO` for licensed music |
| Make or inspect 3D | `ATELIER` for Blender; `KURA` for reusable assets; `KAGAMI` for VRoid/VRM; `FORGE` for CAD/FEM; `Sculta` *(ex-Forma, GPL-3.0)* for zero-GPU pure-Rust B-rep CLI/MCP ([notes](references/sculta-and-windows-install.md)) | `STUDIO` or `SAMURAI` to turn a designed scene into a rendered explainer |
| Build a robot or embedded system | `TITAN` | `FORGE` for physical parts; `NOVA` for GPU workloads; `XRAY` for authorized device/firmware investigation; `AEGIS` for software QA/security |
| Build or improve a website/UI | `PRISM` | `AEGIS` for tests and security review; `KURA` when 3D assets help |
| Create formal documents, print PDFs, or exact SVG logos | `FOLIO` | `PRISM` for web UIs; `SCRIBE` for copy drafting; `AEGIS` for automated artifact checks |
| Write, grow, or distribute content | `SCRIBE` for writing; `SIGNAL` for YouTube; `KITSUNE` for Instagram operations | `DIRECTOR`, `STUDIO`, `SONIC`, or `ECHO` for media production |
| Research, reverse engineer, or use cloud compute | `XRAY` for authorized reverse engineering; `NOVA` for cloud GPU; `STACK` for open-source alternatives | `AEGIS` for a security-sensitive implementation |
| Organize, debug, or speed up the workspace | `PILOT` for project continuity; `SWEEP` for Windows forensics; `RAZOR` for token/context efficiency; `WARP` for remote desktop performance | `AEGIS` for reproducible software checks |

## Work across stages

1. Identify the deliverable, constraints, and acceptance checks. Recover missing details from context and artifacts. Choose reversible defaults. Only ask about unresolved consequential choices or required authorization. Continue independent work.
2. Select one lead skill for the deliverable. Add a second skill only for a distinct stage or specialist capability. Check that the skills and their required tools are actually available before promising a workflow.
3. Pass concrete artifacts between stages (for example, a shot list, scene specification, CAD exchange file, test report, or source citations). Preserve the user's constraints and provenance at each handoff.
4. Verify the deliverable with the most relevant native or automated checks. Report what was checked and any limitation; a skill name or successful render alone does not establish professional quality.

Examples: a robotics explainer can flow `TITAN` (verified mechanism) → `DIRECTOR` (visual explanation) → `STUDIO` (render) → `SONIC` (voice/audio) → `AEGIS` (artifact checks). A product visualization can flow `FORGE` (dimensioned geometry) → `ATELIER` (materials and lighting) → `STUDIO` (edited presentation). A site with a 3D hero can flow `PRISM` (interface) + `KURA` (asset) → Playwright checks → `AEGIS` (regression/security checks).

## Adversarial MoA Council (High-Stakes Decisions)

For high-stakes research, architecture choices, or flagship hooks, never trust a single confident AI or blind majority vote — load [`references/moa-adversarial-council.md`](references/moa-adversarial-council.md) and [`templates/moa_council_spec.json`](templates/moa_council_spec.json):
1. Run `2+` **blind isolated proposers** (no peeking) or a 4-role lens (`Idea / Critic / Audience / Business`).
2. Run a dedicated **adversarial critic** to open primary sources, check dates/numbers, and flag unbacked promises.
3. Synthesize as an **evidence-weighted judge** — cut unproven claims even under `3/4` agreement, and verify critic objections with proof too.

## Catalog and downloads

- Keep the catalog, gallery and ZIP links in the same alphabetical order. Center the name and main artwork within the middle 640 × 640 of each 1280 × 640 preview. Use real project outputs where available and label illustrative examples.
- For authorized publishing, check the project's existing Playwright launcher for its dedicated automation profile. Use headless mode and verify the account in the UI. Never copy browser sessions or close personal browsers to troubleshoot.
- Verify the public repository's `og:image` and compare the downloaded image to the intended file. A README image alone does not set the social preview. Check public ZIPs without authentication, including the archive contents and standalone reference links.

## Boundaries

- Respect the user's requested tools and workflow. Prefer available local CLI, APIs, and headless automation; a skill does not authorize opening a GUI, accessing accounts, publishing, or sending data.
- Treat a skill's required application, MCP, license, network access, and authentication as dependencies to check, not as implied permission to install or connect them.
- Keep task-specific facts in the project, and general reusable lessons in the relevant specialist skill. Do not create another skill for a one-off variation.
- For actions with external effects, follow the user's authorization and the relevant skill's safeguards. Preview and verify artifacts before delivery.

Optional support: [SociaBuzz (Global)](https://sociabuzz.com/triwahyu45/tribe) · [Trakteer (ID)](https://trakteer.id/triwahyu45) · [Saweria (ID)](https://saweria.co/triwahyu45).

## Mode Picker, Checkpoints & Preferences

- **Pick variant first (when unspecified):** Offer one compact numbered choice (e.g. domain (`Video / Audio / 3D-CAD / Robotics / Web / Sec`) and agent runtime (`Antigravity / Codex / Claude / OpenCode`)) with a recommended default; skip asking if the user already specified it.
- **Stage checkpoints:** Pause briefly for an `"oke"` before expensive/irreversible steps (full render, CAD export, firmware flash, deploy, or publish) unless the user asked for full autopilot.
- **Save user taste:** After completing a run, note confirmed non-secret preferences/defaults (e.g. chosen style, language, chassis, voice) in `.agents/WORKSPACE_STATE.md` or local notes so future runs stay consistent.
- **End-of-task tag:** Close non-trivial tasks with one short tag: `Skill: ARSENAL` (or `Skill: ARSENAL (Updated)` if improved); explain details only when asked.

## Auto-Fix First (Never Punt Solvable Technical Blockers)

When encountering a solvable local error, drift, or missing setup — **fix it immediately, verify, and report the completed fix** instead of pausing to ask the user:
- **Lock / catalog / sync drift:** missing `skills.lock` entry, stale commit hash, or out-of-sync active copy → register/sync it, run `scripts/verify_arsenal.py`, and push when authorized.
- **GPU / WebGPU / headless browser disabled or failing:** retry with explicit safe renderer flags (`--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader` for software WebGL, or `device_scale_factor=1` on Windows DPI scaling — keep the browser sandbox enabled) before declaring WebGL/GPU blocked.
- **Missing Python/Node tool, port conflict, or temp lock (`EPERM`):** inspect exact path/env, switch to the existing venv/runtime or safe retry/temp atomic write, and keep moving.
- **Honest safety boundary:** never bypass authentication, CAPTCHAs, anti-bot walls, or security checks, and never run destructive/irreversible actions without consent.

## Auto-Git (Mandatory for Code Projects)
- For code-based projects lacking `.git`, auto `git init` + binary/secret `.gitignore` (heavy media, caches, builds, `.env*`), and create structured `git commit` (`feat:`/`fix:`/`chore:`) after every verified feature, bugfix, or state iteration.

## Updates & Feedback (Optional)

- **Companion tool & plugin check (read-only):** On a fresh machine or when a tool/MCP seems missing, run `python -B ~/.config/arsenal/arsenal_doctor.py --profile creator|gamedev|robotics|devsec|full` (shows `[OK]` / `[MISSING]` / `[PLUGIN]` hints for `yt-dlp`, `ffmpeg`, `playwright`, `rtk`, `skillspector`, `blender`, `freecad`, `platformio`, etc. — never auto-installs without consent).

- **Weekly update check (read-only):** At most every 7 days, if `~/.config/arsenal/check_updates.py` exists, run `python -B ~/.config/arsenal/check_updates.py --quiet` (zero telemetry, never auto-overwrites; disable with `--disable`).
- **Private feedback (opt-in):** Missing/outdated `~/.config/arsenal/feedback.json` means **off**; never interrupt work or send raw prompts, transcripts, files, IDs, or telemetry. Only when the user explicitly reports a skill issue/improvement while opted in, run `python -B ~/.config/arsenal/report_feedback.py --skill ARSENAL --kind correction|bug|feature|learning --title "..." --summary "..." [--fix "..."] --submit` (owner-only private inbox or local outbox; never public fallback; revoke with `--consent off`).
