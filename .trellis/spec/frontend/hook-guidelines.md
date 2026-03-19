# Hook Guidelines

> How hooks are currently used in this frontend app.

---

## Overview

The project currently has one custom hook: `useMimoTts`.
Its job is to manage async request lifecycle concerns that should not live directly inside the main form component.

---

## Custom Hook Patterns

### Pattern: use hooks for async lifecycle + cleanup
`src/hooks/useMimoTts.ts` owns:

- loading state
- success/error state
- aborting previous requests
- object URL creation and revocation
- cleanup on unmount

This is the right place for browser side-effects that span multiple renders.

### Pattern: keep raw API contract outside the hook
`useMimoTts` calls `requestMimoTts` from `src/lib/mimo.ts` instead of constructing fetch details inline.
This keeps the hook focused on UI lifecycle, not wire format details.

### Pattern: return a small, explicit hook surface
Current hook return shape is easy to consume:

- `isLoading`
- `audioUrl`
- `result`
- `error`
- `detail`
- `generate`
- `clearResult`

---

## Data Fetching

Current data fetching approach:

- use native `fetch`
- call it from a library helper (`src/lib/mimo.ts`)
- coordinate request state via a custom hook (`src/hooks/useMimoTts.ts`)
- do not introduce React Query/SWR for this app yet

---

## Naming Conventions

- custom hooks must start with `use`
- action methods returned from hooks should be verb-based (`generate`, `clearResult`)
- hook files should describe the owned capability (`useMimoTts.ts`)

---

## Common Mistakes

### Don't: create a hook for pure synchronous formatting utilities
Keep text parsing and style-tag logic in `src/lib/styleText.ts`.

### Don't: duplicate loading/error/objectURL logic in components
Reuse the existing hook pattern.

### Don't: hide too much state in a hook
Return a clear state surface so the consuming component remains understandable.
