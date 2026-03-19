interface StylePresetChipsProps {
  presets: string[];
  activeStyles: string[];
  onToggle: (preset: string) => void;
}

export function StylePresetChips({ presets, activeStyles, onToggle }: StylePresetChipsProps) {
  return (
    <div className="style-chip-grid">
      {presets.map((preset) => {
        const isActive = activeStyles.includes(preset);

        return (
          <button
            key={preset}
            className={`style-chip ${isActive ? 'is-active' : ''}`}
            type="button"
            aria-pressed={isActive}
            onClick={() => onToggle(preset)}
          >
            {preset}
          </button>
        );
      })}
    </div>
  );
}
