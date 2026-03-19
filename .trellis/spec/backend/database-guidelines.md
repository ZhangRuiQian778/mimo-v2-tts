# Database Guidelines

> Current persistence model for this repository: **file-backed state, no database/ORM**.

---

## Overview

A repository-wide inspection shows **no database client, ORM, migration tool, or SQL layer** in this checkout.
Current persistence is implemented with UTF-8 files under `.trellis/`:

- JSON: `task.json`, `registry.json`
- YAML: `.trellis/config.yaml`, `.trellis/worktree.yaml`
- Markdown/Text: `prd.md`, `index.md`, `journal-*.md`, `.current-task`

Do not introduce “database conventions” into code reviews or implementations unless the codebase actually adds a database layer.

---

## Scenario: Changing a File-Backed Contract

### 1. Scope / Trigger
Use this spec whenever you change any persisted file shape, file name, JSON key, or YAML section.

### 2. Signatures
Current read/write contract patterns:

```python
# JSON readers
_read_json_file(path: Path) -> dict | None

# JSON writers
_write_json_file(path: Path, data: dict) -> bool

# Config readers
get_session_commit_message(repo_root: Path | None = None) -> str
get_max_journal_lines(repo_root: Path | None = None) -> int
get_hooks(event: str, repo_root: Path | None = None) -> list[str]
```

### 3. Contracts

#### JSON files
- Read with `path.read_text(encoding="utf-8")`
- Parse with `json.loads(...)`
- Write with `json.dumps(..., indent=2, ensure_ascii=False)`
- Return `None` / `False` on file or parse failure instead of crashing deep in helper code

#### YAML files
- Parsed by `.trellis/scripts/common/worktree.py::parse_simple_yaml`
- Only simple YAML features are supported: scalars, lists, nested dicts by indentation
- Do **not** rely on anchors, tags, multiline blocks, or advanced YAML features

#### Markdown/text files
- Write UTF-8 text via `Path.write_text(..., encoding="utf-8")`
- Keep file names stable because other scripts read them by convention (`prd.md`, `task.json`, `journal-N.md`)

### 4. Validation & Error Matrix

| Change | Required validation | Failure behavior |
|-------|----------------------|------------------|
| Add/remove JSON key | Update every reader/writer that touches the file | Reader returns `None`/default; caller must detect and report |
| Rename persisted file | Update helper path functions and all direct accesses | CLI should print a specific error and exit non-zero |
| Change YAML shape | Confirm `parse_simple_yaml` still supports it | Fallback to default/empty config |
| Add new persisted file | Document file location, encoding, and owner module | Missing file handling must be explicit |

### 5. Good/Base/Bad Cases

#### Good
- Extend `task.json` and update both the writer in `.trellis/scripts/create_bootstrap.py` and the readers in `.trellis/scripts/task.py` / `common/git_context.py`
- Keep UTF-8 + `ensure_ascii=False` for human-readable state files

#### Base
- Read a missing config file and safely fall back to defaults, as in `.trellis/scripts/common/config.py`

#### Bad
- Rename a JSON key “for consistency” without updating all readers
- Add advanced YAML syntax that `parse_simple_yaml` cannot parse
- Write JSON without indentation or UTF-8 encoding

### 6. Tests Required

For any persistence contract change, manually verify at minimum:

1. the writer creates valid UTF-8 output
2. the reader still accepts old/missing file conditions gracefully
3. the affected CLI command returns the expected exit code and user-facing message
4. generated files stay under `.trellis/` and use the documented names

### 7. Wrong vs Correct

#### Wrong
```python
path.write_text(json.dumps(data))
```

#### Correct
```python
path.write_text(
    json.dumps(data, indent=2, ensure_ascii=False),
    encoding="utf-8",
)
```

---

## Query Patterns

There is no query builder or ORM layer. Current “query” behavior means reading structured files through helper functions.
Canonical examples:

- `.trellis/scripts/task.py::_read_json_file`
- `.trellis/scripts/common/registry.py::_read_json_file`
- `.trellis/scripts/common/config.py::_load_config`

Patterns to follow:

- prefer small read/write helpers over inlining file access everywhere
- use `Path` objects, not string concatenation
- centralize default fallback behavior in helper modules

---

## Migrations

There is no migration framework.
When a persisted file contract changes:

1. search all readers/writers first
2. update the writer and every reader in the same change
3. update this spec if the contract meaning changes
4. preserve backward-compatible defaults where practical

---

## Naming Conventions

Current persisted file names are part of the contract:

- `.trellis/config.yaml`
- `.trellis/worktree.yaml`
- `.trellis/.current-task`
- `.trellis/tasks/<task>/task.json`
- `.trellis/tasks/<task>/prd.md`
- `.trellis/workspace/<developer>/index.md`
- `.trellis/workspace/<developer>/journal-<N>.md`
- `<agents-dir>/registry.json`

JSON keys reflect existing reality and are not fully normalized.
Examples include `createdAt`, `completedAt`, `relatedFiles`, and `dev_type`.
Do not rename keys just to force a casing style unless every reader is updated together.

---

## Common Mistakes

### Common Mistake: assuming a real database exists
This repository currently does not have DB access, schemas, or migrations.

### Common Mistake: using unsupported YAML features
`parse_simple_yaml` is intentionally simple; keep config files simple too.

### Common Mistake: changing file contracts without updating readers
Search first, then update all references in one change.
