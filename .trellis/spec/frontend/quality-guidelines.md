# Quality Guidelines

> Quality standards for the current frontend project.

---

## Overview

The frontend quality bar for this repository now includes:

- valid Vite project structure
- successful lint / typecheck / build
- explicit TypeScript types
- semantic React component organization
- no hardcoded MiMo API key in source code

---

## Forbidden Patterns

### Don't: hardcode or persist production API keys in frontend code
The current app requires the user to input a key manually and keeps it in memory only.

### Don't: inline MiMo request payload construction in multiple components
Keep the external API contract in `src/lib/mimo.ts`.

### Don't: duplicate style-tag parsing logic in UI components
Reuse `src/lib/styleText.ts`.

### Don't: add large state libraries or CSS frameworks without strong need
Current app scope does not justify them.

---

## Required Patterns

### Required: pass these commands before finishing work
```bash
npm run lint
npm run typecheck
npm run build
```

### Required: map API failures to user-readable messages
Example: `getApiErrorMessage` in `src/lib/mimo.ts`

### Required: clean up object URLs and aborted requests
Example: `src/hooks/useMimoTts.ts`

### Required: keep accessibility basics in form controls
Examples:

- labeled inputs/textarea in `TtsWorkbench.tsx`
- `aria-pressed` on style chips
- native `<audio controls>` for playback

---

## Testing Requirements

Minimum verification for frontend changes:

1. `npm run lint`
2. `npm run typecheck`
3. `npm run build`
4. manual browser check for:
   - empty field validation
   - style preset toggling
   - successful audio rendering flow
   - error message rendering
   - responsive layout sanity

---

## Code Review Checklist

- [ ] Does the change keep the app as a valid Vite + React + TS project?
- [ ] Are shared API/domain types centralized instead of duplicated?
- [ ] Is MiMo API access still isolated in `src/lib/mimo.ts`?
- [ ] Are async request cleanup and error states preserved?
- [ ] Does the UI avoid storing API Key beyond in-memory state?
- [ ] Did lint, typecheck, and build pass?

---

## Canonical Examples

- `src/components/TtsWorkbench.tsx` - form, validation, and feature composition
- `src/hooks/useMimoTts.ts` - async cleanup pattern
- `src/lib/mimo.ts` - API contract + error mapping
- `src/lib/styleText.ts` - reusable text transformation helper
