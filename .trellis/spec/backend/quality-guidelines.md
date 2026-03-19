# Quality Guidelines

> Code quality standards for the current Python CLI/backend codebase.

---

## Overview

The current repository favors:

- small, typed Python helpers
- `Path`-based filesystem access
- UTF-8-safe read/write behavior
- explicit CLI validation and exit codes
- central shared helpers instead of copy-paste logic

There is no formal lint/typecheck/test configuration in this checkout yet, so the minimum quality bar is enforced by code structure, manual smoke testing, and careful review.

---

## Forbidden Patterns

### Don't: use string concatenation for filesystem paths
Prefer `Path` composition from `pathlib`.

### Don't: change persisted file contracts casually
If a file name, JSON key, or YAML shape changes, update every reader/writer in the same change.

### Don't: write JSON without UTF-8 + `ensure_ascii=False`
This repository stores user-facing state files and documentation metadata.

### Don't: perform archive/move/delete work without safety validation
Follow the path-guard pattern in `.trellis/scripts/common/task_utils.py`.

### Don't: print progress chatter to stdout when stdout is part of a contract
Keep stdout clean for paths/JSON that callers may consume.

---

## Required Patterns

### Required: `from __future__ import annotations`
This is present in the modern Python modules across `.trellis/scripts/` and should remain the default.

### Required: prefer `Path` + `read_text` / `write_text`
Canonical examples:

- `.trellis/scripts/common/paths.py`
- `.trellis/scripts/common/config.py`
- `.trellis/scripts/common/registry.py`

### Required: isolate repeated logic into helpers
Canonical examples:

- `_read_json_file` / `_write_json_file`
- `get_repo_root`, `get_tasks_dir`, `get_workspace_dir`
- `log_info` / `log_warn` / `log_error`

### Required: return explicit exit codes from CLI boundaries
Examples:

- `.trellis/scripts/create_bootstrap.py::main`
- `.trellis/scripts/task.py::cmd_*`
- `.trellis/scripts/multi_agent/start.py`

### Required: keep Windows UTF-8 behavior in mind
If a script may emit non-ASCII output and does not get the fix through `common`, configure encoding explicitly.
Examples:

- `.trellis/scripts/common/__init__.py`
- `.trellis/scripts/task.py` Windows stdout workaround

### Required: use type hints for public helpers and non-trivial internal helpers
Examples:

- `.trellis/scripts/common/cli_adapter.py`
- `.trellis/scripts/common/git_context.py`
- `.trellis/scripts/common/task_utils.py`

---

## Testing Requirements

There is no project-wide automated backend test suite yet.
For changes in `.trellis/scripts/`, the minimum manual verification is:

1. run the affected command/help path successfully
2. verify generated files are valid UTF-8 and in the expected location
3. verify success/error paths print useful messages
4. verify no unrelated files were modified

Typical smoke checks include commands such as:

```bash
python3 ./.trellis/scripts/get_context.py
python3 ./.trellis/scripts/task.py list
python3 ./.trellis/scripts/task.py validate <task-dir>
```

For pure helper changes, run at least one real caller that exercises the helper.

---

## Code Review Checklist

- [ ] Is the new code in the correct module (`top-level`, `common/`, or `multi_agent/`)?
- [ ] Are all filesystem paths handled with `Path`?
- [ ] Are file reads/writes UTF-8 and consistent with existing contracts?
- [ ] Does stdout remain clean if the command has machine-readable output?
- [ ] Are user-facing error messages actionable?
- [ ] Were all readers/writers updated for any contract change?
- [ ] If the code touches destructive actions, is path safety enforced?
- [ ] If Unicode may be printed, is cross-platform encoding handled?

---

## Canonical Examples

- `.trellis/scripts/task.py` - command organization and validation
- `.trellis/scripts/common/paths.py` - shared path contracts
- `.trellis/scripts/common/cli_adapter.py` - typed helper object with `@dataclass`
- `.trellis/scripts/common/task_utils.py` - safety-first filesystem operations
