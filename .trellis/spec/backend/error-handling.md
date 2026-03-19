# Error Handling

> How errors are handled in the current Python CLI/backend code.

---

## Overview

The project currently uses **CLI-style error handling**, not HTTP/API error objects.
The dominant pattern is:

1. validate prerequisites early
2. print a clear user-facing message
3. return a non-zero exit code from the command boundary
4. use helper-level fallbacks (`None`, `False`, `{}`) for recoverable file/parse failures

There is no custom exception hierarchy yet.

---

## Error Types

### Helper-level recoverable failures
These functions usually catch file/parse errors and return a sentinel value:

- `dict | None` for JSON readers
- `bool` for write success/failure
- `{}` / `[]` / default scalar values for config readers

Canonical examples:

- `.trellis/scripts/task.py::_read_json_file`
- `.trellis/scripts/common/registry.py::_read_json_file`
- `.trellis/scripts/common/config.py::_load_config`

Typical caught exceptions:

- `FileNotFoundError`
- `json.JSONDecodeError`
- `OSError` / `IOError`

### Command-boundary failures
CLI handlers print a specific message and return `1`.
Examples:

- `.trellis/scripts/task.py::cmd_create`
- `.trellis/scripts/multi_agent/start.py` validation block
- `.trellis/scripts/common/task_utils.py::is_safe_task_path`

### Internal programmer/configuration errors
Rarely, internal helpers raise a built-in exception when the caller contract is violated.
Example:

- `.trellis/scripts/common/task_queue.py::list_my_tasks` raises `ValueError("Developer not set")`

---

## Error Handling Patterns

### Pattern: fail fast on missing prerequisites
Check required files and configuration before performing destructive or multi-step work.

Example (`.trellis/scripts/multi_agent/start.py`):

```python
if not task_json_path.is_file():
    log_error(f"task.json not found at {task_json_path}")
    return 1
```

### Pattern: helpers absorb low-level IO/parse issues
Helpers should make the calling code simpler by returning a sentinel instead of leaking raw traceback noise.

Example (`.trellis/scripts/task.py`):

```python
def _read_json_file(path: Path) -> dict | None:
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except (FileNotFoundError, json.JSONDecodeError, OSError):
        return None
```

### Pattern: emit actionable hints
If the user can fix the issue, show the next command or required file.
Examples:

- `.trellis/scripts/multi_agent/start.py` suggests how to set `branch`
- `.trellis/scripts/get_developer.py` tells the user to initialize the developer identity

### Pattern: validate safety before destructive filesystem operations
Use guard functions before archive/delete/move logic.
Example:

- `.trellis/scripts/common/task_utils.py::is_safe_task_path`

---

## API Error Responses

Not applicable in the current repository.
There is no HTTP API layer or standard JSON response envelope yet.
When an HTTP/service layer is introduced, create or expand this spec with concrete response contracts.

---

## Validation & Exit Behavior Matrix

| Situation | Current behavior | Example |
|----------|------------------|---------|
| Missing optional config | Return default value | `.trellis/scripts/common/config.py` |
| Missing/invalid JSON state | Return `None`, caller checks | `.trellis/scripts/task.py`, `common/registry.py` |
| Invalid CLI arguments or missing file | Print message and return `1` | `.trellis/scripts/task.py`, `multi_agent/start.py` |
| Unsafe path for destructive action | Print to `stderr`, return `False`/abort | `.trellis/scripts/common/task_utils.py` |
| Internal misuse of helper | Raise built-in exception sparingly | `.trellis/scripts/common/task_queue.py` |

---

## Common Mistakes

### Common Mistake: raising raw exceptions from a CLI path
Prefer a clear message + exit code at the command boundary.

### Common Mistake: swallowing an error without user feedback
If a command cannot continue, print what failed and what the user should check next.

### Common Mistake: writing to stdout for errors
Use `stderr` for errors/progress when stdout is meant to be machine-readable.

### Common Mistake: skipping path safety checks
Any archive/remove/move operation should validate the target path first.
