import { Plus, Trash2 } from 'lucide-react';
import { Button } from '../../components/ui';
import { DemoSegmented, DemoSlider } from '../../demos/DemoControls';
import { useLocalState } from '../../hooks/useLocalState';
import { StudioSelectField, StudioShell } from '../StudioShell';

type GradientType = 'linear' | 'radial' | 'conic';

interface GradientStop {
  id: string;
  color: string;
  position: number;
}

interface GradientState {
  type: GradientType;
  angle: number;
  radialPos: string;
  stops: GradientStop[];
}

const DEFAULT_GRADIENT: GradientState = {
  type: 'linear',
  angle: 135,
  radialPos: 'center',
  stops: [
    { id: 's1', color: '#7c3aed', position: 0 },
    { id: 's2', color: '#6366f1', position: 50 },
    { id: 's3', color: '#38bdf8', position: 100 },
  ],
};

export function GradientStudioTool() {
  const [state, setState] = useLocalState<GradientState>('uiverse-pg-gradient', DEFAULT_GRADIENT);

  const stopsStr = state.stops
    .slice()
    .sort((a, b) => a.position - b.position)
    .map((s) => `${s.color} ${s.position}%`)
    .join(', ');

  const backgroundValue =
    state.type === 'linear'
      ? `linear-gradient(${state.angle}deg, ${stopsStr})`
      : state.type === 'radial'
        ? `radial-gradient(circle at ${state.radialPos}, ${stopsStr})`
        : `conic-gradient(from ${state.angle}deg at center, ${stopsStr})`;

  const generatedCss = `.gradient-surface {
  background: ${backgroundValue};
}`;

  const addStop = () => {
    if (state.stops.length >= 5) return;
    setState((prev) => ({
      ...prev,
      stops: [
        ...prev.stops,
        { id: `s-${Date.now()}`, color: '#f6b392', position: 75 },
      ],
    }));
  };

  const removeStop = (id: string) => {
    if (state.stops.length <= 2) return;
    setState((prev) => ({
      ...prev,
      stops: prev.stops.filter((s) => s.id !== id),
    }));
  };

  const updateStop = (id: string, patch: Partial<GradientStop>) => {
    setState((prev) => ({
      ...prev,
      stops: prev.stops.map((s) => (s.id === id ? { ...s, ...patch } : s)),
    }));
  };

  return (
    <StudioShell
      title="Gradient Studio"
      code={generatedCss}
      codeLabel="Generated CSS"
      onReset={() => setState(DEFAULT_GRADIENT)}
      toolSlug="gradient-studio"
      currentState={state}
      defaultState={DEFAULT_GRADIENT}
      onLoadState={(data) => setState(data as unknown as GradientState)}
      previewClassName="p-0"
      preview={
        <div
          className="flex h-full min-h-88 w-full items-end p-6 transition-all duration-300"
          style={{ background: backgroundValue }}
        >
          <div className="rounded-lg border border-white/25 bg-black/35 px-3.5 py-2 font-mono text-xs text-white backdrop-blur-md">
            {state.type.toUpperCase()} · {state.type === 'radial' ? state.radialPos : `${state.angle}°`} · {state.stops.length} stops
          </div>
        </div>
      }
      controls={
        <>
          <DemoSegmented
            label="Gradient Type"
            value={state.type}
            onChange={(type) => setState((prev) => ({ ...prev, type }))}
            options={[
              { value: 'linear', label: 'Linear' },
              { value: 'radial', label: 'Radial' },
              { value: 'conic', label: 'Conic' },
            ]}
          />

          {state.type === 'radial' ? (
            <StudioSelectField
              id="pg-grad-pos"
              label="Focal Direction"
              value={state.radialPos}
              onChange={(radialPos) => setState((prev) => ({ ...prev, radialPos }))}
              options={[
                { value: 'center', label: 'Center' },
                { value: 'top left', label: 'Top Left' },
                { value: 'top right', label: 'Top Right' },
                { value: 'bottom left', label: 'Bottom Left' },
                { value: 'bottom right', label: 'Bottom Right' },
              ]}
            />
          ) : (
            <div className="flex flex-col gap-2">
              <DemoSlider
                id="pg-grad-angle"
                label="Angle"
                value={state.angle}
                min={0}
                max={360}
                unit="°"
                onChange={(angle) => setState((prev) => ({ ...prev, angle }))}
              />
              <div className="flex flex-wrap gap-1.5">
                {[0, 45, 90, 135, 180, 270].map((a) => (
                  <button
                    key={a}
                    type="button"
                    onClick={() => setState((prev) => ({ ...prev, angle: a }))}
                    className="cursor-pointer rounded border border-white/12 bg-white/4 px-2 py-0.5 font-mono text-[0.68rem] text-(--color-text-secondary) hover:border-accent-lavender/50 hover:text-white"
                  >
                    {a}°
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-(--color-text-secondary)">
                Color Stops ({state.stops.length}/5)
              </span>
              <Button
                size="sm"
                variant="secondary"
                disabled={state.stops.length >= 5}
                onClick={addStop}
                leftIcon={<Plus className="h-3.5 w-3.5" />}
                className="h-7 px-2.5 text-[0.7rem]"
              >
                Add
              </Button>
            </div>

            {state.stops.map((stop, idx) => (
              <div
                key={stop.id}
                className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/4 p-2"
              >
                <input
                  type="color"
                  aria-label={`Color stop ${idx + 1}`}
                  value={stop.color}
                  onChange={(e) => updateStop(stop.id, { color: e.target.value })}
                  className="h-7 w-8 shrink-0 cursor-pointer rounded border-0 bg-transparent p-0"
                />
                <input
                  type="range"
                  aria-label={`Stop ${idx + 1} position`}
                  min={0}
                  max={100}
                  value={stop.position}
                  onChange={(e) => updateStop(stop.id, { position: Number(e.target.value) })}
                  className="h-1.5 flex-1 cursor-pointer accent-violet-500"
                />
                <span className="w-8 text-right font-mono text-[0.68rem] text-white tabular-nums">
                  {stop.position}%
                </span>
                <button
                  type="button"
                  disabled={state.stops.length <= 2}
                  aria-label={`Remove stop ${idx + 1}`}
                  onClick={() => removeStop(stop.id)}
                  className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded text-(--color-text-muted) hover:bg-white/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        </>
      }
    />
  );
}
