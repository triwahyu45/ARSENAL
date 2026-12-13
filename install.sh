#!/usr/bin/env bash
set -euo pipefail

TARGET="antigravity"
SKILLS_ARG="all"
OWNER="triwahyu45"

while [[ $# -gt 0 ]]; do
  case "$1" in
    --target) TARGET="$2"; shift 2 ;;
    --skills) SKILLS_ARG="$2"; shift 2 ;;
    --owner)  OWNER="$2"; shift 2 ;;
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

ALL_SKILLS=(DIRECTOR SAMURAI STUDIO SONIC ECHO ATELIER KURA SCRIBE SIGNAL KITSUNE PRISM KAGAMI FORGE TITAN XRAY NOVA PILOT RAZOR WARP STACK AEGIS SWEEP)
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

echo "Done. Companion VRoid MCP: https://github.com/$OWNER/NINGYO"
