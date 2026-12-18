---
description: Run a feature through the 4-agent pipeline (planner, coder, tester, reviewer).
argument-hint: <feature request>
---
Ship this feature through the pipeline: $ARGUMENTS

1. Create the .pipeline/ folder if it does not exist.
2. Use the pipeline-planner agent with the feature request. Wait for .pipeline/specs.md. If it lists an OPEN QUESTION that blocks the build, stop and ask me.
3. Use the pipeline-coder agent to build from the spec. Wait for .pipeline/changes.md.
4. Use the pipeline-tester agent. Wait for .pipeline/test-results.md.
5. Use the pipeline-reviewer agent and save its reply to .pipeline/verdict.md.
6. Tell me the verdict. If it is NEEDS WORK, list the fixes and ask before running another coder pass. Never merge or push to the main branch yourself.
