#!/usr/bin/env python3
"""Offline single-source contract validator for triwahyu45/ARSENAL.

Checks:
1. skills.lock vs docs/skills-data.json (exact 25 flagships + ARSENAL hub).
2. Local relative image/asset paths in README.md and docs/index.html exist.
3. Every static data-i18n key in docs/index.html exists in BOTH EN & ID maps.
4. Every Open Source URL in README.md matches docs/index.html (#opensource).
5. Node syntax check + bilingual finder ranking regression suite (if node exists).
"""
from __future__ import annotations

import json
import re
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
README = ROOT / "README.md"
LOCK = ROOT / "skills.lock"
INDEX = ROOT / "docs" / "index.html"
APP_JS = ROOT / "docs" / "app.js"
DATA = ROOT / "docs" / "skills-data.json"


def check_lock_vs_data(errors: list[str]) -> str:
    lock = json.loads(LOCK.read_text(encoding="utf-8"))
    lock_names = {k.upper() for k in lock.get("skills", {}).keys()}
    data = json.loads(DATA.read_text(encoding="utf-8"))
    skills = data if isinstance(data, list) else data.get("skills", [])
    data_names = {s["name"].upper() for s in skills}
    expected_hub = {"ARSENAL"}
    missing_in_data = sorted(lock_names - data_names - expected_hub)
    extra_in_data = sorted(data_names - lock_names)
    if missing_in_data:
        errors.append(f"lock skills missing from docs/skills-data.json: {missing_in_data}")
    if extra_in_data:
        errors.append(f"docs/skills-data.json skills missing from skills.lock: {extra_in_data}")
    return f"lock={len(lock_names)} ({len(lock_names)-1} flagships + ARSENAL hub), launcher={len(data_names)}"


def check_local_assets(errors: list[str]) -> str:
    readme_txt = README.read_text(encoding="utf-8")
    index_txt = INDEX.read_text(encoding="utf-8")
    checked = 0
    for src_name, txt, base in (("README.md", readme_txt, ROOT), ("docs/index.html", index_txt, ROOT / "docs")):
        for attr_pat in (r'src="([^"]+)"', r'href="([^"]+)"'):
            for m in re.finditer(attr_pat, txt):
                val = m.group(1).strip()
                if not val or val.startswith(("http://", "https://", "#", "mailto:", "data:", "javascript:")):
                    continue
                target = (base / val.split("#", 1)[0].split("?", 1)[0]).resolve()
                checked += 1
                if not target.exists():
                    errors.append(f"missing local asset in {src_name}: {val}")
    return f"local_assets_checked={checked}"


def check_i18n_keys(errors: list[str]) -> str:
    index_txt = INDEX.read_text(encoding="utf-8")
    app_txt = APP_JS.read_text(encoding="utf-8")
    html_keys = sorted(set(re.findall(r'data-i18n="([^"]+)"', index_txt)))
    m_en = re.search(r"const I18N = \{\s*en:\s*\{(.*?)\n  \},\s*\n  id:\s*\{", app_txt, re.S)
    m_id = re.search(r"\bid:\s*\{(.*?)\n  \},?\s*\n\};", app_txt, re.S)
    if not m_en or not m_id:
        errors.append("could not locate I18N en/id blocks in docs/app.js")
        return "i18n=parse_error"
    en_keys = set(re.findall(r"\b([a-zA-Z][a-zA-Z0-9_]*)\s*:", m_en.group(1)))
    id_keys = set(re.findall(r"\b([a-zA-Z][a-zA-Z0-9_]*)\s*:", m_id.group(1)))
    miss_en = [k for k in html_keys if k not in en_keys]
    miss_id = [k for k in html_keys if k not in id_keys]
    if miss_en:
        errors.append(f"missing EN i18n keys: {miss_en}")
    if miss_id:
        errors.append(f"missing ID i18n keys: {miss_id}")
    return f"i18n_keys={len(html_keys)}"


def check_oss_parity(errors: list[str]) -> str:
    readme_txt = README.read_text(encoding="utf-8")
    index_txt = INDEX.read_text(encoding="utf-8")
    m_rm = re.search(r"## Powered by Open Source\s+(.*?)(?:\n## |\Z)", readme_txt, re.S)
    m_ix = re.search(r'<section id="opensource".*?</section>', index_txt, re.S)
    if not m_rm or not m_ix:
        errors.append("missing Powered by Open Source section in README.md or docs/index.html")
        return "oss=missing"
    rm_urls = set(re.findall(r"https://[^\s\)\"\'>]+", m_rm.group(1)))
    ix_urls = set(re.findall(r'href="(https://[^"]+)"', m_ix.group(0)))
    only_rm = sorted(rm_urls - ix_urls)
    only_ix = sorted(ix_urls - rm_urls)
    if only_rm:
        errors.append(f"OSS URLs only in README.md: {only_rm}")
    if only_ix:
        errors.append(f"OSS URLs only in docs/index.html: {only_ix}")
    return f"oss_urls={len(rm_urls)}"


