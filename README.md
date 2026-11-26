# ARSENAL — Personal AI Agent Skills & MCP Hub

Central index, cross-skill pipeline recipes, and one-click installers for **Antigravity**, **Claude Code**, and **OpenAI Codex**.

All **14 Flagship Skills** follow a clean **1-Word UPPERCASE** convention, prioritize **100% free & local-first** tooling, and enforce a **Mandatory Self-Audit Gate** before delivery.

---

## Quick Install

### Windows (PowerShell)
```powershell
# Install all 13 flagship skills for Antigravity, Claude Code, or Codex:
irm https://raw.githubusercontent.com/triwahyu45/ARSENAL/main/install.ps1 | iex
# Or run with options after cloning:
.\install.ps1 -Target claude -Skills all
.\install.ps1 -Target codex -Skills DIRECTOR,SAMURAI,PRISM
```

### Linux / macOS (Bash)
```bash
git clone https://github.com/triwahyu45/ARSENAL.git
cd ARSENAL
bash install.sh --target claude --skills all   # targets: antigravity | claude | codex
```

---

## 14 Flagship Skills Catalog

| Skill | Domain | Core Capabilities | Required Tools / MCP |
| :--- | :--- | :--- | :--- |
| **[`DIRECTOR`](https://github.com/triwahyu45/DIRECTOR)** | Video Direction | Treatment, 11-block shot blueprint, `timeline.json`, `scene_spec.json`, & critic fix cards | Sibling [`SAMURAI`](https://github.com/triwahyu45/SAMURAI) CLI |
| **[`SAMURAI`](https://github.com/triwahyu45/SAMURAI)** | Motion Engine | Deterministic Canvas2D + Three.js WebGL renderer, procedural SFX, SSIM & `-14 LUFS` QA | Python 3.10+, FFmpeg, Playwright |
| **[`STUDIO`](https://github.com/triwahyu45/STUDIO)** | Video Studio | Talking-head auto-editor, 24+ 2D/2.5D mograph, 19+ 3D styles, Remotion shorts, TTS & ducking | Python 3.10+, FFmpeg, Node 18+, `edge-tts-mcp` |
| **[`SCRIBE`](https://github.com/triwahyu45/SCRIBE)** | Content & Growth | 30-day trend/CRO research, viral hooks, storytelling, Dumbify, Anti-AI v4, YT/IG growth | Prompt/workflow only |
| **[`KITSUNE`](https://github.com/triwahyu45/KITSUNE)** | Social Autopilot | Voice DNA + headless MuMu Player 12 Android Instagram ops, Story-to-DM & comment triage | MuMu Player 12, ADB, Python + `uiautomator2` |
| **[`PRISM`](https://github.com/triwahyu45/PRISM)** | Web & UI Craft | `reanimate` motion cloning, 52 SVG diagrams, Taste 9 rules, GSAP 3, Karpathy rules, DevTools QA | Node 18+, `chrome-devtools` MCP |
| **[`KAGAMI`](https://github.com/triwahyu45/KAGAMI)** | 3D & VRoid Rig | `.vroid` binary Protobuf/UV/BrushHair, NINGYO v2.0 automation, Three.js VRM 0.0/1.0 clamps | Python 3.10+, Three.js, [`NINGYO`](https://github.com/triwahyu45/NINGYO) |
| **[`FORGE`](https://github.com/triwahyu45/FORGE)** | 3D CAD & FEM | FreeCAD 1.1 parametric modeling, headless Python scripting, FEM analysis, STEP/STL exports | FreeCAD 1.1, `uvx`, `freecad-mcp` |
| **[`TITAN`](https://github.com/triwahyu45/TITAN)** | Robotics & CV | ROS2/NUC, YOLOv8/OpenCV FPS tuning, ESP32/STM32 PlatformIO, omni/swerve, FreeCAD->MuJoCo | PlatformIO, Python CV/MuJoCo, ROS2 |
| **[`XRAY`](https://github.com/triwahyu45/XRAY)** | Reverse Eng | Evidence-first APK (`jadx`/`apktool`), Frida unpinning, BLE L1 packets, `.bin` watchface RE | JADX, apktool, Frida, ADB, `rea` MCP |
| **[`NOVA`](https://github.com/triwahyu45/NOVA)** | Cloud GPU | Google Colab GPU/TPU offload (`colab-mcp`, `google-colab-cli` via WSL2/Linux, REST API) | `uvx`, `colab-mcp`, WSL2 (Win) |
| **[`PILOT`](https://github.com/triwahyu45/PILOT)** | Workspace Ops | Zero root clutter, cross-session handoff continuity, & `sync_skills.py` one-click skill audit | Python 3.10+, `gh` CLI (optional) |
| **[`WARP`](https://github.com/triwahyu45/WARP)** | Low-Latency Stream | 60 FPS GPU Windows RDP over Tailscale & Moonlight + Sunshine/VibeShine host/Wi-Fi tuning | Windows 10/11, Tailscale, Sunshine |
| **[`STACK`](https://github.com/triwahyu45/STACK)** | OSS Alternatives | Curated free open-source GitHub replacements for paid SaaS (Cap, VoiceStudio, Cal.diy, etc.) | Varies per OSS stack |

---

## Companion MCP Server

- **[`NINGYO`](https://github.com/triwahyu45/NINGYO)** — **VRoid Studio MCP Suite (v2.0, 38 Tools)**: BepInEx 6 IL2CPP plugin (`VroidStudioMcp.dll` + `NingyoExtensions.dll`) adding headless `export_vrm` v2, `texture_*`, `expressions_*`, `look_*`, `accessory_*`, `photobooth`, `undo`/`redo`, `body_metrics`, `CameraRebindPatch`, and Steam visible auto-launcher.

---

## Cross-Skill Pipeline Recipes

1. **Viral Video Factory**: `SCRIBE` *(hooks & script)* → `DIRECTOR` *(11-block timeline & `scene_spec.json`)* → `SAMURAI` or `STUDIO` *(render + `-14 LUFS` QA)* → `KITSUNE` *(IG Reels & DM funnel)*.
2. **3D Virtual Character Pipeline**: `KAGAMI` *(Protobuf/UV edits)* + `NINGYO` *(38-tool live VRoid MCP & headless `.vrm` export)* → `STUDIO` / `SAMURAI` *(Three.js WebGL cinematography)*.
3. **Hardware & Robotics Loop**: `FORGE` *(FreeCAD parametric CAD)* → `NOVA` *(Colab GPU YOLOv8/MuJoCo RL training)* → `TITAN` *(ROS2/NUC CV, ESP32/STM32 firmware)* + `XRAY` *(APK/BLE/firmware reverse engineering)*.
4. **High-Craft Web Delivery**: `PRISM` *(Taste 9 rules, 52 SVG diagrams, GSAP 3, `reanimate`)* → Chrome DevTools / Playwright live desktop+mobile visual QA.
5. **Heavy Media Offload**: `STUDIO` / `STACK` → `NOVA` *(Whisper `large-v3`, Wan 2.1, ComfyUI+FLUX, VoiceStudio on free Colab T4/L4)*.
