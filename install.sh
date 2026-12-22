#!/bin/bash
# Installs this repo's Claude Code agents and slash commands into ~/.claude.
set -e
DIR="$(cd "$(dirname "$0")" && pwd)"
mkdir -p "$HOME/.claude/agents" "$HOME/.claude/commands"
cp "$DIR"/agents/*.md "$HOME/.claude/agents/"
cp "$DIR"/commands/*.md "$HOME/.claude/commands/"
echo "claude-setup: installed $(ls "$DIR"/agents/*.md | wc -l) agents and $(ls "$DIR"/commands/*.md | wc -l) commands"

# Third-party skills, installed straight from their own GitHub repos (skipped if already there, so local edits are kept).
# Works on Linux (cloud threads) and macOS (bash 3.2).
SK="$HOME/.claude/skills"; mkdir -p "$SK"
TMP3="$(mktemp -d)"
get_skill() { # <owner/repo> <path to skill folder in repo> <skill name>
  [ -f "$SK/$3/SKILL.md" ] && return 0
  [ -d "$TMP3/${1%%/*}_${1##*/}" ] || git clone -q --depth 1 "https://github.com/$1" "$TMP3/${1%%/*}_${1##*/}" 2>/dev/null || { echo "claude-setup: could not fetch $1"; return 0; }
  [ -d "$TMP3/${1%%/*}_${1##*/}/$2" ] && cp -R "$TMP3/${1%%/*}_${1##*/}/$2" "$SK/$3" && echo "claude-setup: installed skill $3 from $1"
}
get_skill Nutlope/hallmark skills/hallmark hallmark
get_skill JuneYaooo/rea-video skills/rea-video rea-video
get_skill Motionsites-AI/claude-skill plugins/motionsites-web-builder/skills/motionsites-web-builder motionsites-web-builder
for s in ig-audit ig-caption ig-carousel ig-comment ig-dm ig-human ig-plan ig-profile ig-reel ig-reply ig-repurpose ig-story ig-viral; do
  get_skill Jakeschincariol/instagram-agent-skill "skills/$s" "$s"
done
# Bomx/seo-keyword-research (MIT): the whole repo is the skill; our SKILL.md wrapper is added below.
if [ ! -f "$SK/seo-keyword-research/PROMPT.md" ]; then
  git clone -q --depth 1 https://github.com/Bomx/seo-keyword-research "$TMP3/seo-kw" 2>/dev/null && rm -rf "$TMP3/seo-kw/.git" && mkdir -p "$SK/seo-keyword-research" && cp -R "$TMP3/seo-kw/." "$SK/seo-keyword-research/" && echo "claude-setup: installed skill seo-keyword-research from Bomx/seo-keyword-research" || echo "claude-setup: could not fetch Bomx/seo-keyword-research"
fi
rm -rf "$TMP3"

# Steve's own skills kept in this repo (skills/<name>/SKILL.md).
if ls "$DIR"/skills/*/SKILL.md >/dev/null 2>&1; then
  for d in "$DIR"/skills/*/; do n="$(basename "$d")"; mkdir -p "$SK/$n"; cp -R "$d". "$SK/$n/"; done  # copy over, keep node_modules
  echo "claude-setup: installed $(ls -d "$DIR"/skills/*/ | wc -l | tr -d ' ') own skills"
fi

# Merge this repo's CLAUDE.md sections into ~/.claude/CLAUDE.md between markers (keeps anything else there).
if ls "$DIR"/claude-md/*.md >/dev/null 2>&1; then
  T="$HOME/.claude/CLAUDE.md"; touch "$T"
  sed -i.bak '/<!-- claude-setup:start -->/,/<!-- claude-setup:end -->/d' "$T" && rm -f "$T.bak"
  { echo "<!-- claude-setup:start -->"; cat "$DIR"/claude-md/*.md; echo "<!-- claude-setup:end -->"; } >> "$T"
  echo "claude-setup: updated $T"
fi
