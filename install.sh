#!/usr/bin/env bash
set -euo pipefail

REPO_URL="https://github.com/fsarr10/everything-falilou.git"
SKILL_NAME="everything-falilou"

install_to() {
  local target="$1"
  local label="$2"
  mkdir -p "$(dirname "$target")"
  if [ -d "$target/.git" ]; then
    echo "↻ Mise à jour ($label) : $target"
    git -C "$target" pull --ff-only origin main >/dev/null 2>&1 || git -C "$target" fetch --all >/dev/null 2>&1
  else
    rm -rf "$target"
    echo "↓ Installation ($label) : $target"
    git clone --depth 1 "$REPO_URL" "$target" >/dev/null 2>&1
  fi
  echo "  ✓ Prêt pour $label"
}

MODE="${1:-auto}"

case "$MODE" in
  --claude)
    install_to "$HOME/.claude/skills/$SKILL_NAME" "Claude Code"
    ;;
  --antigravity)
    install_to "$HOME/.agents/skills/$SKILL_NAME" "Google Antigravity"
    ;;
  --codex)
    install_to "$HOME/.codex/skills/$SKILL_NAME" "OpenAI Codex"
    install_to "$HOME/.agents/skills/$SKILL_NAME" "Standard .agents/skills"
    ;;
  --cursor)
    install_to "$PWD/.agents/skills/$SKILL_NAME" "Cursor (projet courant)"
    ;;
  --project)
    install_to "$PWD/.agents/skills/$SKILL_NAME" "Projet courant (.agents/skills)"
    ;;
  --all)
    install_to "$HOME/.claude/skills/$SKILL_NAME" "Claude Code"
    install_to "$HOME/.agents/skills/$SKILL_NAME" "Antigravity / .agents"
    install_to "$HOME/.codex/skills/$SKILL_NAME" "OpenAI Codex"
    ;;
  auto|*)
    echo "⚡ Installation de $SKILL_NAME..."
    INSTALLED=0
    if [ -d "$HOME/.claude" ]; then
      install_to "$HOME/.claude/skills/$SKILL_NAME" "Claude Code"
      INSTALLED=1
    fi
    if [ -d "$HOME/.codex" ]; then
      install_to "$HOME/.codex/skills/$SKILL_NAME" "OpenAI Codex"
      INSTALLED=1
    fi
    # Toujours installer dans ~/.agents/skills (standard ouvert Antigravity / Codex / Cursor)
    install_to "$HOME/.agents/skills/$SKILL_NAME" "Antigravity / Standard .agents"
    INSTALLED=1
    echo ""
    echo "✅ EveryThing Falilou installé ! Mentionne simplement « EveryThing Falilou » dans ton prochain prompt."
    ;;
esac
