import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { DemoShell, DemoSlider, DemoSwatches, DemoSwitch } from '../DemoControls';

const BACKGROUNDS = [
  {
    value: 'aurora',
    label: 'Violet Aurora',
    color: 'linear-gradient(135deg, #4c1d95, #2563eb)',
    bg: 'radial-gradient(60% 70% at 22% 24%, rgba(168,85,247,0.85), transparent 65%), radial-gradient(55% 65% at 78% 76%, rgba(56,189,248,0.8), transparent 65%), #060814',
  },
  {
    value: 'sunset',
    label: 'Peach Dusk',
    color: 'linear-gradient(135deg, #a855f7, #f6b392)',
    bg: 'radial-gradient(65% 70% at 25% 75%, rgba(246,179,146,0.82), transparent 62%), radial-gradient(60% 65% at 75% 22%, rgba(168,85,247,0.85), transparent 62%), #090616',
  },
  {
    value: 'nebula',
    label: 'Cyber Electric',
    color: 'linear-gradient(135deg, #06b6d4, #6366f1)',
    bg: 'radial-gradient(60% 65% at 20% 50%, rgba(34,211,238,0.75), transparent 62%), radial-gradient(60% 65% at 82% 42%, rgba(99,102,241,0.88), transparent 64%), #040714',
  },
];

const INITIAL = {
  blur: 18,
  opacity: 14,
  border: 28,
  bgId: 'aurora',
  showOrbs: true,
};

export function GlassmorphismDemo() {
  const [blur, setBlur] = useState(INITIAL.blur);
  const [opacity, setOpacity] = useState(INITIAL.opacity);
  const [border, setBorder] = useState(INITIAL.border);
  const [bgId, setBgId] = useState(INITIAL.bgId);
  const [showOrbs, setShowOrbs] = useState(INITIAL.showOrbs);

  const activeBg = BACKGROUNDS.find((b) => b.value === bgId) ?? BACKGROUNDS[0];

  const handleReset = () => {
    setBlur(INITIAL.blur);
    setOpacity(INITIAL.opacity);
    setBorder(INITIAL.border);
    setBgId(INITIAL.bgId);
    setShowOrbs(INITIAL.showOrbs);
  };

  return (
    <DemoShell
      title="Glass Surface Studio"
      subtitle="Adjust backdrop blur, surface transparency, border intensity, and background mood."
      onReset={handleReset}
      stageClassName="flex items-center justify-center overflow-hidden"
      stage={
        <div
          className="relative flex h-full min-h-80 w-full items-center justify-center overflow-hidden rounded-xl border border-white/10 p-6 transition-all duration-500"
          style={{ background: activeBg.bg }}
        >
          {showOrbs && (
            <>
              <div
                aria-hidden="true"
                className="anim-aurora pointer-events-none absolute -left-8 top-8 h-40 w-40 rounded-full bg-accent-violet/65 blur-2xl"
              />
              <div
                aria-hidden="true"
                className="anim-aurora pointer-events-none absolute -bottom-10 right-6 h-44 w-44 rounded-full bg-accent-electric/55 blur-2xl"
                style={{ animationDelay: '-4s' }}
              />
            </>
          )}

          <div
            className="relative z-10 w-full max-w-sm rounded-2xl p-6 text-white shadow-2xl transition-all duration-200 hover:-translate-y-1 motion-reduce:transform-none"
            style={{
              backgroundColor: `rgba(255, 255, 255, ${opacity / 100})`,
              border: `1px solid rgba(255, 255, 255, ${border / 100})`,
              WebkitBackdropFilter: `blur(${blur}px) saturate(140%)`,
              backdropFilter: `blur(${blur}px) saturate(140%)`,
            }}
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/25 bg-white/12">
                <Sparkles className="h-5 w-5 text-white" aria-hidden="true" />
              </span>
              <span className="font-mono text-xs text-white/80">
                blur({blur}px)
              </span>
            </div>

            <h3 className="mt-5 font-display text-xl font-semibold tracking-tight">
              Frosted Glass Layer
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-white/85">
              Light passing behind this panel is softly diffused while crisp specular edges
              define its floating elevation.
            </p>

            <div className="mt-5 flex items-center justify-between border-t border-white/15 pt-3.5 font-mono text-[0.7rem] text-white/75">
              <span>alpha: {(opacity / 100).toFixed(2)}</span>
              <span>border: {(border / 100).toFixed(2)}</span>
            </div>
          </div>
        </div>
      }
      controls={
        <>
          <DemoSlider
            id="glass-blur"
            label="Backdrop Blur"
            value={blur}
            min={0}
            max={40}
            unit="px"
            onChange={setBlur}
          />
          <DemoSlider
            id="glass-opacity"
            label="Transparency Fill"
            value={opacity}
            min={2}
            max={45}
            unit="%"
            onChange={setOpacity}
          />
          <DemoSlider
            id="glass-border"
            label="Border Intensity"
            value={border}
            min={0}
            max={75}
            unit="%"
            onChange={setBorder}
          />
          <DemoSwatches
            label="Backdrop Palette"
            options={BACKGROUNDS}
            value={bgId}
            onChange={setBgId}
          />
          <DemoSwitch
            id="glass-orbs"
            label="Animated Ambient Orbs"
            checked={showOrbs}
            onChange={setShowOrbs}
          />
          <div className="mt-auto rounded-lg border border-white/10 bg-white/4 p-3 font-mono text-[0.7rem] leading-relaxed text-(--color-text-secondary)">
            <div>backdrop-filter: blur({blur}px);</div>
            <div>background: rgba(255,255,255,{(opacity / 100).toFixed(2)});</div>
            <div>border: 1px solid rgba(255,255,255,{(border / 100).toFixed(2)});</div>
          </div>
        </>
      }
    />
  );
}
