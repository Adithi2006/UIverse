import { useRef } from 'react';
import { DemoSlider, DemoSwitch } from '../../demos/DemoControls';
import { hexToRgbString, useLocalState } from '../../hooks/useLocalState';
import { StudioColorField, StudioShell } from '../StudioShell';

interface ShadowState {
  h: number;
  v: number;
  blur: number;
  spread: number;
  color: string;
  opacity: number;
  inset: boolean;
}

const DEFAULT_SHADOW: ShadowState = {
  h: 0,
  v: 20,
  blur: 48,
  spread: -8,
  color: '#8b5cf6',
  opacity: 0.58,
  inset: false,
};

export function ShadowStudioTool() {
  const [state, setState] = useLocalState<ShadowState>('uiverse-pg-shadow', DEFAULT_SHADOW);
  const draggingRef = useRef(false);
  const rgb = hexToRgbString(state.color);

  const shadowValue = `${state.inset ? 'inset ' : ''}${state.h}px ${state.v}px ${state.blur}px ${state.spread}px rgba(${rgb}, ${state.opacity.toFixed(2)})`;
  const generatedCss = `.shadow-card {
  box-shadow: ${shadowValue};
}`;

  const update = <K extends keyof ShadowState>(key: K, val: ShadowState[K]) =>
    setState((prev) => ({ ...prev, [key]: val }));

  const updateFromPad = (clientX: number, clientY: number, el: HTMLDivElement) => {
    const r = el.getBoundingClientRect();
    const nx = Math.max(0, Math.min(1, (clientX - r.left) / r.width));
    const ny = Math.max(0, Math.min(1, (clientY - r.top) / r.height));
    setState((prev) => ({
      ...prev,
      h: Math.round((nx - 0.5) * 80),
      v: Math.round((ny - 0.5) * 80),
    }));
  };

  const padX = ((state.h / 80) + 0.5) * 100;
  const padY = ((state.v / 80) + 0.5) * 100;

  return (
    <StudioShell
      title="Shadow Studio"
      code={generatedCss}
      codeLabel="Generated CSS"
      onReset={() => setState(DEFAULT_SHADOW)}
      toolSlug="shadow-studio"
      currentState={state}
      defaultState={DEFAULT_SHADOW}
      onLoadState={(data) => setState(data as unknown as ShadowState)}
      preview={
        <div
          className="flex h-44 w-64 flex-col items-center justify-center rounded-2xl border border-white/15 bg-[#0f152e] text-center transition-shadow duration-150 sm:h-48 sm:w-72"
          style={{ boxShadow: shadowValue }}
        >
          <span className="font-mono text-[0.68rem] tracking-widest text-accent-lavender uppercase">
            {state.inset ? 'Inset Shadow' : 'Outer Shadow'}
          </span>
          <p className="mt-2 font-display text-xl font-semibold text-white">
            Elevation Preview
          </p>
          <p className="mt-1 font-mono text-[0.68rem] text-(--color-text-muted)">
            {state.h}px / {state.v}px / {state.blur}px
          </p>
        </div>
      }
      controls={
        <>
          {/* Tactile Light Position drag pad inspired by reference */}
          <div className="flex flex-col gap-2">
            <span className="text-xs font-medium text-(--color-text-secondary)">
              Shadow Position Pad
            </span>
            <div
              role="application"
              aria-label="Drag to reposition horizontal and vertical shadow offset"
              onPointerDown={(e) => {
                draggingRef.current = true;
                updateFromPad(e.clientX, e.clientY, e.currentTarget);
              }}
              onPointerMove={(e) => {
                if (!draggingRef.current) return;
                updateFromPad(e.clientX, e.clientY, e.currentTarget);
              }}
              onPointerUp={() => {
                draggingRef.current = false;
              }}
              onPointerLeave={() => {
                draggingRef.current = false;
              }}
              className="relative h-28 w-full cursor-crosshair touch-none rounded-xl border border-white/14 bg-[#070a18]"
              style={{
                backgroundImage:
                  'radial-gradient(rgba(148,163,184,0.22) 1px, transparent 1px)',
                backgroundSize: '14px 14px',
              }}
            >
              <div className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-white/10" />
              <div className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-white/10" />
              <span
                className="pointer-events-none absolute h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_14px_rgba(196,181,253,0.95)]"
                style={{ left: `${padX}%`, top: `${padY}%` }}
              />
            </div>
          </div>

          <DemoSlider
            id="pg-sh-h"
            label="Horizontal Offset"
            value={state.h}
            min={-40}
            max={40}
            unit="px"
            onChange={(v) => update('h', v)}
          />
          <DemoSlider
            id="pg-sh-v"
            label="Vertical Offset"
            value={state.v}
            min={-40}
            max={40}
            unit="px"
            onChange={(v) => update('v', v)}
          />
          <DemoSlider
            id="pg-sh-blur"
            label="Blur Radius"
            value={state.blur}
            min={0}
            max={100}
            unit="px"
            onChange={(v) => update('blur', v)}
          />
          <DemoSlider
            id="pg-sh-spread"
            label="Spread Radius"
            value={state.spread}
            min={-30}
            max={40}
            unit="px"
            onChange={(v) => update('spread', v)}
          />
          <StudioColorField
            id="pg-sh-color"
            label="Shadow Color"
            value={state.color}
            onChange={(v) => update('color', v)}
          />
          <DemoSlider
            id="pg-sh-opacity"
            label="Shadow Opacity"
            value={state.opacity}
            min={0}
            max={1}
            step={0.02}
            onChange={(v) => update('opacity', v)}
          />
          <DemoSwitch
            id="pg-sh-inset"
            label="Inset Shadow"
            checked={state.inset}
            onChange={(v) => update('inset', v)}
          />
        </>
      }
    />
  );
}
