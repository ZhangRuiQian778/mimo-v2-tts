# Directory Structure

> How backend/runtime code is organized in the current repository.

---

## Overview

The current backend codebase is a **Python CLI/workflow toolkit** stored under `.trellis/scripts/`.
Top-level scripts are entry points. Reusable logic moves into `common/`. Multi-agent orchestration stays under `multi_agent/`.

---

## Directory Layout

```text
.trellis/scripts/
├── add_session.py
├── create_bootstrap.py
├── get_context.py
├── get_developer.py
├── init_developer.py
├── task.py
├── common/
│   ├── cli_adapter.py
│   ├── config.py
│   ├── developer.py
│   ├── git_context.py
│   ├── paths.py
│   ├── phase.py
│   ├── registry.py
│   ├── task_queue.py
│   ├── task_utils.py
│   └── worktree.py
└── multi_agent/
    ├── cleanup.py
    ├── create_pr.py
    ├── plan.py
    ├── start.py
    └── status.py
```

Related non-code runtime data lives in:

- `.trellis/tasks/` - task metadata and PRDs
- `.trellis/workspace/` - per-developer journals
- `.trellis/spec/` - executable project guidance

---

## Module Organization

### 1. Put user-facing commands at `.trellis/scripts/<name>.py`

Use a top-level script when the file is a CLI entry point invoked directly.
Examples:

- `.trellis/scripts/task.py`
- `.trellis/scripts/add_session.py`
- `.trellis/scripts/create_bootstrap.py`

### 2. Put reusable logic in `.trellis/scripts/common/`

If logic is shared by multiple commands, it belongs in `common/`, not copied into each command file.
Examples:

- `.trellis/scripts/common/paths.py` centralizes repository paths and current-task helpers
- `.trellis/scripts/common/config.py` centralizes `.trellis/config.yaml` access
- `.trellis/scripts/common/registry.py` centralizes `registry.json` reads/writes

### 3. Put orchestration flow in `.trellis/scripts/multi_agent/`

Scripts that coordinate worktrees, registry state, or agent processes live in `multi_agent/`.
Examples:

- `.trellis/scripts/multi_agent/start.py`
- `.trellis/scripts/multi_agent/status.py`
- `.trellis/scripts/multi_agent/cleanup.py`

### 4. Keep runtime documents out of importable modules

`task.json`, `prd.md`, `journal-*.md`, and spec files are runtime/project data. Do not treat them as Python modules.

---

## Naming Conventions

- Files use `snake_case.py`
- Entry-point names are action-oriented: `get_context.py`, `add_session.py`, `create_bootstrap.py`
- Shared helper modules are domain-oriented: `paths.py`, `config.py`, `registry.py`
- Subcommand handlers inside a CLI file use `cmd_<action>` naming, e.g. `cmd_create`, `cmd_archive` in `.trellis/scripts/task.py`
- Internal helpers use a leading underscore, e.g. `_read_json_file`, `_run_git_command`, `_yaml_get_value`

---

## Examples

### Example: large command surface in one CLI file
- File: `.trellis/scripts/task.py`
- Why it is canonical: keeps related task subcommands together, while delegating reusable helpers to `common/`

### Example: shared filesystem contract in helper module
- File: `.trellis/scripts/common/paths.py`
- Why it is canonical: every script that needs repo/task/workspace discovery reuses the same `Path` logic

### Example: separate orchestration namespace
- File: `.trellis/scripts/multi_agent/start.py`
- Why it is canonical: agent/worktree lifecycle is grouped away from basic single-user task commands

---

## Common Mistakes

### Don't: add shared helpers to a random command file
If multiple scripts need the logic, move it to `common/`.

### Don't: create a new top-level folder for a one-off helper
Prefer extending an existing domain module such as `paths.py`, `config.py`, or `task_utils.py` first.

### Don't: assume web-service folders exist
There is currently no `src/api`, `services/`, or `controllers/` structure in this repository.
Document that structure only when actual code introduces it.
