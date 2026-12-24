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
# Illyism/seo-skills (MIT): 12 reviewed skills, pinned to the commit Steve approved (Dec 22 2026).
# Left out on purpose: skills built around the author's paid services (LinkDR, AI SEO Tracker, Scribiz) and SaaS-only ones.
# House rules that override these skills: claude-md/seo-skills.md
SEO_PIN=2a9cbc690e88c286841500484602b854fc593de1
SEO_LIST="seo/seo-autopilot seo/on-page seo/internal-linking seo/seo-title-optimization seo/blog-refresher seo/proof-kb seo/domain-migration seo/seo-roast seo/blitz-seo marketing/customer-journey content/unslop-seo copywriting/understand-customers"
need=0; for p in $SEO_LIST; do [ -f "$SK/${p##*/}/SKILL.md" ] || need=1; done
if [ "$need" = 1 ]; then
  if git init -q "$TMP3/seo-skills" && git -C "$TMP3/seo-skills" fetch -q --depth 1 https://github.com/Illyism/seo-skills "$SEO_PIN" 2>/dev/null && git -C "$TMP3/seo-skills" checkout -q FETCH_HEAD 2>/dev/null; then
    for p in $SEO_LIST; do [ -f "$SK/${p##*/}/SKILL.md" ] || { cp -R "$TMP3/seo-skills/$p" "$SK/${p##*/}" && echo "claude-setup: installed skill ${p##*/} from Illyism/seo-skills"; }; done
  else echo "claude-setup: could not fetch Illyism/seo-skills"; fi
fi
# get_pinned <owner/repo> <commit> <path in repo> <skill name>: like get_skill, but only the reviewed commit.
get_pinned() {
  [ -f "$SK/$4/SKILL.md" ] && return 0
  d="$TMP3/pin_${1%%/*}_${1##*/}"
  if [ ! -d "$d" ]; then
    { git init -q "$d" && git -C "$d" fetch -q --depth 1 "https://github.com/$1" "$2" && git -C "$d" checkout -q FETCH_HEAD; } 2>/dev/null || { echo "claude-setup: could not fetch $1"; rm -rf "$d"; return 0; }
  fi
  [ -d "$d/$3" ] && cp -R "$d/$3" "$SK/$4" && echo "claude-setup: installed skill $4 from $1"
}
# Top 5 skills of 2026 (YouTube Short, Dec 22 2026), reviewed and pinned. House rules: claude-md/top-skills.md
get_pinned anthropics/skills c82f95bc9d46711013adb11f692bcd915f559ce0 skills/frontend-design frontend-design
get_pinned mattpocock/skills 6634aff3416b6cd9cc6ac825ab68349096ff35eb skills/productivity/grill-me grill-me
get_pinned mattpocock/skills 6634aff3416b6cd9cc6ac825ab68349096ff35eb skills/productivity/grilling grilling
get_pinned vercel-labs/skills 248fea646fa7fdc2ebee05b7c083550047bc884b skills/find-skills find-skills
get_pinned vercel-labs/agent-browser 4afc37cda839e2b6c6811c8967cfea98e8193492 skills/agent-browser agent-browser
for s in hyperframes hyperframes-cli hyperframes-registry media-use; do
  get_pinned heygen-com/hyperframes 8739e07f82412314ba4fc0292300d9dd8cc8bea6 "skills/$s" "$s"
done
# Transitions.dev (Jakubantalik/transitions.dev): 54 plain-CSS UI transitions as skills. Free for commercial use; no repackaging,
# so it is fetched from the author, never copied into this repo. Pinned. Rules: claude-md/transitions-dev.md
for s in transitions-dev transitions-ds transitions-polish transitions-ui-generation; do
  get_pinned Jakubantalik/transitions.dev c9e195088f3d7018d29f859e0e6d1d7d8634355a "skills/$s" "$s"
done
# agent-browser needs its CLI. Use a browser that is already on the machine instead of downloading one.
if command -v npm >/dev/null 2>&1 && ! command -v agent-browser >/dev/null 2>&1; then
  npm i -g agent-browser >/dev/null 2>&1 && echo "claude-setup: installed agent-browser CLI" || echo "claude-setup: could not install agent-browser CLI"
