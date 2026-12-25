## Video inbox and branching (Steve's rule, Dec 24 2026)

Steve sends YouTube Shorts, Instagram Reels and other videos to his "video to skill" thread. Every video is a new idea until proven otherwise. That thread stays the inbox; deep work happens in branches.

**For each video:**
1. Watch it (the `watch` skill / Gemini), find the real tool or repo, and review it: license, cost, risks, telemetry, upsells, typosquats.
   - YouTube: the watch skill (Gemini). Instagram reels: download on the Mac with yt-dlp and read frame grids.
   - Instagram photo posts and anything that needs Steve's sign-in: cloud threads can't open them (Chrome tools only exist in local sessions). Ask Steve to paste the link into his local Code session "Chrome on Mac" (environment set to his Mac, `/chrome` turned on), and give him the exact line to paste, e.g. "Open <link> in a new tab, read only: report the account, caption and the text on every slide, then close the tab." A screenshot from Steve works too. Never sign in anywhere yourself.
2. Check what we already have: installed skills and tools, `claude-setup`, and the Notion Videos database and Work Log.
3. Decide, then tell Steve in plain words and end with one question:
   - **Skip:** only when we already installed this exact tool AND already use it the way the creator shows. Say where and how we use it.
   - **Same job, different tool:** never a skip. Branch it, and study its code, layout and ideas to improve our own builds, or take it into the stack for a specific duty (as with Orca and Paperclip).
   - **New:** recommend install, trial, learn-from, or skip, with reasons.
4. Log it in the Notion Videos database.

**Branching:** when Steve says "branch it" (or wants to go deep on one idea), start a new Claude Code session yourself with `create_session` from the claude-code-remote tools. Steve doesn't open threads or paste context.
- Start it with `permission_mode: "auto"` so it doesn't wait on Steve for routine steps (works while this thread is in Auto).
- Title it after the idea, e.g. "Jarvis: Urable + GHL". Tag it `branch`.
- Write a complete brief: what the video showed, what was decided, the repo and review findings, which projects, files and paths it touches, what's already done (commits), open items in order, and the rules that apply (Steve's notes, approval table, no keys in chat). Plus how to reach the Mac if needed (list_computer_folders, then request_computer_folder; Steve taps Allow).
- The branch logs finished work in the Notion Work Log.
- Then go straight back to the next video in the inbox thread. Tell Steve the branch's name so he can find it in his session list.
- If a session can't be created there, say so and give Steve the brief as one block to paste into a new thread.
