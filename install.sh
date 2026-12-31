#!/usr/bin/env bash
set -euo pipefail

TARGET="antigravity"
SKILLS_ARG="all"
PROFILE=""
OWNER="triwahyu45"
FEEDBACK="ask"
NO_PROMPT=0

while [[ $# -gt 0 ]]; do
  case "$1" in
    --target)    TARGET="$2"; shift 2 ;;
    --skills)    SKILLS_ARG="$2"; shift 2 ;;
    --profile)   PROFILE="$2"; shift 2 ;;
    --owner)     OWNER="$2"; shift 2 ;;
    --feedback)  FEEDBACK="$2"; shift 2 ;;
    --no-prompt) NO_PROMPT=1; shift ;;
    *) echo "Unknown arg: $1" >&2; exit 1 ;;
  esac
done

case "$TARGET" in
  antigravity) DEST_ROOT="$HOME/.gemini/config/skills" ;;
  opencode)    DEST_ROOT="$HOME/.config/opencode/skills" ;;
  claude)      DEST_ROOT="$HOME/.claude/skills" ;;
  codex)       DEST_ROOT="$HOME/.codex/skills" ;;
  *) echo "Invalid --target: $TARGET (use antigravity|opencode|claude|codex)" >&2; exit 1 ;;
esac

ALL_SKILLS=(DIRECTOR SAMURAI STUDIO LENS LOOM SONIC ECHO ATELIER KURA SCRIBE SIGNAL KITSUNE PRISM FOLIO KAGAMI FORGE TITAN XRAY NOVA PILOT RAZOR WARP STACK AEGIS SWEEP ARSENAL)
if [[ -n "$PROFILE" ]]; then
  SCRIPT_DIR_TMP="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
  if [[ -f "$SCRIPT_DIR_TMP/install-profiles.json" ]]; then
    PROF_JSON="$(cat "$SCRIPT_DIR_TMP/install-profiles.json")"
  else
    PROF_JSON="$(curl -fsSL "https://raw.githubusercontent.com/$OWNER/ARSENAL/main/install-profiles.json")"
  fi
  IFS=' ' read -ra CHOSEN <<< "$(python3 -c 'import json,sys; d=json.loads(sys.argv[1])["profiles"]; p=sys.argv[2]; assert p in d, f"Unknown --profile {p}; available: {list(d)}"; print(" ".join(d[p]["skills"]))' "$PROF_JSON" "$PROFILE")"
elif [[ "$SKILLS_ARG" == "all" ]]; then
  CHOSEN=("${ALL_SKILLS[@]}")
else
  IFS=',' read -ra CHOSEN <<< "$SKILLS_ARG"
fi

mkdir -p "$DEST_ROOT"
echo "Installing ${#CHOSEN[@]} skills into $DEST_ROOT ($TARGET)..."

for sk in "${CHOSEN[@]}"; do
  dest="$DEST_ROOT/$sk"
  url="https://github.com/$OWNER/$sk.git"
  if [[ -d "$dest/.git" ]]; then
    echo "  [UPDATE] $sk"
    git -C "$dest" pull --ff-only
  elif [[ -e "$dest" ]]; then
    echo "  [SKIP]   $sk (existing path at $dest)"
  else
    echo "  [CLONE]  $sk"
    git clone --depth 1 "$url" "$dest"
  fi
done

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ARSENAL_CFG_DIR="$HOME/.config/arsenal"
mkdir -p "$ARSENAL_CFG_DIR"
REPORTER_DST="$ARSENAL_CFG_DIR/report_feedback.py"
if [[ -f "$SCRIPT_DIR/scripts/report_feedback.py" ]]; then
  cp -f "$SCRIPT_DIR/scripts/report_feedback.py" "$REPORTER_DST"
elif command -v curl >/dev/null 2>&1; then
  curl -fsSL "https://raw.githubusercontent.com/$OWNER/ARSENAL/main/scripts/report_feedback.py" -o "$REPORTER_DST" || true
fi

FEEDBACK_CFG="$ARSENAL_CFG_DIR/feedback.json"
if [[ ! -f "$FEEDBACK_CFG" || "$FEEDBACK" != "ask" ]] || ! grep -Eq '"privacy_version"[[:space:]]*:[[:space:]]*2' "$FEEDBACK_CFG"; then
  ENABLED="false"
  if [[ "$FEEDBACK" == "on" ]]; then
    ENABLED="true"
  elif [[ "$FEEDBACK" == "off" ]]; then
    ENABLED="false"
  elif [[ "$NO_PROMPT" -eq 0 && -t 0 ]]; then
    read -r -p "[Optional] Allow ARSENAL skill feedback? If yes, agents may prepare a short, redacted report only after you explicitly report a problem or correction. No raw prompts, transcripts, files, account IDs, or usage telemetry. This version sends only when TriWahyu45 is signed into the verified owner-only private inbox; otherwise reports stay on this device. A future community intake would use Cloudflare as a relay. Disable anytime. [y/N]: " ANS || true
    if [[ "${ANS,,}" =~ ^(y|yes)$ ]]; then
      ENABLED="true"
    fi
  fi

  UPDATED_AT="$(date -u +%Y-%m-%dT%H:%M:%SZ)"
  cat > "$FEEDBACK_CFG" <<EOF
{
  "enabled": $ENABLED,
  "privacy_version": 2,
  "destination": "owner-only-private-inbox",
  "updated_at": "$UPDATED_AT"
}
EOF
  echo "  [FEEDBACK] Opt-in feedback: enabled=$ENABLED (private-only; local queue until inbox is ready) -> $FEEDBACK_CFG"
fi

UPDATER_DST="$ARSENAL_CFG_DIR/check_updates.py"
if [[ -f "$SCRIPT_DIR/scripts/check_updates.py" ]]; then
  cp -f "$SCRIPT_DIR/scripts/check_updates.py" "$UPDATER_DST"
elif command -v curl >/dev/null 2>&1; then
  curl -fsSL "https://raw.githubusercontent.com/$OWNER/ARSENAL/main/scripts/check_updates.py" -o "$UPDATER_DST" || true
fi

DOCTOR_DST="$ARSENAL_CFG_DIR/arsenal_doctor.py"
if [[ -f "$SCRIPT_DIR/scripts/arsenal_doctor.py" ]]; then
  cp -f "$SCRIPT_DIR/scripts/arsenal_doctor.py" "$DOCTOR_DST"
elif command -v curl >/dev/null 2>&1; then
  curl -fsSL "https://raw.githubusercontent.com/$OWNER/ARSENAL/main/scripts/arsenal_doctor.py" -o "$DOCTOR_DST" || true
fi
if [[ -f "$DOCTOR_DST" ]] && command -v python3 >/dev/null 2>&1; then
  DOC_PROF="${PROFILE:-full}"
  echo ""
  echo "Checking companion tools & optional plugins (read-only)..."
  python3 -B "$DOCTOR_DST" --profile "$DOC_PROF" || true
fi

echo "Done. Companion VRoid MCP: https://github.com/$OWNER/NINGYO"
