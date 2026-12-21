import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { cn } from '../../utils/cn';
import { DemoSegmented, DemoShell, DemoSlider } from '../DemoControls';

type BentoPreset = 'balanced' | 'editorial' | 'spotlight';

const INITIAL = {
  preset: 'balanced' as BentoPreset,
  gap: 12,
  radius: 16,
};

export function BentoGridsDemo() {
  const [preset, setPreset] = useState<BentoPreset>(INITIAL.preset);
  const [gap, setGap] = useState(INITIAL.gap);
  const [radius, setRadius] = useState(INITIAL.radius);

  const handleReset = () => {
    setPreset(INITIAL.preset);
    setGap(INITIAL.gap);
    setRadius(INITIAL.radius);
  };

  const span = (tile: number) => {
    if (preset === 'balanced') {
      return tile === 0
        ? 'sm:col-span-2'
        : tile === 1
          ? 'sm:row-span-2'
          : '';
    }
    if (preset === 'editorial') {
      return tile === 0
        ? 'sm:col-span-2 sm:row-span-2'
        : tile === 3
          ? 'sm:col-span-2'
          : '';
    }
    return tile === 2
      ? 'sm:col-span-3'
      : '';
  };

  return (
    <DemoShell
      title="Bento Grid Arranger"
      subtitle="Switch layout compositions and tune tile gaps and corner curvature live."
      onReset={handleReset}
      stage={
        <div
          className="grid h-full min-h-80 w-full grid-cols-1 sm:grid-cols-3"
          style={{ gap: `${gap}px` }}
        >
          {[
            { title: 'Hero Feature', meta: 'Primary focus', bg: 'from-accent-violet/35 to-accent-indigo/18 border-accent-lavender/30' },
            { title: 'Live Metrics', meta: '99.8% smooth', bg: 'from-accent-electric/28 to-[#0c1228] border-accent-electric/30' },
            { title: 'Design System', meta: '16 categories', bg: 'from-white/10 to-white/4 border-white/14' },
            { title: 'Open Source', meta: 'Free forever', bg: 'from-(--color-accent-peach)/24 to-[#140e24] border-(--color-accent-peach)/35' },
          ].map((tile, idx) => (
            <div
              key={tile.title}
              className={cn(
                'flex flex-col justify-between border bg-linear-to-br p-5 transition-all duration-300 hover:-translate-y-0.5',
                tile.bg,
                span(idx)
              )}
              style={{ borderRadius: `${radius}px` }}
            >
              <div className="flex items-center justify-between text-xs text-white/75">
                <span className="font-mono">0{idx + 1}</span>
                {idx === 0 && <Sparkles className="h-4 w-4 text-accent-lavender" aria-hidden="true" />}
              </div>
              <div className="mt-6">
                <h3 className="font-display text-base font-semibold text-white">{tile.title}</h3>
                <p className="mt-1 font-mono text-[0.7rem] text-(--color-text-secondary)">
                  {tile.meta}
                </p>
              </div>
            </div>
          ))}
        </div>
      }
      controls={
        <>
          <DemoSegmented
            label="Layout Preset"
            value={preset}
            onChange={setPreset}
            options={[
              { value: 'balanced', label: 'Balanced' },
              { value: 'editorial', label: 'Editorial' },
              { value: 'spotlight', label: 'Spotlight' },
            ]}
          />
          <DemoSlider
            id="bento-gap"
            label="Grid Gap"
            value={gap}
            min={4}
            max={28}
            unit="px"
            onChange={setGap}
          />
          <DemoSlider
            id="bento-radius"
            label="Tile Radius"
            value={radius}
            min={4}
            max={32}
            unit="px"
            onChange={setRadius}
          />
        </>
      }
    />
  );
}
