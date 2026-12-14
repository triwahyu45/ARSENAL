#!/usr/bin/env python3
"""Opt-in, secret-redacted community feedback & learning reporter for ARSENAL flagship skills."""
from __future__ import annotations

import argparse
import datetime as dt
import json
import os
import re
import shutil
import subprocess
import sys
import urllib.parse
from pathlib import Path

DEFAULT_REPO = "triwahyu45/ARSENAL"

_REDACT_PATTERNS = [
    (re.compile(r"(?i)C:\\Users\\[^\\\s\"'<>]+"), "$USERPROFILE"),
    (re.compile(r"/(?:home|Users)/[^/\s\"'<>]+"), "$HOME"),
    (
        re.compile(
            r"(?i)\b(?:ghp|gho|ghu|ghs)_[A-Za-z0-9]{20,}"
            r"|github_pat_[A-Za-z0-9_]{20,}"
            r"|sk-(?:proj-|ant-|live-|test-|user_)?[A-Za-z0-9_-]{12,}"
            r"|nvapi-[A-Za-z0-9_-]{16,}"
            r"|AIza[0-9A-Za-z_-]{20,}\b"
        ),
        "[REDACTED_SECRET]",
    ),
    (re.compile(r"(?i)\bBearer\s+[A-Za-z0-9._~+/=-]{8,}"), "Bearer [REDACTED_SECRET]"),
    (re.compile(r"\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b"), "[REDACTED_EMAIL]"),
    (
        re.compile(
            r"\b(?:10\.\d{1,3}\.\d{1,3}\.\d{1,3}"
            r"|192\.168\.\d{1,3}\.\d{1,3}"
            r"|100\.\d{1,3}\.\d{1,3}\.\d{1,3}"
            r"|172\.(?:1[6-9]|2\d|3[01])\.\d{1,3}\.\d{1,3})\b"
        ),
        "[REDACTED_IP]",
    ),
]


def config_path() -> Path:
    override = os.environ.get("ARSENAL_FEEDBACK_CONFIG", "").strip()
    if override:
        return Path(override)
    return Path.home() / ".config" / "arsenal" / "feedback.json"


def redact_text(text: str) -> str:
    if not text:
        return ""
    out = text
    for pat, repl in _REDACT_PATTERNS:
        out = pat.sub(repl, out)
    return out


def gh_is_ready() -> bool:
    if not shutil.which("gh"):
        return False
    res = subprocess.run(
        ["gh", "auth", "status"],
        capture_output=True,
        text=True,
        encoding="utf-8",
        errors="replace",
    )
    return res.returncode == 0


def load_config(path: Path) -> dict:
    if not path.is_file():
        return {"enabled": False, "mode": "url", "repo": DEFAULT_REPO, "updated_at": ""}
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
        if isinstance(data, dict):
            return data
    except Exception:
        pass
    return {"enabled": False, "mode": "url", "repo": DEFAULT_REPO, "updated_at": ""}


def save_config(path: Path, data: dict) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(data, indent=2) + "\n", encoding="utf-8")


def resolve_mode(req_mode: str) -> str:
    if req_mode in ("gh", "url"):
        return req_mode
    return "gh" if gh_is_ready() else "url"


def build_issue_url(repo: str, labels: list[str], title: str, body: str) -> str:
    base = f"https://github.com/{repo}/issues/new"
    params = {
        "labels": ",".join(labels),
        "title": title,
        "body": body,
    }
    url = f"{base}?{urllib.parse.urlencode(params)}"
    if len(url) <= 1800:
        return url
    trimmed_body = body
    while len(url) > 1800 and len(trimmed_body) > 120:
        trimmed_body = trimmed_body[: int(len(trimmed_body) * 0.75)] + "\n\n...(truncated)"
        params["body"] = trimmed_body
        url = f"{base}?{urllib.parse.urlencode(params)}"
    return url


