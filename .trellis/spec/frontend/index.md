# Frontend Development Guidelines

> Current frontend stack in this repository: **React + Vite + TypeScript + plain CSS**.

---

## Overview

The repository now contains a real frontend application for a MiMo Text-to-Speech tool.
The initial frontend conventions are established by this implementation and should be followed until the codebase evolves.

Current stack:

- React function components
- Vite build/dev server
- TypeScript with strict checking
- Plain CSS in a shared stylesheet (`src/styles.css`)
- Local component state + one async custom hook (`useMimoTts`)
- `fetch` for direct browser API calls

---

## Pre-Development Checklist

Before changing frontend code, read:

1. [Directory Structure](./directory-structure.md)
2. [Component Guidelines](./component-guidelines.md)
3. [Hook Guidelines](./hook-guidelines.md)
4. [State Management](./state-management.md)
5. [Type Safety](./type-safety.md)
6. [Quality Guidelines](./quality-guidelines.md)

---

## Guidelines Index

| Guide | Description | Status |
|-------|-------------|--------|
| [Directory Structure](./directory-structure.md) | Frontend source tree layout and ownership | Documented |
| [Component Guidelines](./component-guidelines.md) | React component patterns and styling rules | Documented |
| [Hook Guidelines](./hook-guidelines.md) | Custom hook and async request conventions | Documented |
| [State Management](./state-management.md) | Local/derived/request state boundaries | Documented |
| [Quality Guidelines](./quality-guidelines.md) | Verification scripts and review rules | Documented |
| [Type Safety](./type-safety.md) | Shared types, unions, and typing rules | Documented |

---

## Canonical Examples

- `src/App.tsx` - page-level composition and section navigation
- `src/components/TtsWorkbench.tsx` - main feature container with local state
- `src/components/HeroSection.tsx` - presentational hero component
- `src/components/AudioResultCard.tsx` - result rendering with conditional states
- `src/hooks/useMimoTts.ts` - async request hook with abort and object URL cleanup
- `src/lib/mimo.ts` - direct API contract and base64 audio decoding
- `src/types/mimo.ts` - shared frontend API types

---

## Tooling Commands

```bash
npm run dev
npm run lint
npm run typecheck
npm run build
```

These commands are part of the frontend contract and should stay valid when frontend code changes.
