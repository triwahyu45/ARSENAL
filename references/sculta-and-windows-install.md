# Sculta (ex-Forma), RTK v1.4.0 & Windows Install Notes

Verified operational notes distilled from `triwahyu45/ARSENAL-INBOX` (`#5`, `#6`) and live repo verification (`2026-12-28`).

## 1. Sculta (`wrong-nebula/sculta`, GPL-3.0, `v0.5.1`)
- Renamed from `wrong-nebula/forma` → `wrong-nebula/sculta` (1.2 MB pure-Rust headless B-rep 3D engine, CLI + 4-tool MCP; zero GPU required, GLB/STEP/SVG export).
- **4 Sculta-Pipe Gotchas (avoid syntax/orientation retries):**
  1. **Per-eval macro scope:** `def` macros are strictly **single-line expressions** (no `return` or multiline blocks); both `def` macros and `_`-prefixed helpers are **local to one eval**, not persisted in scene state.
  2. **Wheel/rim mirroring:** `rot(90,0,0)` maps `+Z` rim spokes to `-Y`, reversing left/right spokes unless mirrored with `rot(0,0,180)` with brake rotors/calipers placed inboard.
  3. **Vehicle view mapping (`Z-up, +X-forward`):** export view `'left'` renders the **rear (`-X`)**, while `'back'` renders a **side profile** — inspect rear + both side views early alongside quad/iso renders.
  4. **Thin-angle `fillet2d`:** sharp swan-neck wing pylons can trigger self-intersection rollbacks; replace with clean non-overlapping polygons (verify `WT=ok`).

## 2. RTK v1.4.0 (`rtk-ai/rtk`) Native Antigravity Setup
- Install CLI (`rtk-oss-x86_64-pc-windows-msvc.zip` for Apache-2.0 OSS edition), then run `rtk init -g --agent antigravity` (installs `PreToolUse` hook rewriting `run_command` via `rtk hook antigravity`).
- Restart Antigravity once to load the plugin + refreshed `PATH`; verify with `git status` and `rtk gain`.

## 3. Two Windows Install Rules (Safe Binary Verification)
1. **Multi-line `.sha256` files:** files such as `sculta-windows-x86_64.sha256` list multiple assets on separate lines — always match the **exact target filename line** before comparing hashes (never read line 1 blindly).
2. **Elevated `winget` user-scope block:** from an admin shell, `winget install` may reject portable user-scope packages. Fall back to the verified official **GitHub Release `.zip`**, extract to `%LOCALAPPDATA%\Programs\<tool>\`, and append that folder idempotently to User `PATH` — or `pip install -U <pkg>` for Python CLI tools such as `yt-dlp`.

## 4. `yt-dlp` Transcript-First & Temp-Media Cleanup Rule
- When fetching videos **only** for transcription or text analysis, prefer subtitles first (`yt-dlp --write-subs --write-auto-subs --skip-download`) or audio-only inside a task scratch folder.
- Delete temporary downloaded `.mp4`/`.wav` media immediately after saving and verifying the transcript so scratch directories never eat disk space.
