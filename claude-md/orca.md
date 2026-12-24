## Orca (Steve's rule, Dec 23 2026: trial)

**On hold (Dec 24 2026)** while Paperclip is trialled; may not be needed if Paperclip handles coding jobs too.

Orca (stablyai/orca, MIT, pinned v1.3.24) is a Mac desktop app that runs Claude Code and Codex agents side by side, each in its own git worktree, with a lead agent that splits a job and brings the results back for review. It is on trial as the "workshop" for coding jobs; Steve's agent hub and Jarvis stay the "brain" (ideas, memory, business workflows, approvals).

- **Mac only.** It's a desktop app; cloud threads can't run it. Agents stop when the Mac sleeps. No paid remote server or cloud VM without Steve's yes.
- **Trial setup:** anonymous usage stats off, auto-update off, no Orca account, no phone pairing, no Slack, Linear or GitHub bots. Turning any of those on needs Steve's yes.
- **Trial runs on an isolated copy** (a worktree) of the project. Results come back as changes for Steve to review; follow his approval table (work branches and pull requests for review are fine, merging into main or deploying needs his yes).
- **No self-updates.** Update only through review and claude-setup.
- Orca's bundled skills (orchestration, orca-cli, ...) only work when Orca is running; ignore them otherwise.
