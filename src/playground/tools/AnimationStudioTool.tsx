import { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { Button } from '../../components/ui';
import { DemoSegmented, DemoSlider } from '../../demos/DemoControls';
import { useLocalState } from '../../hooks/useLocalState';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { StudioSelectField, StudioShell } from '../StudioShell';

type AnimName = 'fade' | 'slide' | 'scale' | 'rotate' | 'bounce' | 'pulse';

interface AnimationState {
  name: AnimName;
  duration: number;
  delay: number;
  easing: string;
  iterations: string;
  direction: string;
}

const KEYFRAMES_CSS: Record<AnimName, string> = {
  fade: `@keyframes pg-fade {
  from { opacity: 0.12; }
  to { opacity: 1; }
}`,
  slide: `@keyframes pg-slide {
  from { transform: translateX(-48px); opacity: 0.4; }
  to { transform: translateX(48px); opacity: 1; }
}`,
  scale: `@keyframes pg-scale {
  from { transform: scale(0.72); }
  to { transform: scale(1.18); }
}`,
  rotate: `@keyframes pg-rotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}`,
  bounce: `@keyframes pg-bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-38px); }
}`,
  pulse: `@keyframes pg-pulse {
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.16); opacity: 0.65; }
}`,
};

const DEFAULT_ANIM: AnimationState = {
  name: 'bounce',
  duration: 1.4,
  delay: 0,
  easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
  iterations: 'infinite',
  direction: 'normal',
};

export function AnimationStudioTool() {
  const [state, setState] = useLocalState<AnimationState>('uiverse-pg-anim', DEFAULT_ANIM);
  const [playing, setPlaying] = useState(true);
  const [replayKey, setReplayKey] = useState(0);
  const reduced = useReducedMotion();

  const animShorthand = `pg-${state.name} ${state.duration}s ${state.easing} ${state.delay}s ${state.iterations} ${state.direction}`;
  const generatedCss = `${KEYFRAMES_CSS[state.name]}

.animated-element {
  animation: ${animShorthand};
}`;

  const update = <K extends keyof AnimationState>(key: K, val: AnimationState[K]) =>
    setState((prev) => ({ ...prev, [key]: val }));

  const handleReplay = () => {
    setPlaying(true);
    setReplayKey((k) => k + 1);
  };

  return (
    <StudioShell
      title="Animation Studio"
      code={generatedCss}
      codeLabel="CSS Keyframes"
      onReset={() => {
        setState(DEFAULT_ANIM);
        setPlaying(true);
        setReplayKey((k) => k + 1);
      }}
      onReplay={handleReplay}
      toolSlug="animation-studio"
      currentState={state}
      defaultState={DEFAULT_ANIM}
      onLoadState={(data) => {
        setState(data as unknown as AnimationState);
        setPlaying(true);
        setReplayKey((k) => k + 1);
      }}
      extraActions={
        <Button
          size="sm"
          variant="ghost"
          onClick={() => setPlaying((p) => !p)}
          leftIcon={playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          className="h-8 px-2.5 text-xs"
        >
          {playing ? 'Pause' : 'Play'}
        </Button>
      }
      preview={
        <div className="flex flex-col items-center justify-center gap-6">
          <div
            key={`${state.name}-${replayKey}`}
            className="flex h-24 w-24 items-center justify-center rounded-2xl border border-accent-lavender/45 bg-linear-to-br from-accent-violet via-accent-indigo to-accent-electric font-display text-sm font-bold text-white shadow-(--shadow-glow-purple)"
            style={{
              animation: reduced ? 'none' : animShorthand,
              animationPlayState: playing ? 'running' : 'paused',
            }}
          >
            {state.name}
          </div>
          <p className="font-mono text-[0.7rem] text-(--color-text-muted)">
            {playing && !reduced ? 'Playing live' : reduced ? 'Reduced motion active' : 'Paused'} · {state.duration}s
          </p>
        </div>
      }
      controls={
        <>
          <DemoSegmented
            label="Animation Type"
            value={state.name}
            onChange={(v) => {
              update('name', v);
              setReplayKey((k) => k + 1);
            }}
            options={[
              { value: 'fade', label: 'Fade' },
              { value: 'slide', label: 'Slide' },
              { value: 'scale', label: 'Scale' },
              { value: 'rotate', label: 'Rotate' },
              { value: 'bounce', label: 'Bounce' },
              { value: 'pulse', label: 'Pulse' },
            ]}
          />
          <DemoSlider
            id="pg-anim-dur"
            label="Duration"
            value={state.duration}
            min={0.3}
            max={4}
            step={0.1}
            unit="s"
            onChange={(v) => update('duration', v)}
          />
          <DemoSlider
            id="pg-anim-delay"
            label="Delay"
            value={state.delay}
            min={0}
            max={2}
            step={0.1}
            unit="s"
            onChange={(v) => update('delay', v)}
          />
          <StudioSelectField
            id="pg-anim-ease"
            label="Easing Function"
            value={state.easing}
            onChange={(v) => update('easing', v)}
            options={[
              { value: 'cubic-bezier(0.22, 1, 0.36, 1)', label: 'Smooth Out' },
              { value: 'ease', label: 'Ease' },
              { value: 'ease-in-out', label: 'Ease In-Out' },
              { value: 'linear', label: 'Linear' },
              { value: 'cubic-bezier(0.34, 1.56, 0.64, 1)', label: 'Spring Overshoot' },
            ]}
          />
          <DemoSegmented
            label="Iteration Count"
            value={state.iterations}
            onChange={(v) => {
              update('iterations', v);
              setReplayKey((k) => k + 1);
            }}
            options={[
              { value: '1', label: '1' },
              { value: '2', label: '2' },
              { value: '3', label: '3' },
              { value: 'infinite', label: 'Infinite' },
            ]}
          />
          <StudioSelectField
            id="pg-anim-dir"
            label="Direction"
            value={state.direction}
            onChange={(v) => update('direction', v)}
            options={[
              { value: 'normal', label: 'Normal' },
              { value: 'reverse', label: 'Reverse' },
              { value: 'alternate', label: 'Alternate' },
              { value: 'alternate-reverse', label: 'Alternate Reverse' },
            ]}
          />
        </>
      }
    />
  );
}
