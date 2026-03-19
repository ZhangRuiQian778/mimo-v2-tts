# Logging Guidelines

> Current logging/output conventions for Python CLI scripts in this repository.

---

## Overview

This repository currently uses **`print`-based CLI logging**, not the Python `logging` module.
The goal is readable command-line output with a clear stdout/stderr contract.

Key rule:

- use **stdout** for machine-readable payloads or final values meant to be piped/captured
- use **stderr** for progress, warnings, and errors when stdout must stay clean

---

## Log Levels

### info
Routine progress and step announcements.
Example: `.trellis/scripts/multi_agent/cleanup.py::log_info`

### success
Completed action or positive outcome.
Example: `.trellis/scripts/multi_agent/cleanup.py::log_success`

### warn
Recoverable issue or skipped action.
Examples:

- hook warnings in `.trellis/scripts/task.py::_run_hooks`
- `log_warn` in `.trellis/scripts/multi_agent/cleanup.py`

### error
Action cannot continue or requires user intervention.
Examples:

- `.trellis/scripts/multi_agent/start.py` prerequisite failures
- `.trellis/scripts/common/task_utils.py` safety violations

---

## Structured Logging

### Human-readable CLI output is the default
Most scripts print readable messages, often with ANSI colors.
Canonical examples:

- `.trellis/scripts/task.py` uses `Colors` + `colored(...)`
- `.trellis/scripts/multi_agent/cleanup.py` uses `log_info/log_warn/log_error`

### Keep stdout clean when a script returns a value
If a script is expected to output a path or JSON for automation, keep the extra chatter off stdout.
Examples:

- `.trellis/scripts/task.py create` prints progress to `stderr`, then prints the created task path to stdout
- `.trellis/scripts/add_session.py` prints verbose progress to `stderr`
- `.trellis/scripts/common/git_context.py::output_json` prints only JSON to stdout

### JSON output should be explicit, not mixed with logs
If the command supports machine-readable output, provide a dedicated mode (for example `--json`) instead of mixing logs and payloads.
Example:

- `.trellis/scripts/get_context.py --json`

---

## What to Log

Log enough context for a user to recover or understand state:

- task path / task name
- branch name
- file path being read or written (when relevant)
- step number or phase name
- counts/summaries (e.g. number of entries, number of modified files)

Canonical examples:

- `.trellis/scripts/add_session.py` logs session number, file name, line counts
- `.trellis/scripts/multi_agent/start.py` logs task, branch, and worktree steps
- `.trellis/scripts/task.py` logs context initialization progress and validation results

---

## What NOT to Log

- secrets, tokens, or credentials
- unnecessary full file contents
- giant blobs of generated text when a short summary is enough
- mixed progress noise on stdout when stdout is part of a machine contract

Use special care when logging:

- config values that may contain shell commands or future secrets
- file contents from task/workspace documents
- external command stderr/stdout that may be noisy or sensitive

---

## Common Mistakes

### Don't: mix machine output and progress output on stdout
This breaks scripting and caller expectations.

### Don't: introduce the `logging` module for one script unless the project adopts it broadly
Current conventions are simple `print` + helper wrappers.

### Don't: log without enough context
A bare “failed” message is not enough. Include the file, task, or branch involved.
