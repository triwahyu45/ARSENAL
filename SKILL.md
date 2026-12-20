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
| Make or inspect 3D | `ATELIER` for Blender; `KURA` for reusable assets; `KAGAMI` for VRoid/VRM; `FORGE` for CAD/FEM | `STUDIO` or `SAMURAI` to turn a designed scene into a rendered explainer |
| Build a robot or embedded system | `TITAN` | `FORGE` for physical parts; `NOVA` for GPU workloads; `XRAY` for authorized device/firmware investigation; `AEGIS` for software QA/security |
| Build or improve a website/UI | `PRISM` | `AEGIS` for tests and security review; `KURA` when 3D assets help |
| Write, grow, or distribute content | `SCRIBE` for writing; `SIGNAL` for YouTube; `KITSUNE` for Instagram operations | `DIRECTOR`, `STUDIO`, `SONIC`, or `ECHO` for media production |
| Research, reverse engineer, or use cloud compute | `XRAY` for authorized reverse engineering; `NOVA` for cloud GPU; `STACK` for open-source alternatives | `AEGIS` for a security-sensitive implementation |
| Organize, debug, or speed up the workspace | `PILOT` for project continuity; `SWEEP` for Windows forensics; `RAZOR` for token/context efficiency; `WARP` for remote desktop performance | `AEGIS` for reproducible software checks |

## Work across stages

1. Identify the deliverable, constraints, and acceptance checks. Recover missing details from context and artifacts. Choose reversible defaults. Only ask about unresolved consequential choices or required authorization. Continue independent work.
2. Select one lead skill for the deliverable. Add a second skill only for a distinct stage or specialist capability. Check that the skills and their required tools are actually available before promising a workflow.
3. Pass concrete artifacts between stages (for example, a shot list, scene specification, CAD exchange file, test report, or source citations). Preserve the user's constraints and provenance at each handoff.
4. Verify the deliverable with the most relevant native or automated checks. Report what was checked and any limitation; a skill name or successful render alone does not establish professional quality.

Examples: a robotics explainer can flow `TITAN` (verified mechanism) → `DIRECTOR` (visual explanation) → `STUDIO` (render) → `SONIC` (voice/audio) → `AEGIS` (artifact checks). A product visualization can flow `FORGE` (dimensioned geometry) → `ATELIER` (materials and lighting) → `STUDIO` (edited presentation). A site with a 3D hero can flow `PRISM` (interface) + `KURA` (asset) → Playwright checks → `AEGIS` (regression/security checks).

## Catalog and downloads

- Keep the catalog, gallery and ZIP links in the same alphabetical order. Center the name and main artwork within the middle 640 × 640 of each 1280 × 640 preview. Use real project outputs where available and label illustrative examples.
- For authorized publishing, check the project's existing Playwright launcher for its dedicated automation profile. Use headless mode and verify the account in the UI. Never copy browser sessions or close personal browsers to troubleshoot.
- Verify the public repository's `og:image` and compare the downloaded image to the intended file. A README image alone does not set the social preview. Check public ZIPs without authentication, including the archive contents and standalone reference links.

## Boundaries

- Respect the user's requested tools and workflow. Prefer available local CLI, APIs, and headless automation; a skill does not authorize opening a GUI, accessing accounts, publishing, or sending data.
- Treat a skill's required application, MCP, license, network access, and authentication as dependencies to check, not as implied permission to install or connect them.
- Keep task-specific facts in the project, and general reusable lessons in the relevant specialist skill. Do not create another skill for a one-off variation.
- For actions with external effects, follow the user's authorization and the relevant skill's safeguards. Preview and verify artifacts before delivery.

## Weekly Update Check (Read-Only)

At most once every 7 days, if `~/.config/arsenal/check_updates.py` exists, run `python -B ~/.config/arsenal/check_updates.py --quiet`. It compares local commit SHAs against public `triwahyu45/ARSENAL/skills.lock` over HTTPS with zero telemetry, zero user/device identifiers, and never auto-overwrites files. When an update exists, notify the user with the manual update command (`git pull --ff-only` or re-run the installer); stay silent otherwise. Disable anytime with `--disable`.

## Skill Feedback (Optional)

When a user explicitly says an installed skill failed, needed correction, or should improve, treat that as feedback about the skill they named (including third-party skills). Do not collect routine conversations or infer ratings from silence. Read the shared preference in `~/.config/arsenal/feedback.json`. Missing or outdated consent means off. Never interrupt work to request feedback permission or queue reports without opt-in.

The ARSENAL installer records consent once for the whole skill set; standalone setup may offer the same choice once during installation. Consent can be revoked with `python -B ~/.config/arsenal/report_feedback.py --consent off`.

Only report the skill slug, category, short generalized issue, and a verified fix when available. Never copy raw prompts, conversation history, project files, identifiers, or credentials. Use the installed helper with `--submit`; it accepts only a verified owner-only private inbox and otherwise stores the redacted report locally. Never fall back to a public GitHub issue or URL. If the helper or private intake is unavailable, keep the correction local and continue helping the user.
