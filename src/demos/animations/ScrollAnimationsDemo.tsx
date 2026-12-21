import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { DemoSegmented, DemoShell, DemoSlider } from '../DemoControls';

type ScrollAnimMode = 'fade-up' | 'slide-left' | 'scale-in';

const CARDS = [
  { id: '01', title: 'Viewport Entry', desc: 'Reveals smoothly as elements cross the threshold.' },
  { id: '02', title: 'Stagger Rhythm', desc: 'Sequential delays guide eye flow down the list.' },
  { id: '03', title: 'Scale Focus', desc: 'Subtle expansion adds tactile polish to cards.' },
  { id: '04', title: 'Slide Glide', desc: 'Directional motion clarifies spatial grouping.' },
  { id: '05', title: 'GPU Transforms', desc: 'Animates only opacity and transform for 60fps.' },
  { id: '06', title: 'Reduced Motion', desc: 'Honors user OS accessibility preferences.' },
];

const INITIAL = {
  mode: 'fade-up' as ScrollAnimMode,
  staggerMs: 80,
};

export function ScrollAnimationsDemo() {
  const [mode, setMode] = useState<ScrollAnimMode>(INITIAL.mode);
  const [staggerMs, setStaggerMs] = useState(INITIAL.staggerMs);
  const [replayKey, setReplayKey] = useState(0);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const initialVariant =
    mode === 'fade-up'
      ? { opacity: 0, y: 28, x: 0, scale: 1 }
      : mode === 'slide-left'
        ? { opacity: 0, x: -34, y: 0, scale: 1 }
        : { opacity: 0, scale: 0.88, x: 0, y: 0 };

  const handleReplay = () => {
    if (scrollerRef.current) scrollerRef.current.scrollTop = 0;
    setReplayKey((k) => k + 1);
  };

  const handleReset = () => {
    setMode(INITIAL.mode);
    setStaggerMs(INITIAL.staggerMs);
    handleReplay();
  };

  return (
    <DemoShell
      title="Scroll Reveal Timeline"
      subtitle="Scroll inside the stage to watch staggered cards reveal, or switch styles and Replay."
      onReset={handleReset}
      onReplay={handleReplay}
      stageClassName="p-0 sm:p-0"
      stage={
        <div
          key={`${mode}-${replayKey}`}
          ref={scrollerRef}
          className="h-96 w-full overflow-y-auto bg-[#060814] p-5 sm:p-6"
        >
          <p className="mb-4 font-mono text-[0.7rem] tracking-widest text-accent-electric uppercase">
            Scroll down inside this frame ↓
          </p>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {CARDS.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={reduced ? false : initialVariant}
                whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                viewport={{ root: scrollerRef, once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: reduced ? 0 : (idx % 2) * (staggerMs / 1000),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="rounded-xl border border-accent-lavender/20 bg-linear-to-br from-accent-purple/14 to-[#0b0e1e] p-5"
              >
                <span className="font-mono text-xs text-accent-lavender">{item.id}</span>
                <h3 className="mt-2 font-display text-base font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-(--color-text-secondary)">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="mt-6 rounded-xl border border-white/10 bg-white/4 p-4 text-center font-mono text-xs text-(--color-text-muted)">
            End of scroll timeline · Press Replay to re-run reveals
          </div>
        </div>
      }
      controls={
        <>
          <DemoSegmented
            label="Entrance Effect"
            value={mode}
            onChange={(next) => {
              setMode(next);
              handleReplay();
            }}
            options={[
              { value: 'fade-up', label: 'Fade Up' },
              { value: 'slide-left', label: 'Slide In' },
              { value: 'scale-in', label: 'Scale' },
            ]}
          />
          <DemoSlider
            id="scroll-stagger"
            label="Stagger Delay"
            value={staggerMs}
            min={0}
            max={250}
            step={10}
            unit="ms"
            onChange={setStaggerMs}
          />
        </>
      }
    />
  );
}
