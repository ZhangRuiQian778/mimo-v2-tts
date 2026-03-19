# Directory Structure

> How frontend code is currently organized in this project.

---

## Overview

This frontend is a single-page Vite app rooted at the repository top level.
The source code is organized by responsibility:

- page composition in `src/App.tsx`
- reusable UI pieces in `src/components/`
- async/request state in `src/hooks/`
- integration utilities in `src/lib/`
- shared domain types in `src/types/`
- shared styling in `src/styles.css`

---

## Directory Layout

```text
src/
├── App.tsx
├── main.tsx
├── styles.css
├── components/
│   ├── AudioResultCard.tsx
│   ├── HeroSection.tsx
│   ├── StylePresetChips.tsx
│   └── TtsWorkbench.tsx
├── hooks/
│   └── useMimoTts.ts
├── lib/
│   ├── mimo.ts
│   └── styleText.ts
└── types/
    └── mimo.ts
```

---

## Module Organization

### 1. Keep feature assembly in a single container component
The main product behavior is assembled in `src/components/TtsWorkbench.tsx`.
It owns form state, validation, and coordinates the async hook.

### 2. Keep presentational UI pieces small and focused
Examples:

- `src/components/HeroSection.tsx`
- `src/components/StylePresetChips.tsx`
- `src/components/AudioResultCard.tsx`

### 3. Put browser/API helpers in `lib/`
Do not inline fetch contracts or text-style parsing inside UI components.
Examples:

- `src/lib/mimo.ts` for the MiMo API request/response contract
- `src/lib/styleText.ts` for `<style>...</style>` parsing and mutation

### 4. Put shared external/domain types in `types/`
Any type reused across component/hook/lib boundaries belongs in `src/types/`.
Example:

- `src/types/mimo.ts`

### 5. Put async side-effect orchestration in hooks
When logic combines loading state, abort control, and cleanup, it belongs in `src/hooks/`.
Example:

- `src/hooks/useMimoTts.ts`

---

## Naming Conventions

- Component files use `PascalCase.tsx`
- Hook files use `useXxx.ts`
- Utility/type files use `camelCase.ts` or domain naming (`mimo.ts`, `styleText.ts`)
- CSS classes are semantic and feature-oriented (`hero-section`, `result-summary`, `style-chip`)

---

## Examples

### Example: top-level page composition
- File: `src/App.tsx`
- Why: owns section refs and high-level page layout, but not detailed business logic

### Example: feature container
- File: `src/components/TtsWorkbench.tsx`
- Why: centralizes TTS form behavior while delegating UI fragments to child components

### Example: integration boundary
- File: `src/lib/mimo.ts`
- Why: all API request construction and error mapping live outside JSX

---

## Common Mistakes

### Don't: put fetch logic directly inside JSX-heavy components
Move it to `lib/` and call it from a hook.

### Don't: scatter shared API types across multiple component files
Keep shared request/response types in `src/types/mimo.ts`.

### Don't: create a global state folder for this app yet
Current scope is small enough for local state + one async hook.
