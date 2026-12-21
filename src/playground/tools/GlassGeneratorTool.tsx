import { DemoSlider } from '../../demos/DemoControls';
import { hexToRgbString, useLocalState } from '../../hooks/useLocalState';
import { StudioColorField, StudioShell } from '../StudioShell';

interface GlassState {
  bgColor: string;
  blur: number;
  transparency: number;
  borderOpacity: number;
  radius: number;
  shadowIntensity: number;
}

const DEFAULT_GLASS: GlassState = {
  bgColor: '#8b5cf6',
  blur: 18,
  transparency: 0.16,
  borderOpacity: 0.28,
  radius: 22,
  shadowIntensity: 0.42,
};

export function GlassGeneratorTool() {
  const [state, setState] = useLocalState<GlassState>('uiverse-pg-glass', DEFAULT_GLASS);
  const rgb = hexToRgbString(state.bgColor);

  const generatedCss = `.glass-card {
  background: rgba(${rgb}, ${state.transparency.toFixed(2)});
  backdrop-filter: blur(${state.blur}px) saturate(140%);
  -webkit-backdrop-filter: blur(${state.blur}px) saturate(140%);
  border-radius: ${state.radius}px;
  border: 1px solid rgba(255, 255, 255, ${state.borderOpacity.toFixed(2)});
  box-shadow: 0 24px 56px -12px rgba(0, 0, 0, ${state.shadowIntensity.toFixed(2)});
}`;

  const update = <K extends keyof GlassState>(key: K, val: GlassState[K]) =>
    setState((prev) => ({ ...prev, [key]: val }));

  return (
    <StudioShell
      title="Glass Generator"
      code={generatedCss}
      codeLabel="Generated CSS"
      onReset={() => setState(DEFAULT_GLASS)}
      toolSlug="glass-generator"
      currentState={state}
      defaultState={DEFAULT_GLASS}
      onLoadState={(data) => setState(data as unknown as GlassState)}
      previewClassName="p-0"
      preview={
        <div
          className="relative flex h-full min-h-88 w-full items-center justify-center overflow-hidden p-8"
          style={{
            background:
              'radial-gradient(60% 70% at 22% 24%, rgba(168,85,247,0.75), transparent 64%), radial-gradient(60% 65% at 78% 76%, rgba(56,189,248,0.72), transparent 64%), #05050a',
          }}
        >
          <div
            aria-hidden="true"
            className="anim-aurora pointer-events-none absolute left-10 top-10 h-36 w-36 rounded-full bg-accent-violet/70 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="anim-aurora pointer-events-none absolute bottom-10 right-10 h-40 w-40 rounded-full bg-accent-electric/65 blur-2xl"
            style={{ animationDelay: '-4s' }}
          />
          <div
            className="relative z-10 flex w-full max-w-xs flex-col gap-3 p-7 text-white transition-all duration-200"
            style={{
              background: `rgba(${rgb}, ${state.transparency})`,
              backdropFilter: `blur(${state.blur}px) saturate(140%)`,
              WebkitBackdropFilter: `blur(${state.blur}px) saturate(140%)`,
              borderRadius: `${state.radius}px`,
              border: `1px solid rgba(255, 255, 255, ${state.borderOpacity})`,
              boxShadow: `0 24px 56px -12px rgba(0, 0, 0, ${state.shadowIntensity})`,
            }}
          >
            <span className="font-mono text-[0.68rem] tracking-widest text-white/80 uppercase">
              Glass Card
            </span>
            <h3 className="font-display text-2xl font-bold tracking-tight">UIverse Glass</h3>
            <p className="text-xs leading-relaxed text-white/85">
              Live translucent surface updated immediately from your controls.
            </p>
          </div>
        </div>
      }
      controls={
        <>
          <StudioColorField
            id="pg-glass-color"
            label="Tint Color"
            value={state.bgColor}
            onChange={(v) => update('bgColor', v)}
          />
          <DemoSlider
            id="pg-glass-blur"
            label="Blur Intensity"
            value={state.blur}
            min={0}
            max={40}
            unit="px"
            onChange={(v) => update('blur', v)}
          />
          <DemoSlider
            id="pg-glass-alpha"
            label="Transparency"
            value={state.transparency}
            min={0}
            max={0.85}
            step={0.01}
            onChange={(v) => update('transparency', v)}
          />
          <DemoSlider
            id="pg-glass-border"
            label="Border Opacity"
            value={state.borderOpacity}
            min={0}
            max={0.9}
            step={0.01}
            onChange={(v) => update('borderOpacity', v)}
          />
          <DemoSlider
            id="pg-glass-radius"
            label="Border Radius"
            value={state.radius}
            min={0}
            max={48}
            unit="px"
            onChange={(v) => update('radius', v)}
          />
          <DemoSlider
            id="pg-glass-shadow"
            label="Shadow Intensity"
            value={state.shadowIntensity}
            min={0}
            max={0.9}
            step={0.02}
            onChange={(v) => update('shadowIntensity', v)}
          />
        </>
      }
    />
  );
}
