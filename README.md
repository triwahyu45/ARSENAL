# ARSENAL — Personal AI Agent Skills & MCP Hub

Central index, cross-skill pipeline recipes, and one-click installers for **Antigravity**, **Claude Code**, and **OpenAI Codex**.

All **20 Flagship Skills** follow a clean **1-Word UPPERCASE** convention, prioritize **100% free & local-first** tooling, and enforce a **Mandatory Self-Audit Gate** before delivery.

---

## Quick Install

### Windows (PowerShell)
```powershell
# Install all 20 flagship skills for Antigravity, Claude Code, or Codex:
irm https://raw.githubusercontent.com/triwahyu45/ARSENAL/main/install.ps1 | iex
# Or run with options after cloning:
.\install.ps1 -Target claude -Skills all
.\install.ps1 -Target codex -Skills DIRECTOR,SAMURAI,PRISM,KURA,SIGNAL
```

### Linux / macOS (Bash)
```bash
git clone https://github.com/triwahyu45/ARSENAL.git
cd ARSENAL
bash install.sh --target claude --skills all   # targets: antigravity | claude | codex
```

---

## 20 Flagship Skills Catalog

| Skill | Domain | Core Capabilities | Required Tools / MCP |
| :--- | :--- | :--- | :--- |
| **[`DIRECTOR`](https://github.com/triwahyu45/DIRECTOR)** | Video Direction | Treatment, 11-block shot blueprint, `timeline.json`, `scene_spec.json`, & critic fix cards | Sibling [`SAMURAI`](https://github.com/triwahyu45/SAMURAI) CLI |
| **[`SAMURAI`](https://github.com/triwahyu45/SAMURAI)** | Motion Engine | Deterministic Canvas2D + Three.js WebGL renderer, procedural SFX, SSIM & `-14 LUFS` QA | Python 3.10+, FFmpeg, Playwright |
| **[`STUDIO`](https://github.com/triwahyu45/STUDIO)** | Video Studio | Talking-head auto-editor, 24+ 2D/2.5D mograph, 19+ 3D styles, pure-web Mobile OS MV replication kit, Remotion shorts, `rea-video` (`VIDEO.md`) shot forensics | Python 3.10+, FFmpeg, Node 18+, Playwright, `rea-video` |
| **[`SONIC`](https://github.com/triwahyu45/SONIC)** | Audio & TTS | Multi-provider TTS (`edge-tts-mcp`, Gemini, Fish, GPT-SoVITS), Real SFX spotting, `earshot` / Openverse SFX, ducking, `-14 LUFS` | Python 3.10+, FFmpeg, `earshot` / `edge-tts-mcp` |
| **[`ECHO`](https://github.com/triwahyu45/ECHO)** | Royalty-Free Music | Zero-key non-copyright audio vault CLI: YouTube Audio Library (`yt-dlp`), Openverse (5.2M+), Internet Archive PD/CC0, Wikimedia + `CREDITS.txt` | Python 3.10+ (stdlib), optional `yt-dlp`/FFmpeg |
| **[`ATELIER`](https://github.com/triwahyu45/ATELIER)** | Blender 3D Studio | Headless Blender 4.5+ `bpy` PBR sets, CAD-to-Blender cutaways, 60fps NumPy trajectories | Blender 4.5+, Python/NumPy |
| **[`KURA`](https://github.com/triwahyu45/KURA)** | 3D Asset Vault | Zero-bloat pure-text Three.js ESM builders (~1–3 KB) + 10-tool MCP for 8 free repos (~148.5k assets) | Python 3.10+, `mcp` (`FastMCP`) |
| **[`SCRIBE`](https://github.com/triwahyu45/SCRIBE)** | Content & Growth | 30-day trend/CRO research, viral hooks, storytelling, Dumbify, Anti-AI v4, Voice DNA | Prompt/workflow only |
| **[`SIGNAL`](https://github.com/triwahyu45/SIGNAL)** | YouTube Growth | Bilingual EN/ID YouTube suite: 21 hook formulas, title+thumb lint, EDL, chapters, retention, outliers | Python 3.10+, optional `yt-dlp` |
| **[`KITSUNE`](https://github.com/triwahyu45/KITSUNE)** | Social Autopilot | Voice DNA + headless MuMu Player 12 Android Instagram ops, Story-to-DM & comment triage | MuMu Player 12, ADB, Python + `uiautomator2` |
| **[`PRISM`](https://github.com/triwahyu45/PRISM)** | Web & UI Craft | `reanimate` motion cloning, 52 SVG diagrams, Taste 9 rules, GSAP 3, Karpathy rules, DevTools QA | Node 18+, `chrome-devtools` MCP |
| **[`KAGAMI`](https://github.com/triwahyu45/KAGAMI)** | 3D & VRoid Rig | `.vroid` binary Protobuf/UV/BrushHair, NINGYO v2.0 automation, Three.js VRM 0.0/1.0 clamps | Python 3.10+, Three.js, [`NINGYO`](https://github.com/triwahyu45/NINGYO) |
| **[`FORGE`](https://github.com/triwahyu45/FORGE)** | 3D CAD & FEM | FreeCAD 1.1 parametric modeling, headless Python scripting, FEM analysis, STEP/STL exports | FreeCAD 1.1, `uvx`, `freecad-mcp` |
| **[`TITAN`](https://github.com/triwahyu45/TITAN)** | Robotics & CV | ROS2/NUC, YOLOv8/OpenCV FPS tuning, ESP32/STM32 PlatformIO, omni/swerve, FreeCAD->MuJoCo | PlatformIO, Python CV/MuJoCo, ROS2 |
| **[`XRAY`](https://github.com/triwahyu45/XRAY)** | Reverse Eng | Evidence-first APK (`jadx`/`apktool`), Frida unpinning, BLE L1 packets, `.bin` watchface RE | JADX, apktool, Frida, ADB, `rea` MCP |
| **[`NOVA`](https://github.com/triwahyu45/NOVA)** | Cloud GPU | Google Colab GPU/TPU offload (`colab-mcp`, `google-colab-cli` via WSL2/Linux, REST API) | `uvx`, `colab-mcp`, WSL2 (Win) |
| **[`PILOT`](https://github.com/triwahyu45/PILOT)** | Workspace Ops | Zero root clutter, cross-session handoff, Pre-Install SkillSpector gate, & `sync_skills.py` 20-skill audit | Python 3.10+, `gh` CLI (optional) |
| **[`RAZOR`](https://github.com/triwahyu45/RAZOR)** | Token Diet | 4-axis token saver: terse prose, on-demand plugin/MCP switcher (`razor_profile.py`), prompt-cache hygiene, & CLI log compressor | Python 3.10+ (stdlib) |
| **[`WARP`](https://github.com/triwahyu45/WARP)** | Low-Latency Stream | 60 FPS GPU Windows RDP over Tailscale & Moonlight + Sunshine/VibeShine host/Wi-Fi tuning | Windows 10/11, Tailscale, Sunshine |
| **[`STACK`](https://github.com/triwahyu45/STACK)** | OSS Alternatives | Free open-source SaaS replacements, 5 Agent MCP connectors, & No-MCP `CLI-Anything` / `CLI-Hub` harnesses | Varies per OSS stack |

---

## Companion MCP Servers

- **[`NINGYO`](https://github.com/triwahyu45/NINGYO)** — **VRoid Studio MCP Suite (v2.0, 38 Tools)**: BepInEx 6 IL2CPP plugin (`VroidStudioMcp.dll` + `NingyoExtensions.dll`) adding headless `export_vrm` v2, `texture_*`, `expressions_*`, `look_*`, `accessory_*`, `photobooth`, `undo`/`redo`, `body_metrics`, `CameraRebindPatch`, and Steam visible auto-launcher.
- **[`KURA`](https://github.com/triwahyu45/KURA)** — **Zero-Bloat 3D Asset Vault MCP (v2.0, 10 Tools)**: `KURA/mcp/server.py` (`FastMCP("kura")`) with `list_assets`, `list_sources`, `search_assets`, `search_online_assets`, `get_asset`, `save_asset`, `revise_asset`, `fetch_cc0_asset`, `delete_asset`, and `vault_stats` across 8 free/open-license 3D repositories.

---

## Cross-Skill Pipeline Recipes

1. **Viral Video Factory**: `SCRIBE` *(hooks & script)* / `SIGNAL` *(YouTube packaging, retention, outliers)* → `DIRECTOR` *(11-block timeline & `scene_spec.json`)* → `KURA` *(pick-first 3D assets)* → `SAMURAI`, `STUDIO`, or `ATELIER` *(render)* + `SONIC` *(`-14 LUFS` audio)* → `KITSUNE` *(IG Reels & DM funnel)*.
2. **3D Virtual Character Pipeline**: `KAGAMI` *(Protobuf/UV edits)* + `NINGYO` *(38-tool live VRoid MCP & headless `.vrm` export)* → `STUDIO` / `SAMURAI` / `ATELIER` *(Three.js WebGL or Blender PBR cinematography)*.
3. **Hardware & Robotics Loop**: `FORGE` *(FreeCAD parametric CAD)* → `NOVA` *(Colab GPU YOLOv8/MuJoCo RL training)* → `TITAN` *(ROS2/NUC CV, ESP32/STM32 firmware)* + `XRAY` *(APK/BLE/firmware reverse engineering)*.
4. **High-Craft Web Delivery**: `PRISM` *(Taste 9 rules, 52 SVG diagrams, GSAP 3, `reanimate`)* → Chrome DevTools / Playwright live desktop+mobile visual QA.
5. **Heavy Media Offload**: `STUDIO` / `ATELIER` / `STACK` → `NOVA` *(Whisper `large-v3`, Wan 2.1, ComfyUI+FLUX, VoiceStudio on free Colab T4/L4)*.
