# Backend Development Guidelines

> Current backend conventions in this repository are the Python-based Trellis workflow scripts under `.trellis/scripts/`.

---

## Overview

This repository currently contains **Python CLI/backend automation code**, not a web API service.
The canonical backend surface is:

- `.trellis/scripts/*.py` - user-facing CLI entry points
- `.trellis/scripts/common/*.py` - reusable helpers and file contracts
- `.trellis/scripts/multi_agent/*.py` - orchestration workflows
- `.trellis/*.yaml`, `.trellis/tasks/**`, `.trellis/workspace/**` - file-backed runtime state

There is **no HTTP server, ORM, queue, cache, or secret manager integration** in this checkout yet.
Do not invent those conventions in implementation work until real code is added.

---

## Pre-Development Checklist

Before changing backend/Python workflow code, read:

1. [Directory Structure](./directory-structure.md) - where code belongs
2. [Database Guidelines](./database-guidelines.md) - current file-backed persistence contracts
3. [Error Handling](./error-handling.md) - exit-code, validation, and fallback patterns
4. [Logging Guidelines](./logging-guidelines.md) - stdout/stderr and human-readable output rules
5. [Quality Guidelines](./quality-guidelines.md) - required patterns and review checklist

---

## Guidelines Index

| Guide | Description | Status |
|-------|-------------|--------|
| [Directory Structure](./directory-structure.md) | Module organization and file layout | Documented |
| [Database Guidelines](./database-guidelines.md) | Current persistence model (file-backed, no DB) | Documented |
| [Error Handling](./error-handling.md) | Validation, helper fallbacks, CLI exit behavior | Documented |
| [Quality Guidelines](./quality-guidelines.md) | Python CLI quality rules and review checklist | Documented |
| [Logging Guidelines](./logging-guidelines.md) | Print-based logging, stdout/stderr contract | Documented |

---

## Canonical Examples

- `.trellis/scripts/task.py` - the largest CLI entry point, with subcommands, validation, JSON helpers, and lifecycle hooks
- `.trellis/scripts/add_session.py` - file-backed persistence plus stderr-first progress reporting
- `.trellis/scripts/common/paths.py` - repository path contracts and `Path`-based helpers
- `.trellis/scripts/common/registry.py` - UTF-8 JSON file contract for multi-agent state
- `.trellis/scripts/multi_agent/start.py` - orchestration script with strict prerequisite checks and step logging

---

## Non-Goals for This Spec Set

These docs intentionally do **not** define conventions for:

- REST/GraphQL route handlers
- database schemas or SQL migrations
- background jobs / queues
- external cache layers
- cloud secret management

When those layers are introduced, add or expand backend code-specs in the same change.