def check_finder_with_node(errors: list[str]) -> str:
    if not shutil.which("node"):
        return "node=skipped"
    syn = subprocess.run(["node", "--check", str(APP_JS)], capture_output=True, text=True)
    if syn.returncode != 0:
        errors.append(f"app.js syntax error: {syn.stderr.strip()}")
        return "node=syntax_fail"
    harness = r"""
const fs = require('fs');
const vm = require('vm');
const appSrc = fs.readFileSync(process.argv[1], 'utf8');
const raw = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const skills = Array.isArray(raw) ? raw : raw.skills;
const ctx = { state: { skills } };
vm.runInNewContext(appSrc.slice(appSrc.indexOf('const DIR_SUMMARY_ID ='), appSrc.indexOf('function detectLang()')), ctx);
const expectTop = {
  'anti-slop': ['PRISM'],
  'anti-virus': ['AEGIS', 'SWEEP'],
  'antivirus': ['AEGIS', 'SWEEP'],
  'photo': ['LENS', 'PRISM'],
  'free': ['STACK', 'ECHO'],
  'music': ['ECHO', 'SONIC'],
  'desain': ['PRISM', 'FOLIO'],
  'laptop lambat': ['SWEEP'],
  'pc slow': ['SWEEP'],
  'game': ['PRISM', 'KURA'],
  'edit suara': ['SONIC'],
  'sculta': ['FORGE'],
  'vidio': ['DIRECTOR', 'LENS', 'STUDIO'],
};
const fails = [];
for (const [q, allowed] of Object.entries(expectTop)) {
  const got = ctx.rankSkillsByQuery(q).map(s => s.name);
  if (!got.length || !allowed.includes(got[0])) fails.push(`${q}: got=${JSON.stringify(got.slice(0,3))}`);
}
if (ctx.rankSkillsByQuery('anti-slop').some(s => s.name === 'AEGIS' || s.name === 'SWEEP')) {
  fails.push('anti-slop leaked into AEGIS/SWEEP');
}
if (ctx.rankSkillsByQuery('anti-virus').some(s => s.name === 'PRISM' || s.name === 'SCRIBE')) {
  fails.push('anti-virus leaked into PRISM/SCRIBE');
}
if (ctx.rankSkillsByQuery('xyznotaskill').length !== 0) {
  fails.push('xyznotaskill should return empty');
}
if (fails.length) { console.error(fails.join('\n')); process.exit(1); }
console.log('finder_regression=PASS');
"""
    res = subprocess.run(["node", "-e", harness, str(APP_JS), str(DATA)], capture_output=True, text=True)
    if res.returncode != 0:
        errors.append(f"finder regression failed: {res.stderr.strip()}")
        return "finder=fail"
    return res.stdout.strip()


def check_install_profiles(errors: list[str]) -> str:
    prof_path = ROOT / "install-profiles.json"
    if not prof_path.is_file():
        errors.append("missing install-profiles.json")
        return "profiles=missing"
    lock_names = {k.upper() for k in json.loads(LOCK.read_text(encoding="utf-8")).get("skills", {}).keys()}
    data = json.loads(prof_path.read_text(encoding="utf-8"))
    profiles = data.get("profiles", {})
    for pname, pdef in profiles.items():
        bad = sorted({s.upper() for s in pdef.get("skills", [])} - lock_names)
        if bad:
            errors.append(f"install-profiles.json [{pname}] references unknown skill(s): {bad}")
    return f"profiles={len(profiles)}"


def check_multi_harness_manifests(errors: list[str]) -> str:
    required = [
        ".antigravity-plugin/plugin.json",
        ".claude-plugin/plugin.json",
        ".codex-plugin/plugin.json",
        ".cursor-plugin/plugin.json",
        "gemini-extension.json",
    ]
    for rel in required:
        p = ROOT / rel
        if not p.is_file():
            errors.append(f"missing plugin manifest: {rel}")
            continue
        data = json.loads(p.read_text(encoding="utf-8"))
        for key in ("name", "version", "description"):
            if not data.get(key):
                errors.append(f"manifest {rel} missing key: {key}")
    for rel in ("GEMINI.md", "agents/openai.yaml", "scripts/arsenal_doctor.py"):
        if not (ROOT / rel).is_file():
            errors.append(f"missing cross-agent file: {rel}")
    return f"manifests={len(required)}"


def main() -> int:
    errors: list[str] = []
    notes = [
        check_lock_vs_data(errors),
        check_local_assets(errors),
        check_i18n_keys(errors),
        check_oss_parity(errors),
        check_install_profiles(errors),
        check_multi_harness_manifests(errors),
        check_finder_with_node(errors),
    ]
    print("VERIFY_ARSENAL:", " | ".join(notes))
    if errors:
        for e in errors:
            print(f"ERROR: {e}", file=sys.stderr)
        return 1
    print("STATUS: PASS")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
