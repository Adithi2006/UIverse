import { useEffect, useRef } from 'react';
import { DemoSegmented, DemoSlider } from '../../demos/DemoControls';
import { useLocalState } from '../../hooks/useLocalState';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { StudioColorField, StudioShell } from '../StudioShell';

type BgType = 'solid' | 'gradient' | 'particles' | 'pattern';

interface BgState {
  type: BgType;
  colorA: string;
  colorB: string;
  angle: number;
  particleDensity: number;
  particleSpeed: number;
  particleSize: number;
  patternOpacity: number;
}

const DEFAULT_BG: BgState = {
  type: 'particles',
  colorA: '#080b1c',
  colorB: '#6d28d9',
  angle: 135,
  particleDensity: 55,
  particleSpeed: 0.9,
  particleSize: 2.8,
  patternOpacity: 0.25,
};

function ParticleBgCanvas({ state }: { state: BgState }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let w = 0;
    let h = 0;
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(200, Math.floor(r.width));
      h = Math.max(200, Math.floor(r.height));
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const dots = Array.from({ length: state.particleDensity }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 1.4,
      vy: (Math.random() - 0.5) * 1.4,
      r: state.particleSize * (0.55 + Math.random() * 0.7),
      c: Math.random() > 0.45 ? state.colorB : '#38bdf8',
    }));

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const d of dots) {
        if (!reduced) {
          d.x += d.vx * state.particleSpeed;
          d.y += d.vy * state.particleSpeed;
          if (d.x < 0 || d.x > w) d.vx *= -1;
          if (d.y < 0 || d.y > h) d.vy *= -1;
        }
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = d.c;
        ctx.shadowColor = d.c;
        ctx.shadowBlur = 10;
        ctx.fill();
      }
      if (!reduced) rafId = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      ro.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [state.colorB, state.particleDensity, state.particleSize, state.particleSpeed, reduced]);

  return <canvas ref={ref} className="absolute inset-0 h-full w-full" />;
}

