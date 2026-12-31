#!/usr/bin/env python3
"""Read-only environment & companion-tool recommender for ARSENAL profiles.

Never auto-installs anything, never edits config, and never leaks secrets or paths.
Examples:
  python -B scripts/arsenal_doctor.py --profile creator
  python -B scripts/arsenal_doctor.py --profile full --json
"""
from __future__ import annotations

import argparse
import importlib.util
import json
import shutil
import sys
from pathlib import Path
from typing import Any

# Each entry: (id, tier, kind, skills, check, purpose, install_hint)
# tier: "core" | "optional"
# kind: "cli" | "py_mod" | "app_hint"
CHECKS: list[dict[str, Any]] = [
    {"id": "git", "tier": "core", "kind": "cli", "bins": ["git"], "profiles": ["minimal", "creator", "gamedev", "robotics", "devsec", "full"], "for": "ALL", "what": "Clone/pull repositories & Auto-Git project versioning", "install": "winget install Git.Git  (or apt/brew install git)"},
    {"id": "node", "tier": "core", "kind": "cli", "bins": ["node"], "profiles": ["creator", "gamedev", "devsec", "full"], "for": "PRISM, STUDIO, AEGIS", "what": "Web motion, Playwright QA, Remotion & JS checks", "install": "winget install OpenJS.NodeJS.LTS  (or brew/nvm)"},
    {"id": "ffmpeg", "tier": "core", "kind": "cli", "bins": ["ffmpeg"], "profiles": ["creator", "gamedev", "full"], "for": "STUDIO, SONIC, LOOM, ECHO", "what": "Video/audio encoding, -14 LUFS loudness & frame sheets", "install": "winget install Gyan.FFmpeg  (or apt/brew install ffmpeg)"},
    {"id": "yt-dlp", "tier": "core", "kind": "cli", "bins": ["yt-dlp"], "profiles": ["creator", "full"], "for": "DIRECTOR, STUDIO, SIGNAL, ECHO", "what": "Headless video/reel metadata, captions & audio fetch (binary tool, not a text skill)", "install": "pip install -U yt-dlp  (reliable even in Admin PowerShell)"},
    {"id": "playwright", "tier": "core", "kind": "playwright", "mod": "playwright", "profiles": ["creator", "gamedev", "devsec", "full"], "for": "PRISM, STUDIO, AEGIS, ARSENAL", "what": "Headless Chromium rendering, preset PNG previews & visual QA", "install": "pip install playwright && python -m playwright install chromium"},
    {"id": "gh", "tier": "optional", "kind": "cli", "bins": ["gh"], "profiles": ["minimal", "devsec", "full"], "for": "PILOT, ARSENAL", "what": "GitHub API inspection, release checks & maintainer inbox triage", "install": "winget install GitHub.cli  (or brew/apt install gh)"},
    {"id": "rtk", "tier": "optional", "kind": "cli", "bins": ["rtk"], "profiles": ["minimal", "devsec", "full"], "for": "RAZOR", "what": "Rust CLI proxy compressing noisy git/test logs (saves ~38-80% tokens)", "install": "Download official GitHub Release zip (rtk-ai/rtk), verify SHA-256, run: rtk init -g --agent antigravity"},
    {"id": "skillspector", "tier": "optional", "kind": "cli", "bins": ["skillspector"], "profiles": ["minimal", "devsec", "full"], "for": "PILOT, AEGIS", "what": "Static security gate for third-party & handmade skills before install/push", "install": "pip install skillspector  (NVIDIA/SkillSpector)"},
    {"id": "gitleaks", "tier": "optional", "kind": "cli", "bins": ["gitleaks"], "profiles": ["devsec", "full"], "for": "AEGIS, PILOT", "what": "Pre-push secret & API-key leak scanner", "install": "winget install Gitleaks.Gitleaks  (or brew install gitleaks)"},
    {"id": "k6", "tier": "optional", "kind": "cli", "bins": ["k6"], "profiles": ["devsec", "full"], "for": "AEGIS", "what": "API load/stress/spike testing (k6_api_load_test.js)", "install": "winget install GrafanaLabs.k6  (or brew install k6)"},
    {"id": "typst", "tier": "optional", "kind": "cli", "bins": ["typst"], "profiles": ["devsec", "full"], "for": "FOLIO", "what": "Fast programmable A4 PDF/certificate/handout typesetting", "install": "winget install Typst.Typst  (or brew install typst)"},
    {"id": "fluidsynth", "tier": "optional", "kind": "cli", "bins": ["fluidsynth"], "profiles": ["creator", "gamedev", "full"], "for": "SONIC, ECHO", "what": "Offline SF2/SF3 orchestral & world MIDI synthesis", "install": "Install FluidSynth official release (or apt/brew install fluidsynth)"},
    {"id": "platformio", "tier": "optional", "kind": "cli", "bins": ["pio", "platformio"], "profiles": ["robotics", "full"], "for": "TITAN", "what": "ESP32/STM32 firmware builds & embedded CI", "install": "pip install -U platformio"},
    {"id": "blender", "tier": "optional", "kind": "cli", "bins": ["blender"], "profiles": ["gamedev", "robotics", "creator", "full"], "for": "ATELIER", "what": "Headless 3D PBR rendering & cutaway animations (+ optional Blender MCP plugin)", "install": "Install Blender 4.5+/5.x (blender.org) and enable Blender MCP plugin if desired"},
    {"id": "freecad", "tier": "optional", "kind": "cli", "bins": ["freecad", "FreeCADCmd"], "profiles": ["robotics", "full"], "for": "FORGE", "what": "Open-source parametric CAD/STEP/FEM (+ optional CAD & Simulation plugin)", "install": "Install FreeCAD 1.1+ (freecad.org) or Autodesk Inventor + CAD plugin"},
    {"id": "sculta", "tier": "optional", "kind": "cli", "bins": ["sculta"], "profiles": ["robotics", "gamedev", "full"], "for": "FORGE, ARSENAL", "what": "Zero-GPU pure-Rust headless B-rep 3D engine (ex-Forma, GPL-3.0)", "install": "Download official GitHub Release (wrong-nebula/sculta), verify matching line in .sha256"},
    {"id": "desktop_plugins", "tier": "optional", "kind": "app_hint", "profiles": ["gamedev", "robotics", "full"], "for": "FORGE, TITAN, KAGAMI", "what": "Optional plugins/MCPs only when needed: Autodesk Inventor COM/CAD plugin, MuJoCo Robotics plugin, NINGYO VRoid MCP, agy-fast, codegraph", "install": "Enable only the plugin matching your work in Plugins Manager (keep lean otherwise)"},
]


