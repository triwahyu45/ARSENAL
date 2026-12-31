# Shift-Left Pre-Build QC Gate

Stop catching defects *after* expensive full renders, 3D exports, or multi-file refactors finish. **Validate while work is still code, specs, parameters, or single draft frames** — and separate the **Builder** from the **QC Reviewer** so no agent rubber-stamps its own mistake.

---

## 1. Universal Rule: Gate Before Expensive Execution

Every non-trivial creative, 3D/CAD, video, web, or coding task runs a **fast, cheap Pre-Build QC Gate** before launching any expensive step (full 1080p/60fps render, heavy mesh/STL export, large refactor, or multi-file deploy):

- **Builder** drafts the spec/code/parameters and runs fast static/numeric checks.
- **Independent QC** (different role/model whenever possible) inspects the spec or low-cost preview and returns **`PASS`** or **`STOP + exact defect list`**.
- **Hard Stop:** Fix failed gates in place; **never** advance to full render/export/build on an unresolved defect.

---

## 2. Domain Gates (Cheap → Expensive Ladder)

### A. Video Recreation & Animation (Keyframe-Checkpoint Gate)
> Do **not** inspect 900 individual frames via LLM calls (wastes tokens). Use a **4-step ladder**:
1. **Anchor Frame First (`frame 0` / Hero Frame):** Render **1 anchor frame** → run blind side-by-side comparison (`LEFT = reference`, `RIGHT = candidate`; literal pixel/layout/color/proportion description + real `SSIM` when comparing frames). If different, **stay and fix this frame** before touching anything else.
2. **Scene Keyframe Checkpoints (`start / peak / transition / end`):** Once the anchor passes, lock **1 small contact sheet of key transition/beat frames** per scene. If scene `N` drifts, **roll back to scene `N` only** — never throw away scenes that already passed.
3. **Fast Motion/Tempo Draft (Low-Res / Low-FPS):** After all keyframes pass, render a cheap draft clip to verify timing, easing, beat sync, and motion continuity.
4. **Full Final Render (1× Only):** Render full resolution/FPS + `ffprobe` / loudness QA **only after Steps 1–3 pass**.

### B. 3D, CAD & 3D Printing (Pre-Mesh / Pre-Print Parameter Gate)
Before generating heavy final meshes or exporting printable STL/STEP/3MF:
- **Parametric Sanity Checks (in code/spec):** minimum wall thickness (no paper-thin shells for target nozzle/process), print-bed bounding box fit, fastener/hole clearance & tolerance, overhang/support-free angles, and expected mating alignment.
- **Geometry Checks (fast preview):** manifold/watertight check, zero self-intersections/inverted normals, and quick multi-angle wireframe/shaded preview (`--precheck` / cross-section for internals).
- **If any printability rule fails:** adjust parameters in code first and re-run `--precheck` — do **not** export/slice broken geometry.

### C. Web / UI / Interactive Motion
- Validate HTML/CSS structure, responsive breakpoints, contrast, and asset paths (`ui_audit.py` / spec) **before** adding heavy shaders, physics, or GSAP polish.
- Inspect a quick desktop + mobile draft screenshot before final tuning.

### D. Code, Firmware & APIs
- State contracts (`requires` / `ensures`), edge cases, and run fast targeted unit checks **before** launching long builds, full test suites, or hardware flashes.
- Never force green checks by weakening assertions or skipping errors (`AEGIS` §4).

---

## 3. Lean Model Assignment for Independent QC

- **Draft visual / frame / screenshot QC (anti-sycophancy):** an independent vision-capable model/subagent *(different from the builder whenever possible; e.g. via native vision subagent or official CLI)*. Always ask for **blind literal LEFT-vs-RIGHT descriptions**, never leading YES/NO checklists.
- **Code / spec / geometry / printability QC:** an independent official coding CLI (`codex`, `gemini`, or separate reviewer subagent) for fast deterministic contract & parameter checking.
- **Tiny static checks (syntax, bounds, JSON schema, `ffprobe`, `SSIM`):** run **local Python/CLI scripts** (**0 LLM tokens!**) before calling any vision/LLM critic.
