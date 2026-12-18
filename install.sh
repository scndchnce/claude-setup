#!/bin/bash
# Installs this repo's Claude Code agents and slash commands into ~/.claude.
set -e
DIR="$(cd "$(dirname "$0")" && pwd)"
mkdir -p "$HOME/.claude/agents" "$HOME/.claude/commands"
cp "$DIR"/agents/*.md "$HOME/.claude/agents/"
cp "$DIR"/commands/*.md "$HOME/.claude/commands/"
echo "claude-setup: installed $(ls "$DIR"/agents/*.md | wc -l) agents and $(ls "$DIR"/commands/*.md | wc -l) commands"
