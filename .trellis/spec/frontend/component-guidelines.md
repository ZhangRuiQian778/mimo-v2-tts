# Component Guidelines

> How React components are built in the current frontend app.

---

## Overview

The project uses React function components with typed props.
Components are split between:

- presentational pieces with narrow props
- one main feature container that owns form behavior (`TtsWorkbench`)

---

## Component Structure

Preferred structure for a component file:

1. props interface / local constants
2. component function
3. semantic JSX with descriptive class names

Examples:

- `src/components/HeroSection.tsx`
- `src/components/StylePresetChips.tsx`
- `src/components/AudioResultCard.tsx`

### Convention: typed props at the top of the file
Example:

```tsx
interface HeroSectionProps {
  onStartClick: () => void;
  onGuideClick: () => void;
}
```

### Convention: keep presentational components stateless when possible
`HeroSection`, `StylePresetChips`, and `AudioResultCard` receive state via props instead of owning business logic.

### Convention: keep the main feature container explicit
`TtsWorkbench` is intentionally stateful because it coordinates validation, field state, and API execution.

---

## Props Conventions

- use `interface` for component props
- prefer explicit function prop names such as `onStartClick`, `onGuideClick`, `onToggle`, `onClear`
- avoid “props bag” patterns with loosely typed objects

Examples:

- `HeroSectionProps` in `src/components/HeroSection.tsx`
- `StylePresetChipsProps` in `src/components/StylePresetChips.tsx`
- `AudioResultCardProps` in `src/components/AudioResultCard.tsx`

---

## Styling Patterns

Current styling uses a single shared stylesheet: `src/styles.css`.

Rules:

- use semantic class names instead of utility-class strings
- keep layout classes readable (`workspace-grid`, `panel-heading`, `result-summary`)
- use CSS variables in `:root` for theme values

Examples:

- `hero-section` + `hero-panel` for the landing block
- `select-card` and `style-chip` for interactive options
- `state-card` variants for loading / error / empty states

---

## Accessibility

Current baseline:

- form controls are wrapped with visible labels
- toggle buttons use `type="button"`
- chip buttons expose `aria-pressed` in `StylePresetChips.tsx`
- audio playback uses the native `<audio controls>` element

When adding UI, preserve semantic elements before inventing custom widgets.

---

## Common Mistakes

### Don't: mix async request logic into simple presentational components
Keep UI display-only components focused.

### Don't: skip explicit labels for inputs and textareas
Current form structure is label-first and should remain so.

### Don't: introduce a second styling system casually
The current app uses shared plain CSS only.
