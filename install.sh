#!/usr/bin/env bash
set -euo pipefail

TARGET="antigravity"
SKILLS_ARG="all"
OWNER="triwahyu45"
FEEDBACK="ask"
NO_PROMPT=0

while [[ $# -gt 0 ]]; do
  case "$1" in
    --target)    TARGET="$2"; shift 2 ;;
    --skills)    SKILLS_ARG="$2"; shift 2 ;;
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

ALL_SKILLS=(DIRECTOR SAMURAI STUDIO LENS SONIC ECHO ATELIER KURA SCRIBE SIGNAL KITSUNE PRISM KAGAMI FORGE TITAN XRAY NOVA PILOT RAZOR WARP STACK AEGIS SWEEP ARSENAL)
if [[ "$SKILLS_ARG" == "all" ]]; then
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
if [[ ! -f "$FEEDBACK_CFG" || "$FEEDBACK" != "ask" ]]; then
  ENABLED="false"
  if [[ "$FEEDBACK" == "on" ]]; then
    ENABLED="true"
  elif [[ "$FEEDBACK" == "off" ]]; then
    ENABLED="false"
  elif [[ "$NO_PROMPT" -eq 0 && -t 0 ]]; then
    read -r -p "[Optional] Enable opt-in feedback & learning sharing to $OWNER/ARSENAL? (Secrets/paths auto-redacted; uses gh CLI or browser link. Disable anytime) [y/N]: " ANS || true
    if [[ "${ANS,,}" =~ ^(y|yes)$ ]]; then
      ENABLED="true"
    fi
  fi

  MODE="url"
  if [[ "$ENABLED" == "true" ]] && command -v gh >/dev/null 2>&1 && gh auth status >/dev/null 2>&1; then
    MODE="gh"
  fi
  UPDATED_AT="$(date -u +%Y-%m-%dT%H:%M:%SZ)"
  cat > "$FEEDBACK_CFG" <<EOF
{
  "enabled": $ENABLED,
  "mode": "$MODE",
  "repo": "$OWNER/ARSENAL",
  "updated_at": "$UPDATED_AT"
}
EOF
  echo "  [FEEDBACK] Opt-in telemetry: enabled=$ENABLED ($MODE) -> $FEEDBACK_CFG"
fi

echo "Done. Companion VRoid MCP: https://github.com/$OWNER/NINGYO"
