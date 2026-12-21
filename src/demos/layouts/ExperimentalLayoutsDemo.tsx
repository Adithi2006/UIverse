import { useState } from 'react';
import { cn } from '../../utils/cn';
import { DemoSegmented, DemoShell, DemoSwitch } from '../DemoControls';

type ExpLayout = 'diagonal' | 'overlap' | 'rail';

export function ExperimentalLayoutsDemo() {
  const [layout, setLayout] = useState<ExpLayout>('diagonal');
  const [glowOn, setGlowOn] = useState(true);

  const handleReset = () => {
    setLayout('diagonal');
    setGlowOn(true);
  };

  return (
    <DemoShell
      title="Avant-Garde Editorial Canvas"
      subtitle="Explore asymmetrical framing, clip-path diagonals, overlapping typography, and vertical side rails."
      onReset={handleReset}
      stageClassName="p-0 sm:p-0 overflow-hidden"
      stage={
        <div className="relative flex h-96 w-full items-center justify-center overflow-hidden bg-[#070517] p-6">
          {layout === 'diagonal' && (
            <>
              <div
                aria-hidden="true"
                className={cn(
                  'absolute inset-0 transition-opacity duration-500',
                  glowOn ? 'opacity-100' : 'opacity-45'
                )}
                style={{
                  backgroundImage:
                    'linear-gradient(135deg, rgba(139,92,246,0.58) 0%, rgba(56,189,248,0.28) 100%)',
                  clipPath: 'polygon(0 0, 68% 0, 38% 100%, 0 100%)',
                }}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-6 top-2 font-display text-8xl font-bold text-white/10 sm:text-9xl"
              >
                16
              </span>
              <div className="relative z-10 max-w-md text-left">
                <span className="inline-block -rotate-2 border border-(--color-accent-peach)/70 bg-[#05050a]/85 px-3 py-1 font-mono text-[0.68rem] tracking-widest text-(--color-accent-peach) uppercase">
                  Diagonal Split
                </span>
                <h3 className="mt-4 font-display text-4xl font-bold leading-none text-white sm:text-5xl">
                  Break Symmetry.
                </h3>
              </div>
            </>
          )}

          {layout === 'overlap' && (
            <div className="relative flex w-full max-w-md items-center justify-center">
              <div
                aria-hidden="true"
                className={cn(
                  'h-56 w-56 rounded-2xl border border-accent-lavender/35 bg-linear-to-br from-accent-violet/45 to-accent-blue/35 transition-transform duration-500 hover:rotate-3',
                  glowOn && 'shadow-(--shadow-glow-purple)'
                )}
              />
              <div className="absolute -bottom-4 -left-2 rounded-xl border border-white/20 bg-[#05050a]/85 px-5 py-4 backdrop-blur-xl sm:-left-8">
                <p className="font-mono text-[0.68rem] text-accent-electric uppercase">Layer 02</p>
                <h3 className="font-display text-2xl font-bold text-white">Depth Overlap</h3>
              </div>
              <span className="absolute -right-2 -top-4 rounded-full border border-(--color-accent-peach)/50 bg-[#0b0818] px-3 py-1 font-mono text-[0.65rem] text-(--color-accent-peach)">
                z-index art
              </span>
            </div>
          )}

          {layout === 'rail' && (
            <div className="flex h-full w-full items-stretch gap-6">
              <aside className="flex flex-col items-center justify-between border-r border-white/15 pr-4 font-mono text-[0.68rem] tracking-[0.26em] text-accent-lavender uppercase">
                <span className="[writing-mode:vertical-rl]">Editorial</span>
                <span>04 / 16</span>
              </aside>
              <div className="flex flex-1 flex-col justify-center">
                <h3
                  className={cn(
                    'font-display text-4xl font-bold tracking-tight sm:text-5xl',
                    glowOn ? 'text-brand-gradient' : 'text-white'
                  )}
                >
                  Vertical Rail Framing.
                </h3>
                <p className="mt-3 max-w-sm text-sm text-(--color-text-secondary)">
                  Rotated margin rails anchor wide editorial compositions with magazine
                  precision.
                </p>
              </div>
            </div>
          )}
        </div>
      }
      controls={
        <>
          <DemoSegmented
            label="Composition"
            value={layout}
            onChange={setLayout}
            options={[
              { value: 'diagonal', label: 'Diagonal Split' },
              { value: 'overlap', label: 'Layered Collage' },
              { value: 'rail', label: 'Vertical Rail' },
            ]}
          />
          <DemoSwitch
            id="exp-glow"
            label="Atmospheric Accent Glow"
            checked={glowOn}
            onChange={setGlowOn}
          />
        </>
      }
    />
  );
}
