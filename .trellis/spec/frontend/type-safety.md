# Type Safety

> Type safety rules for the current React + TypeScript frontend.

---

## Overview

The frontend uses TypeScript in strict mode.
Shared integration/domain types are centralized in `src/types/mimo.ts`.

---

## Type Organization

### Shared API/domain types go in `src/types/`
Examples from `src/types/mimo.ts`:

- `MimoAudioFormat`
- `MimoVoice`
- `MimoTtsRequestInput`
- `MimoChatCompletionResponse`
- `TtsRequestSummary`

### Component-local props stay inside the component file
Examples:

- `HeroSectionProps`
- `StylePresetChipsProps`
- `AudioResultCardProps`

### Library and hook contracts should consume shared domain types
Examples:

- `requestMimoTts(input: MimoTtsRequestInput)` in `src/lib/mimo.ts`
- `useMimoTts` state typed with `MimoTtsResult | null`

---

## Validation

Current runtime validation is lightweight and code-driven:

- field emptiness checks in `TtsWorkbench.tsx`
- response-shape checks in `src/lib/mimo.ts`
- style-tag parsing checks in `src/lib/styleText.ts`

No external schema library is used yet.

---

## Common Patterns

### Prefer string unions for constrained UI/API values
Examples:

- `MimoAudioFormat = 'wav' | 'mp3'`
- `MimoVoice = 'mimo_default' | 'default_zh' | 'default_en'`

### Prefer explicit nullable state types
Examples:

- `string | null` for error/detail/audioUrl
- `TtsRequestSummary | null` for last request summary

### Prefer typed helper return shapes over untyped tuples
Examples:

- `ParsedStyleText`
- `MimoTtsResult`

---

## Forbidden Patterns

### Don't: use `any` for API payloads or component props
Keep request and response contracts typed.

### Don't: duplicate literal voice/format strings throughout the codebase
Use shared union types and typed option arrays.

### Don't: rely on unchecked nested response access
Read and validate `choices?.[0]?.message?.audio?.data` through helper logic.
