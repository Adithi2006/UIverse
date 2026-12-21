import { useState } from 'react';
import { DemoSegmented, DemoShell, DemoSlider, DemoSwitch } from '../DemoControls';

const INITIAL = {
  spacing: 36,
  theme: 'light' as 'light' | 'obsidian',
  scale: 'editorial' as 'compact' | 'editorial',
  showAccent: true,
};

export function MinimalismDemo() {
  const [spacing, setSpacing] = useState(INITIAL.spacing);
  const [theme, setTheme] = useState<'light' | 'obsidian'>(INITIAL.theme);
  const [scale, setScale] = useState<'compact' | 'editorial'>(INITIAL.scale);
  const [showAccent, setShowAccent] = useState(INITIAL.showAccent);

  const isLight = theme === 'light';

  const handleReset = () => {
    setSpacing(INITIAL.spacing);
    setTheme(INITIAL.theme);
    setScale(INITIAL.scale);
    setShowAccent(INITIAL.showAccent);
  };

  return (
    <DemoShell
      title="Whitespace & Hierarchy Study"
      subtitle="See how deliberate spacing, restraint, and typography create calm editorial clarity."
      onReset={handleReset}
      stageClassName="flex items-center justify-center p-0 sm:p-0"
      stage={
        <div
          className="flex h-full min-h-88 w-full items-center justify-center transition-colors duration-300"
          style={{
            backgroundColor: isLight ? '#f4f4f5' : '#08090f',
            color: isLight ? '#09090b' : '#f8fafc',
            padding: `${spacing}px`,
          }}
        >
          <article className="w-full max-w-lg transition-all duration-300">
            <div className="flex items-center justify-between text-xs opacity-60">
              <span className="font-mono tracking-[0.2em] uppercase">Issue 04</span>
              <span className="font-mono">Less, but better</span>
            </div>

            <div
              className="my-5 h-px w-full transition-colors"
              style={{ backgroundColor: isLight ? '#d4d4d8' : 'rgba(255,255,255,0.14)' }}
            />

            <h3
              className="font-display font-medium tracking-tight transition-all duration-300"
              style={{
                fontSize: scale === 'editorial' ? 'clamp(2rem, 4vw, 3rem)' : '1.5rem',
                lineHeight: 1.08,
              }}
            >
              Clarity begins where decoration ends.
            </h3>

            <p
              className="max-w-md text-sm leading-relaxed opacity-75 transition-all duration-300"
              style={{ marginTop: `${Math.round(spacing * 0.45)}px` }}
            >
              Generous breathing room, disciplined contrast, and a single intentional accent
              guide attention without demanding it.
            </p>

            <div
              className="flex items-center gap-3 text-xs font-medium tracking-wide transition-all duration-300"
              style={{ marginTop: `${Math.round(spacing * 0.65)}px` }}
            >
              <span
                className="h-2 w-2 rounded-full transition-colors"
                style={{
                  backgroundColor: showAccent
                    ? '#8b5cf6'
                    : isLight
                      ? '#09090b'
                      : '#f8fafc',
                }}
              />
              <span>Read the design principle</span>
            </div>
          </article>
        </div>
      }
      controls={
        <>
          <DemoSegmented
            label="Surface Polarity"
            value={theme}
            onChange={setTheme}
            options={[
              { value: 'light', label: 'Gallery White' },
              { value: 'obsidian', label: 'Deep Obsidian' },
            ]}
          />
          <DemoSlider
            id="min-spacing"
            label="Negative Space Rhythm"
            value={spacing}
            min={16}
            max={64}
            unit="px"
            onChange={setSpacing}
          />
          <DemoSegmented
            label="Typographic Hierarchy"
            value={scale}
            onChange={setScale}
            options={[
              { value: 'compact', label: 'Compact' },
              { value: 'editorial', label: 'Editorial' },
            ]}
          />
          <DemoSwitch
            id="min-accent"
            label="Single Accent Focal Dot"
            checked={showAccent}
            onChange={setShowAccent}
          />
        </>
      }
    />
  );
}