export function BackgroundStudioTool() {
  const [state, setState] = useLocalState<BgState>('uiverse-pg-bg', DEFAULT_BG);

  const update = <K extends keyof BgState>(key: K, val: BgState[K]) =>
    setState((prev) => ({ ...prev, [key]: val }));

  const generatedCode =
    state.type === 'solid'
      ? `.custom-bg {\n  background-color: ${state.colorA};\n}`
      : state.type === 'gradient'
        ? `.custom-bg {\n  background: linear-gradient(${state.angle}deg, ${state.colorA}, ${state.colorB});\n}`
        : state.type === 'pattern'
          ? `.custom-bg {\n  background-color: ${state.colorA};\n  background-image:\n    linear-gradient(rgba(196, 181, 253, ${state.patternOpacity.toFixed(2)}) 1px, transparent 1px),\n    linear-gradient(90deg, rgba(196, 181, 253, ${state.patternOpacity.toFixed(2)}) 1px, transparent 1px);\n  background-size: 32px 32px;\n}`
          : `// Animated particle canvas (plain CSS cannot reproduce this effect)
const config = {
  background: "${state.colorA}",
  accentColor: "${state.colorB}",
  density: ${state.particleDensity},
  speed: ${state.particleSpeed.toFixed(1)},
  size: ${state.particleSize.toFixed(1)},
};

const dots = Array.from({ length: config.density }, () => ({
  x: Math.random() * canvas.width,
  y: Math.random() * canvas.height,
  vx: (Math.random() - 0.5) * 1.4,
  vy: (Math.random() - 0.5) * 1.4,
}));

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const d of dots) {
    d.x += d.vx * config.speed;
    d.y += d.vy * config.speed;
    if (d.x < 0 || d.x > canvas.width) d.vx *= -1;
    if (d.y < 0 || d.y > canvas.height) d.vy *= -1;
    ctx.beginPath();
    ctx.arc(d.x, d.y, config.size, 0, Math.PI * 2);
    ctx.fillStyle = config.accentColor;
    ctx.fill();
  }
  requestAnimationFrame(animate);
}`;

  const previewStyle =
    state.type === 'solid'
      ? { backgroundColor: state.colorA }
      : state.type === 'gradient'
        ? { backgroundImage: `linear-gradient(${state.angle}deg, ${state.colorA}, ${state.colorB})` }
        : state.type === 'pattern'
          ? {
              backgroundColor: state.colorA,
              backgroundImage: `linear-gradient(rgba(196, 181, 253, ${state.patternOpacity}) 1px, transparent 1px), linear-gradient(90deg, rgba(196, 181, 253, ${state.patternOpacity}) 1px, transparent 1px)`,
              backgroundSize: '32px 32px',
            }
          : { backgroundColor: state.colorA };

  return (
    <StudioShell
      title="Background Studio"
      code={generatedCode}
      codeLabel={state.type === 'particles' ? 'Canvas JS Snippet' : 'Generated CSS'}
      onReset={() => setState(DEFAULT_BG)}
      toolSlug="background-studio"
      currentState={state}
      defaultState={DEFAULT_BG}
      onLoadState={(data) => setState(data as unknown as BgState)}
      previewClassName="p-0"
      preview={
        <div
          className="relative flex h-full min-h-88 w-full items-center justify-center overflow-hidden"
          style={previewStyle}
        >
          {state.type === 'particles' && <ParticleBgCanvas state={state} />}
          <div className="relative z-10 rounded-xl border border-white/20 bg-black/40 px-5 py-3 text-center backdrop-blur-md">
            <p className="font-mono text-[0.68rem] tracking-widest text-accent-lavender uppercase">
              {state.type} backdrop
            </p>
            <p className="mt-1 font-display text-lg font-semibold text-white">
              Live Atmosphere Preview
            </p>
          </div>
        </div>
      }
      controls={
        <>
          <DemoSegmented
            label="Background Type"
            value={state.type}
            onChange={(v) => update('type', v)}
            options={[
              { value: 'solid', label: 'Solid' },
              { value: 'gradient', label: 'Gradient' },
              { value: 'particles', label: 'Particles' },
              { value: 'pattern', label: 'Pattern' },
            ]}
          />
          <StudioColorField
            id="pg-bg-a"
            label="Base Color"
            value={state.colorA}
            onChange={(v) => update('colorA', v)}
          />
          {state.type !== 'solid' && (
            <StudioColorField
              id="pg-bg-b"
              label={state.type === 'particles' ? 'Particle Accent' : 'Secondary Color'}
              value={state.colorB}
              onChange={(v) => update('colorB', v)}
            />
          )}
          {state.type === 'gradient' && (
            <DemoSlider
              id="pg-bg-angle"
              label="Gradient Angle"
              value={state.angle}
              min={0}
              max={360}
              unit="°"
              onChange={(v) => update('angle', v)}
            />
          )}
          {state.type === 'pattern' && (
            <DemoSlider
              id="pg-bg-pat"
              label="Pattern Opacity"
              value={state.patternOpacity}
              min={0.05}
              max={0.75}
              step={0.05}
              onChange={(v) => update('patternOpacity', v)}
            />
          )}
          {state.type === 'particles' && (
            <>
              <DemoSlider
                id="pg-bg-den"
                label="Particle Density"
                value={state.particleDensity}
                min={15}
                max={110}
                onChange={(v) => update('particleDensity', v)}
              />
              <DemoSlider
                id="pg-bg-spd"
                label="Particle Speed"
                value={state.particleSpeed}
                min={0.2}
                max={2.4}
                step={0.1}
                unit="x"
                onChange={(v) => update('particleSpeed', v)}
              />
              <DemoSlider
                id="pg-bg-size"
                label="Particle Size"
                value={state.particleSize}
                min={1.2}
                max={6}
                step={0.2}
                unit="px"
                onChange={(v) => update('particleSize', v)}
              />
            </>
          )}
        </>
      }
    />
  );
}
