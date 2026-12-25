# ARSENAL Agent Bridge

ARSENAL's purpose includes moving work among AI runtimes. Keep skills portable and make project state understandable without a particular vendor's session memory.

## Shared contract

- **Skills:** use the open Agent Skills bundle shape: `<skill-id>/SKILL.md`, with relative `references/`, `scripts/`, and assets beside it. Keep vendor-specific instructions in short adapters; keep reusable knowledge in the canonical skill.
- **Project instructions:** use root `AGENTS.md` for shared repository guidance where supported. When a host requires its own file (`CLAUDE.md`, for example), make that file a short import/adapter to the shared rules rather than a second source of truth. Keep host-only tool mechanics in the host adapter.
- **Project state:** use `.agents/WORKSPACE_STATE.md` as the portable continuation record. Store durable project knowledge in the project docs/source, not the state file. Update state after substantive milestones and before an actual handoff.
- **Artifacts:** pass files, commands, evidence, and source links between stages. Never assume another agent can see a prior chat, local MCP session, private browser profile, or in-memory artifact.
- **Resume:** read current instructions/state/files, check whether the recorded state is still true, then continue the next authorized action. Do not ask the user to repeat context already in the workspace or conversation.
- **Prompt handling:** translate concise or informal requests into a clear deliverable from workspace context, give a brief progress update, and begin inspection. Keep the user updated at meaningful checkpoints; ask only for a material decision or new authorization that cannot be inferred. When corrected, fix the root cause and verify the artifact.
- **Privacy and authority:** project state is committed/shared project data and must contain no secrets, raw chat transcript, private user data, or machine-specific paths. A handoff is not permission to publish, message, spend money, access accounts, or perform destructive changes.

## Continuing the conversation

Keep the current goal, accepted decisions and next unfinished step together. Resolve short replies against the last clear proposal. A small revision changes only the affected requirement. Check live progress when asked for status and keep working. Answer informational questions directly without expanding their scope.

Before closing, compare actual outputs against the active request. If a simple continuation would trigger another authorized step, do that step now. Bundle essential questions and finish independent work. Offer feedback consent during setup only.

## Runtime discovery map

These are discovery conventions, not claims that every installation has the runtime or its optional tools enabled. If directories are linked, verify the resolved target and avoid overwriting an existing real directory.

| Runtime | Skill discovery | Persistent instruction / handoff |
| --- | --- | --- |
| Codex | Global `~/.agents/skills/`; project `.agents/skills/` | `AGENTS.md`; project `.agents/WORKSPACE_STATE.md` |
| Antigravity | Global `<agent-config-root>/skills/` and `~/.agents/skills/`; project `.agents/skills/` | `AGENTS.md` / `GEMINI.md`; project `.agents/WORKSPACE_STATE.md` |
| Claude Code | Global `~/.claude/skills/`; project `.claude/skills/` | `CLAUDE.md` (can import shared instructions); project `.agents/WORKSPACE_STATE.md` |
| OpenCode | Global `~/.config/opencode/skills/`, `~/.claude/skills/`, `~/.agents/skills/`; project equivalents | `AGENTS.md`, with `CLAUDE.md` fallback; project `.agents/WORKSPACE_STATE.md` |
| DeepSeek Harness | Global `~/.dsh/skills/`, `~/.agents/skills/`; project `.dsh/skills/`, `.agents/skills/` | Global `~/.agents/AGENTS.md` and project `AGENTS.md`; project `.agents/WORKSPACE_STATE.md` |

Discovery conventions may change across versions. Confirm against the runtime's current docs when changing installation logic. If a runtime does not read a shared instruction file automatically, add a concise local adapter or tell it explicitly to read `.agents/WORKSPACE_STATE.md`; do not fork the project facts.

## Local setup pattern

Keep personal skill source in `<agent-config-root>/skills/` for this installation. Expose it through compatibility roots using directory junctions/symlinks only when the target path is absent; preserve any existing real directory and report conflicts rather than replacing it. Runtime-specific wrappers may point to the shared skill, but must not contain a stale copied implementation.

For a new project, use:

```text
project/
├── AGENTS.md                    # shared, concise repository rules
└── .agents/
    ├── WORKSPACE_STATE.md       # current milestone and actionable next step
    └── skills/                  # project-only reusable skills, if any
```

Add only the thin host adapter the chosen runtime needs, such as a `CLAUDE.md` import. Do not create a transcript mirror or a project-specific skill for a one-session task.

## Handoff checklist

Before handing work to another agent, record:

1. Goal and current status.
2. Changes made, using relative paths.
3. Verification actually performed and results.
4. Remaining work, with one concrete next action.
5. Relevant constraints and any genuine blocker requiring user input.

On pickup, verify the repository state first; the latest files and user instructions override a stale handoff note.