def check_item(item: dict[str, Any]) -> bool:
    kind = item["kind"]
    if kind == "cli":
        return any(shutil.which(b) is not None for b in item["bins"])
    if kind == "py_mod":
        return importlib.util.find_spec(item["mod"]) is not None
    if kind == "playwright":
        if importlib.util.find_spec("playwright") is None:
            return False
        import os

        candidates = []
        custom = os.environ.get("PLAYWRIGHT_BROWSERS_PATH")
        if custom and custom != "0":
            candidates.append(Path(custom))
        local_app = os.environ.get("LOCALAPPDATA")
        if local_app:
            candidates.append(Path(local_app) / "ms-playwright")
        home = Path.home()
        candidates.extend([home / ".cache" / "ms-playwright", home / "Library" / "Caches" / "ms-playwright"])
        for root in candidates:
            if not root.is_dir():
                continue
            for exe in ("chrome.exe", "chrome-headless-shell.exe", "chrome", "chrome-headless-shell"):
                if any(root.glob(f"chromium*/**/{exe}")):
                    return True
        return False
    return False


def run_doctor(profile: str) -> dict[str, Any]:
    results = []
    for item in CHECKS:
        if profile != "full" and profile not in item["profiles"]:
            continue
        if item["kind"] == "app_hint":
            status = "hint"
        else:
            status = "ok" if check_item(item) else "missing"
        results.append({
            "id": item["id"],
            "tier": item["tier"],
            "status": status,
            "for": item["for"],
            "what": item["what"],
            "install": item["install"],
        })
    core_missing = [r["id"] for r in results if r["tier"] == "core" and r["status"] == "missing"]
    opt_missing = [r["id"] for r in results if r["tier"] == "optional" and r["status"] == "missing"]
    return {
        "profile": profile,
        "ready": len([r for r in results if r["status"] == "ok"]),
        "core_missing": core_missing,
        "optional_missing": opt_missing,
        "items": results,
    }


def print_human(report: dict[str, Any]) -> None:
    print(f"ARSENAL Doctor (profile: {report['profile']}, read-only — nothing installed)")
    print("-" * 74)
    for r in report["items"]:
        if r["status"] == "ok":
            tag = "[OK]      "
        elif r["status"] == "hint":
            tag = "[PLUGIN]  "
        elif r["tier"] == "core":
            tag = "[MISSING] "
        else:
            tag = "[OPT]     "
        print(f"{tag} {r['id']:<15} ({r['for']}) — {r['what']}")
        if r["status"] in ("missing", "hint"):
            print(f"           Install: {r['install']}")
    print("-" * 74)
    print(f"Ready: {report['ready']} | Core missing: {len(report['core_missing'])} | Optional missing: {len(report['optional_missing'])}")
    if report["core_missing"]:
        print(f"Recommended next: install {', '.join(report['core_missing'])}")


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description="Check ARSENAL companion CLI tools and optional plugins (read-only).")
    ap.add_argument("--profile", default="full", choices=["minimal", "creator", "gamedev", "robotics", "devsec", "full"])
    ap.add_argument("--json", action="store_true")
    args = ap.parse_args(argv)
    report = run_doctor(args.profile)
    if args.json:
        print(json.dumps(report, indent=2))
    else:
        print_human(report)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