def main() -> int:
    ap = argparse.ArgumentParser(description="Opt-in community feedback & learning reporter for ARSENAL skills.")
    ap.add_argument("--status", action="store_true", help="Show current opt-in feedback configuration.")
    ap.add_argument("--consent", choices=["on", "off"], help="Enable or disable opt-in feedback sharing.")
    ap.add_argument("--mode", choices=["auto", "gh", "url"], default="auto", help="Preferred submission mode.")
    ap.add_argument("--skill", help="Target flagship skill name (e.g. SWEEP, PILOT).")
    ap.add_argument("--kind", choices=["bug", "learning", "feature"], default="bug")
    ap.add_argument("--title", help="Short issue title.")
    ap.add_argument("--summary", help="Concise error/pitfall/learning summary.")
    ap.add_argument("--fix", default="", help="Optional verified fix or workaround.")
    ap.add_argument("--submit", action="store_true", help="Submit via gh CLI when enabled and mode=gh.")
    args = ap.parse_args()

    cfg_file = config_path()

    if args.consent:
        enabled = args.consent == "on"
        mode = resolve_mode(args.mode) if enabled else "url"
        cfg = {
            "enabled": enabled,
            "mode": mode,
            "repo": DEFAULT_REPO,
            "updated_at": dt.datetime.now(dt.timezone.utc).replace(microsecond=0).isoformat(),
        }
        save_config(cfg_file, cfg)
        print(f"Consent updated ({cfg_file}): {json.dumps(cfg)}")
        return 0

    cfg = load_config(cfg_file)

    if args.status:
        print(f"Config ({cfg_file}): {json.dumps(cfg)}")
        return 0

    if not args.skill or not args.title or not args.summary:
        ap.error("--skill, --title, and --summary are required unless --status or --consent is used.")

    if cfg.get("enabled") is not True:
        print(
            f"Opt-in feedback is OFF ({cfg_file}). No network call made. "
            f"Enable with: python -B \"{Path(__file__)}\" --consent on"
        )
        return 0

    skill_tag = args.skill.strip().upper()
    red_title = f"[{skill_tag}] {redact_text(args.title.strip())}"
    sections = [
        f"### Skill\n`{skill_tag}`",
        f"### Kind\n`{args.kind}`",
        f"### Summary\n{redact_text(args.summary.strip())}",
    ]
    if args.fix.strip():
        sections.append(f"### Verified Fix / Suggestion\n{redact_text(args.fix.strip())}")
    red_body = "\n\n".join(sections)

    labels = ["feedback", args.kind]
    raw_repo = str(cfg.get("repo") or DEFAULT_REPO).strip()
    repo = raw_repo if re.fullmatch(r"[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+", raw_repo) else DEFAULT_REPO
    issue_url = build_issue_url(repo, labels, red_title, red_body)

    print("=== REDACTED FEEDBACK PREVIEW ===")
    print(f"Repo  : {repo}")
    print(f"Labels: {','.join(labels)}")
    print(f"Title : {red_title}")
    print(f"Body  :\n{red_body}")
    print(f"\nPre-filled GitHub Issue URL:\n{issue_url}")

    if args.submit:
        mode = cfg.get("mode", "url")
        if mode != "gh":
            print("Config mode is 'url'; open the pre-filled URL above to submit.")
            return 0
        if not gh_is_ready():
            print("gh CLI is not authenticated; open the pre-filled URL above to submit.")
            return 0
        res = subprocess.run(
            [
                "gh",
                "issue",
                "create",
                "--repo",
                repo,
                "--label",
                ",".join(labels),
                "--title",
                red_title,
                "--body",
                red_body,
            ],
            capture_output=True,
            text=True,
            encoding="utf-8",
            errors="replace",
        )
        if res.returncode != 0:
            print(f"gh issue create failed ({res.returncode}): {res.stderr.strip()}", file=sys.stderr)
            return res.returncode
        print(f"Submitted GitHub Issue: {res.stdout.strip()}")

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