fi
if command -v agent-browser >/dev/null 2>&1 && [ ! -f "$HOME/.agent-browser/config.json" ]; then
  AB=""
  [ -d /opt/pw-browsers ] && AB="$(find /opt/pw-browsers -maxdepth 5 -type f -path '*chrome-linux64/chrome' 2>/dev/null | head -1)"
  [ -z "$AB" ] && [ -x "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" ] && AB="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
  if [ -n "$AB" ]; then mkdir -p "$HOME/.agent-browser" && printf '{ "executablePath": "%s" }\n' "$AB" > "$HOME/.agent-browser/config.json" && echo "claude-setup: agent-browser uses $AB"
  else echo "claude-setup: agent-browser has no browser yet; run: agent-browser install"; fi
fi
# Agent Reach (Panniantong/Agent-Reach, MIT), NO-LOGIN MODE ONLY (Steve's choice, Dec 22 2026). Pinned to v1.6.3 (reviewed).
# Public channels only: web, YouTube, GitHub, plus Reddit/X/LinkedIn public pages. Never added: login channels or the stealth browser.
# House rules: claude-md/agent-reach.md
export PATH="$HOME/.local/bin:$PATH"
if ! command -v agent-reach >/dev/null 2>&1; then
  if ! command -v uv >/dev/null 2>&1; then
    { pip install -q uv 2>/dev/null || pip3 install -q --user uv 2>/dev/null || curl -LsSf https://astral.sh/uv/install.sh | sh >/dev/null 2>&1; } || true
  fi
  if command -v uv >/dev/null 2>&1 && uv tool install -q https://github.com/Panniantong/Agent-Reach/releases/download/v1.6.3/agent-reach.zip >/dev/null 2>&1; then
    AGENT_REACH_NO_CLOUD_HINT=1 agent-reach setup >/dev/null 2>&1
    agent-reach remove bilibili >/dev/null 2>&1; agent-reach remove v2ex >/dev/null 2>&1
    echo "claude-setup: installed Agent Reach v1.6.3 (no-login mode)"
  else echo "claude-setup: could not install Agent Reach"; fi
fi
# seo-local from AgriciDaniel/claude-seo (MIT), pinned to v3.0.0 (reviewed). Only this one skill, not the
# whole 37-skill pack. Fetched from the author at the pinned commit; its 4 reference files go inside the skill.
SEO_LOCAL_REF=e878b34556f4938158c740868e9eb93a08ccff88
SEO_LOCAL_DIR="$HOME/.claude/skills/seo-local"
if [ ! -f "$SEO_LOCAL_DIR/.pinned-$SEO_LOCAL_REF" ]; then
  base="https://raw.githubusercontent.com/AgriciDaniel/claude-seo/$SEO_LOCAL_REF"
  tmp=$(mktemp -d)
  ok=1
  mkdir -p "$tmp/references"
  for f in SKILL.md LICENSE.txt; do curl -fsSL "$base/skills/seo-local/$f" -o "$tmp/$f" || ok=0; done
  for f in local-schema-multilocation local-schema-types local-search-behavior local-seo-signals; do
    curl -fsSL "$base/skills/seo/references/$f.md" -o "$tmp/references/$f.md" || ok=0
  done
  if [ "$ok" = 1 ]; then
    sed -i.bak 's|${CLAUDE_PLUGIN_ROOT}/skills/seo/references/|references/|g' "$tmp/SKILL.md" && rm -f "$tmp/SKILL.md.bak"
    rm -rf "$SEO_LOCAL_DIR" && mkdir -p "$SEO_LOCAL_DIR" && cp -R "$tmp/." "$SEO_LOCAL_DIR/"
    touch "$SEO_LOCAL_DIR/.pinned-$SEO_LOCAL_REF"
  else
    echo "seo-local: download failed, skipped" >&2
  fi
  rm -rf "$tmp"
fi

# Graphify (Graphify-Labs/graphify, Apache-2.0): code knowledge graph so Claude looks things up instead of
# reading file after file. Pinned to 0.9.132 (reviewed Dec 23 2026; PyPI name "graphifyy" is the official one).
# Global: CLI + /graphify skill only, no hooks. Hooks go per project with `graphify claude install`.
# Rules: claude-md/graphify.md
GRAPHIFY_VER=0.9.132
if ! graphify --version 2>/dev/null | grep -q "$GRAPHIFY_VER"; then
  if ! command -v uv >/dev/null 2>&1; then
    { pip install -q uv 2>/dev/null || pip3 install -q --user uv 2>/dev/null || curl -LsSf https://astral.sh/uv/install.sh | sh >/dev/null 2>&1; } || true
  fi
  if command -v uv >/dev/null 2>&1 && uv tool install -q --force "graphifyy==$GRAPHIFY_VER" >/dev/null 2>&1; then
    echo "claude-setup: installed Graphify $GRAPHIFY_VER"
  else echo "claude-setup: could not install Graphify"; fi
fi
command -v graphify >/dev/null 2>&1 && graphify install >/dev/null 2>&1
# TradingAgents (TauricResearch/TradingAgents, Apache-2.0): stock research app, never places trades. Pinned to 1.0.3 (reviewed).
# Sign-ins (ChatGPT plan, Tauric key) are Steve's to do, on his Mac. Rules: claude-md/tradingagents.md
if command -v npm >/dev/null 2>&1 && ! command -v tradingagents >/dev/null 2>&1; then
  npm i -g @tauric/tradingagents@1.0.3 >/dev/null 2>&1 && echo "claude-setup: installed TradingAgents 1.0.3" || echo "claude-setup: could not install TradingAgents"
fi
# ReelFactory (saitec/reelfactory, MIT): one line -> animated 9:16 reel rendered from code. Pinned to the reviewed commit.
# Drafts only, never posts. Rules: claude-md/reelfactory.md
RF_PIN=0e6f9b0c6679f1af207eaf544f083cd0415c1f8d
RF="$HOME/Sites/reelfactory"
if command -v npm >/dev/null 2>&1 && [ "$(git -C "$RF" rev-parse HEAD 2>/dev/null)" != "$RF_PIN" ]; then
  mkdir -p "$HOME/Sites"
  if [ ! -d "$RF/.git" ]; then git init -q "$RF" && git -C "$RF" remote add origin https://github.com/saitec/reelfactory; fi
  if git -C "$RF" fetch -q --depth 1 origin "$RF_PIN" && git -C "$RF" checkout -q FETCH_HEAD && (cd "$RF" && npm install --no-audit --no-fund >/dev/null 2>&1); then
    echo "claude-setup: installed ReelFactory at ${RF_PIN:0:7}"
  else echo "claude-setup: could not install ReelFactory"; fi
fi
if [ -d "$RF/skills" ]; then
  for s in reel-factory scene-author style-recipe factory-loop footage-cut edit-evals; do
    [ -d "$RF/skills/$s" ] && rm -rf "$SK/$s" && cp -R "$RF/skills/$s" "$SK/$s"
  done
  if command -v claude >/dev/null 2>&1 && ! claude mcp get reelfactory >/dev/null 2>&1; then
    claude mcp add -s user reelfactory -e REELFACTORY_SKIP_UPDATE=1 -- node "$RF/mcp/server.mjs" >/dev/null 2>&1 && echo "claude-setup: added ReelFactory MCP server"
  fi
fi
# geo-seo-claude (zubair-trabzada/geo-seo-claude, MIT): AI-search (GEO) audit skills + 5 agents. Pinned; runs the author's own
# installer from the pinned clone, non-interactive. The self-update skill is removed. Rules: claude-md/geo-seo.md
GEO_PIN=989cae01e8ebbc42a9ec798eb9e7cb423f5ec89c
if [ ! -f "$HOME/.claude/skills/geo/.pin-$GEO_PIN" ] && command -v python3 >/dev/null 2>&1; then
  g="$TMP3/geo-seo"
  if { git init -q "$g" && git -C "$g" fetch -q --depth 1 https://github.com/zubair-trabzada/geo-seo-claude "$GEO_PIN" && git -C "$g" checkout -q FETCH_HEAD; } 2>/dev/null \
     && bash "$g/install.sh" </dev/null >/dev/null 2>&1; then
    rm -rf "$HOME/.claude/skills/geo-update"
    touch "$HOME/.claude/skills/geo/.pin-$GEO_PIN"
    echo "claude-setup: installed geo-seo-claude at ${GEO_PIN:0:7}"
  else echo "claude-setup: could not install geo-seo-claude"; fi
fi
rm -rf "$HOME/.claude/skills/geo-update"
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

# Steve's standing allow list (settings/permissions.json): merged into ~/.claude/settings.json, keeping what is there.
if [ -f "$DIR/settings/permissions.json" ] && command -v python3 >/dev/null 2>&1; then
  python3 "$DIR/settings/merge.py" "$DIR/settings/permissions.json" "$HOME/.claude/settings.json" || echo "claude-setup: could not merge permissions"
fi
