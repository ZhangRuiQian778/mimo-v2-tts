# State Management

> How state is currently managed in the frontend app.

---

## Overview

This app uses only local React state and derived state.
There is no global state library.

State is split into three categories:

1. **form state** in `TtsWorkbench`
2. **derived state** via `useMemo`
3. **async request state** in `useMimoTts`

---

## State Categories

### Local form state
Owned by `src/components/TtsWorkbench.tsx`:

- API Key
- user message
- assistant text
- selected voice
- selected format
- validation error
- last request summary

### Derived state
Computed from existing local state rather than stored redundantly.
Examples in `TtsWorkbench.tsx`:

- `parsedStyle`
- `assistantLength`
- `singingHint`

### Async request state
Owned by `src/hooks/useMimoTts.ts`:

- `isLoading`
- `audioUrl`
- `result`
- `error`
- `detail`

---

## When to Use Global State

Current rule: do **not** introduce global state for this project yet.
The app is a single-page tool with one main feature area, and local state is sufficient.

Reconsider only if the app grows into multiple routes or separate feature surfaces that genuinely share state.

---

## Server State

There is no persistent client-side server-state cache.
The current request model is one-shot generation:

- submit request
- receive audio
- create object URL
- optionally clear and retry

This is intentionally simpler than adding a caching library.

---

## Common Mistakes

### Don't: duplicate derived values in state
Prefer `useMemo` or inline derivation for parsed style data.

### Don't: move every state field into a custom hook
Only request-lifecycle state is hook-owned right now.

### Don't: persist API Key in storage by default
Current security posture keeps it in memory only.
