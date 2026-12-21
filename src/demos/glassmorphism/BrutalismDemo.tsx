import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { DemoSegmented, DemoShell, DemoSlider, DemoSwatches, DemoSwitch } from '../DemoControls';

const PALETTES = [
  { value: 'acid', label: 'Acid Lime', color: '#d9f99d', card: '#fef08a', accent: '#a855f7', accentText: '#ffffff', ink: '#0a0a0a' },
  { value: 'coral', label: 'Signal Coral', color: '#fda4af', card: '#ffffff', accent: '#2563eb', accentText: '#ffffff', ink: '#0a0a0a' },
  { value: 'electric', label: 'Cyber Cyan', color: '#67e8f9', card: '#f8fafc', accent: '#ec4899', accentText: '#ffffff', ink: '#0a0a0a' },
];

const INITIAL = {
  palette: 'acid',
  borderWidth: 4,
  offset: 8,
  tilted: true,
  density: 'bold' as 'bold' | 'poster',
};

export function BrutalismDemo() {
  const [paletteId, setPaletteId] = useState(INITIAL.palette);
  const [borderWidth, setBorderWidth] = useState(INITIAL.borderWidth);
  const [offset, setOffset] = useState(INITIAL.offset);
  const [tilted, setTilted] = useState(INITIAL.tilted);
  const [density, setDensity] = useState<'bold' | 'poster'>(INITIAL.density);
  const [clicks, setClicks] = useState(0);

  const p = PALETTES.find((item) => item.value === paletteId) ?? PALETTES[0];

  const handleReset = () => {
    setPaletteId(INITIAL.palette);
    setBorderWidth(INITIAL.borderWidth);
    setOffset(INITIAL.offset);
    setTilted(INITIAL.tilted);
    setDensity(INITIAL.density);
    setClicks(0);
  };

  return (
    <DemoShell
      title="Neo-Brutalist Poster Lab"
      subtitle="Push stark contrast, thick borders, hard zero-blur shadows, and playful offset angles."
      onReset={handleReset}
      stageClassName="flex items-center justify-center p-0 sm:p-0"
      stage={
        <div
          className="flex h-full min-h-88 w-full items-center justify-center p-8 transition-colors duration-200"
          style={{ backgroundColor: p.color }}
        >
          <div
            className="w-full max-w-md p-6 transition-transform duration-200 sm:p-8"
            style={{
              backgroundColor: p.card,
              color: p.ink,
              border: `${borderWidth}px solid #0a0a0a`,
              boxShadow: `${offset}px ${offset}px 0 #0a0a0a`,
              transform: tilted ? 'rotate(-2deg)' : 'rotate(0deg)',
            }}
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className="px-2.5 py-1 font-mono text-xs font-bold uppercase"
                style={{
                  backgroundColor: p.accent,
                  color: p.accentText,
                  border: `${Math.max(2, borderWidth - 1)}px solid #0a0a0a`,
                }}
              >
                NO GRADIENTS
              </span>
              <span className="font-mono text-xs font-bold">#{clicks + 1}</span>
            </div>

            <h3
              className="mt-5 font-display font-black leading-[0.95] tracking-tight uppercase"
              style={{ fontSize: density === 'poster' ? '2.75rem' : '2rem' }}
            >
              Break The Soft Grid.
            </h3>

            <p className="mt-3 text-sm font-semibold leading-snug">
              Hard borders, flat color clashes, and instant tactile press snaps directly
              along the shadow vector.
            </p>

            <button
              type="button"
              onClick={() => setClicks((c) => c + 1)}
              className="mt-6 inline-flex cursor-pointer items-center gap-2 px-5 py-2.5 font-mono text-xs font-black uppercase transition-transform duration-100 hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-1 active:translate-y-1"
              style={{
                backgroundColor: p.accent,
                color: p.accentText,
                border: `${Math.max(2, borderWidth - 1)}px solid #0a0a0a`,
                boxShadow: `${Math.max(3, Math.round(offset * 0.6))}px ${Math.max(3, Math.round(offset * 0.6))}px 0 #0a0a0a`,
              }}
            >
              <span>Smash Button ({clicks})</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      }
      controls={
        <>
          <DemoSwatches
            label="High-Contrast Palette"
            options={PALETTES}
            value={paletteId}
            onChange={setPaletteId}
          />
          <DemoSlider
            id="brut-border"
            label="Border Thickness"
            value={borderWidth}
            min={2}
            max={8}
            unit="px"
            onChange={setBorderWidth}
          />
          <DemoSlider
            id="brut-offset"
            label="Hard Shadow Offset"
            value={offset}
            min={2}
            max={16}
            unit="px"
            onChange={setOffset}
          />
          <DemoSegmented
            label="Type Scale"
            value={density}
            onChange={setDensity}
            options={[
              { value: 'bold', label: 'Balanced' },
              { value: 'poster', label: 'Poster XL' },
            ]}
          />
          <DemoSwitch
            id="brut-tilt"
            label="Experimental Tilt"
            checked={tilted}
            onChange={setTilted}
          />
        </>
      }
    />
  );
}
