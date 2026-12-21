import { useState } from 'react';
import { motion } from 'motion/react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { DemoSegmented, DemoShell, DemoSlider } from '../DemoControls';

type KineticMode = 'reveal' | 'wave' | 'marquee';

const INITIAL = {
  mode: 'reveal' as KineticMode,
  text: 'UIverse Motion',
  speed: 100,
};

export function KineticTypographyDemo() {
  const [mode, setMode] = useState<KineticMode>(INITIAL.mode);
  const [text, setText] = useState(INITIAL.text);
  const [speed, setSpeed] = useState(INITIAL.speed);
  const [replayKey, setReplayKey] = useState(0);
  const reduced = useReducedMotion();

  const safeText = text.trim() || 'UIverse Motion';
  const letters = Array.from(safeText);
  const durScale = 100 / Math.max(40, speed);

  const handleReset = () => {
    setMode(INITIAL.mode);
    setText(INITIAL.text);
    setSpeed(INITIAL.speed);
    setReplayKey((k) => k + 1);
  };

  return (
    <DemoShell
      title="Kinetic Type Stage"
      subtitle="Switch animation modes, edit the phrase live, tune playback speed, or hit Replay."
      onReset={handleReset}
      onReplay={() => setReplayKey((k) => k + 1)}
      stageClassName="flex items-center justify-center overflow-hidden"
      stage={
        <div
          key={`${mode}-${replayKey}`}
          className="relative flex h-full min-h-80 w-full items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#070615] px-4"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(139,92,246,0.22),transparent_65%)]"
          />

          {mode === 'marquee' ? (
            <div className="relative flex w-full -rotate-2 flex-col gap-3 overflow-hidden">
              <div
                className="flex w-max gap-8 font-display text-4xl font-bold tracking-tight whitespace-nowrap text-white sm:text-5xl"
                style={{
                  animation: reduced
                    ? 'none'
                    : `kinetic-marquee ${10 * durScale}s linear infinite`,
                }}
              >
                {Array.from({ length: 6 }).map((_, idx) => (
                  <span key={idx}>
                    {safeText} <span className="text-accent-lavender">✦</span>
                  </span>
                ))}
              </div>
              <div
                className="flex w-max gap-8 font-display text-4xl font-bold tracking-tight whitespace-nowrap text-brand-gradient sm:text-5xl"
                style={{
                  animation: reduced
                    ? 'none'
                    : `kinetic-marquee-reverse ${12 * durScale}s linear infinite`,
                }}
              >
                {Array.from({ length: 6 }).map((_, idx) => (
                  <span key={idx}>
                    {safeText} <span className="text-accent-electric">◆</span>
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <h3 className="relative z-10 flex flex-wrap justify-center font-display text-4xl font-bold tracking-tight sm:text-6xl">
              {letters.map((char, idx) => {
                if (mode === 'reveal') {
                  return (
                    <span key={`${idx}-${char}`} className="inline-block overflow-hidden">
                      <motion.span
                        className="inline-block text-brand-gradient"
                        initial={reduced ? false : { y: '115%', opacity: 0 }}
                        animate={{ y: '0%', opacity: 1 }}
                        transition={{
                          duration: 0.55 * durScale,
                          delay: reduced ? 0 : idx * 0.045 * durScale,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      >
                        {char === ' ' ? '\u00A0' : char}
                      </motion.span>
                    </span>
                  );
                }

                return (
                  <motion.span
                    key={`${idx}-${char}`}
                    className="inline-block text-white"
                    animate={
                      reduced
                        ? undefined
                        : {
                            y: [0, -16, 0],
                            color: ['#f8fafc', '#c4b5fd', '#38bdf8', '#f8fafc'],
                          }
                    }
                    transition={{
                      duration: 1.5 * durScale,
                      repeat: Infinity,
                      delay: idx * 0.08 * durScale,
                      ease: 'easeInOut',
                    }}
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </motion.span>
                );
              })}
            </h3>
          )}
        </div>
      }
      controls={
        <>
          <DemoSegmented
            label="Animation Style"
            value={mode}
            onChange={(next) => {
              setMode(next);
              setReplayKey((k) => k + 1);
            }}
            options={[
              { value: 'reveal', label: 'Masked Reveal' },
              { value: 'wave', label: 'Letter Wave' },
              { value: 'marquee', label: 'Marquee' },
            ]}
          />
          <div className="flex flex-col gap-2">
            <label
              htmlFor="kinetic-text"
              className="text-xs font-medium text-(--color-text-secondary)"
            >
              Display Text
            </label>
            <input
              id="kinetic-text"
              type="text"
              maxLength={24}
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-(--color-text-muted) focus:border-accent-lavender focus:outline-none"
            />
          </div>
          <DemoSlider
            id="kinetic-speed"
            label="Speed"
            value={speed}
            min={50}
            max={180}
            unit="%"
            onChange={setSpeed}
          />
        </>
      }
    />
  );
}
