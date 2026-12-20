#!/bin/bash
# Installs this repo's Claude Code agents and slash commands into ~/.claude.
set -e
DIR="$(cd "$(dirname "$0")" && pwd)"
mkdir -p "$HOME/.claude/agents" "$HOME/.claude/commands"
cp "$DIR"/agents/*.md "$HOME/.claude/agents/"
cp "$DIR"/commands/*.md "$HOME/.claude/commands/"
echo "claude-setup: installed $(ls "$DIR"/agents/*.md | wc -l) agents and $(ls "$DIR"/commands/*.md | wc -l) commands"

# Merge this repo's CLAUDE.md sections into ~/.claude/CLAUDE.md between markers (keeps anything else there).
if ls "$DIR"/claude-md/*.md >/dev/null 2>&1; then
  T="$HOME/.claude/CLAUDE.md"; touch "$T"
  sed -i.bak '/<!-- claude-setup:start -->/,/<!-- claude-setup:end -->/d' "$T" && rm -f "$T.bak"
  { echo "<!-- claude-setup:start -->"; cat "$DIR"/claude-md/*.md; echo "<!-- claude-setup:end -->"; } >> "$T"
  echo "claude-setup: updated $T"
fi
