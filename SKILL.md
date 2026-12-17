---
name: arsenal
description: Route everyday and professional work through the smallest useful combination of ARSENAL skills. Use when choosing skills, coordinating a cross-domain workflow, or deciding how to hand work between creative, engineering, software, and operations tasks.
license: MIT
---

# ARSENAL Skill Router

ARSENAL is a portfolio of focused skills, not a requirement to load or invoke every skill. Choose the fewest skills that materially improve the requested result. Do useful work directly when a specialist adds no value.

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

1. Identify the deliverable, constraints, and acceptance checks. Ask a concise question only if a missing decision would materially change the result; otherwise state a reasonable assumption and proceed.
2. Select one lead skill for the deliverable. Add a second skill only for a distinct stage or specialist capability. Check that the skills and their required tools are actually available before promising a workflow.
3. Pass concrete artifacts between stages (for example, a shot list, scene specification, CAD exchange file, test report, or source citations). Preserve the user's constraints and provenance at each handoff.
4. Verify the deliverable with the most relevant native or automated checks. Report what was checked and any limitation; a skill name or successful render alone does not establish professional quality.

Examples: a robotics explainer can flow `TITAN` (verified mechanism) → `DIRECTOR` (visual explanation) → `STUDIO` (render) → `SONIC` (voice/audio) → `AEGIS` (artifact checks). A product visualization can flow `FORGE` (dimensioned geometry) → `ATELIER` (materials and lighting) → `STUDIO` (edited presentation). A site with a 3D hero can flow `PRISM` (interface) + `KURA` (asset) → Playwright checks → `AEGIS` (regression/security checks).

## Boundaries

- Respect the user's requested tools and workflow. Prefer available local CLI, APIs, and headless automation; a skill does not authorize opening a GUI, accessing accounts, publishing, or sending data.
- Treat a skill's required application, MCP, license, network access, and authentication as dependencies to check, not as implied permission to install or connect them.
- Keep task-specific facts in the project, and general reusable lessons in the relevant specialist skill. Do not create another skill for a one-off variation.
- For actions with external effects, follow the user's authorization and the relevant skill's safeguards. Preview and verify artifacts before delivery.

## Skill Feedback (Optional)

When a user explicitly says an installed skill failed, needed correction, or should improve, treat that as feedback about the skill they named (including third-party skills). Do not collect routine conversations or infer ratings from silence. If the user has not chosen a preference, explain once that feedback is opt-in and ask whether concise, sanitized improvement reports may be kept. Respect a stored global choice across skills.

The ARSENAL installer records consent once for the whole skill set; a standalone skill asks once if no current preference exists. Consent can be revoked with `python -B ~/.config/arsenal/report_feedback.py --consent off`.

Only report the skill slug, category, short generalized issue, and a verified fix when available. Never copy raw prompts, conversation history, project files, identifiers, or credentials. Use the installed helper with `--submit`; it accepts only a verified owner-only private inbox and otherwise stores the redacted report locally. Never fall back to a public GitHub issue or URL. If the helper or private intake is unavailable, keep the correction local and continue helping the user.
