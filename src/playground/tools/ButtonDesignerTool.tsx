import { useState } from 'react';
import { DemoSegmented, DemoSlider, DemoSwitch } from '../../demos/DemoControls';
import { hexToRgbString, useLocalState } from '../../hooks/useLocalState';
import { StudioColorField, StudioShell, StudioTextField } from '../StudioShell';

type HoverEffect = 'lift' | 'glow' | 'scale' | 'none';

interface ButtonState {
  text: string;
  bgColor: string;
  textColor: string;
  width: number;
  height: number;
  radius: number;
  borderWidth: number;
  fontSize: number;
  shadow: boolean;
  hoverEffect: HoverEffect;
}

const DEFAULT_BTN: ButtonState = {
  text: 'Launch Experience',
  bgColor: '#7c3aed',
  textColor: '#ffffff',
  width: 210,
  height: 50,
  radius: 999,
  borderWidth: 1,
  fontSize: 15,
  shadow: true,
  hoverEffect: 'lift',
};

export function ButtonDesignerTool() {
  const [state, setState] = useLocalState<ButtonState>('uiverse-pg-button', DEFAULT_BTN);
  const [hovered, setHovered] = useState(false);
  const rgb = hexToRgbString(state.bgColor);

  const hoverCss =
    state.hoverEffect === 'lift'
      ? '  transform: translateY(-2px);'
      : state.hoverEffect === 'scale'
        ? '  transform: scale(1.05);'
        : state.hoverEffect === 'glow'
          ? `  box-shadow: 0 0 32px rgba(${rgb}, 0.78);`
          : '  /* No transform on hover */';

  const generatedCss = `.custom-button {
  width: ${state.width}px;
  height: ${state.height}px;
  background-color: ${state.bgColor};
  color: ${state.textColor};
  border-radius: ${state.radius}px;
  border: ${state.borderWidth}px solid rgba(255, 255, 255, 0.24);
  font-size: ${state.fontSize}px;
  font-weight: 600;${
    state.shadow ? `\n  box-shadow: 0 14px 30px -8px rgba(${rgb}, 0.62);` : ''
  }
  cursor: pointer;
  transition: transform 180ms ease, box-shadow 220ms ease;
}

.custom-button:hover {
${hoverCss}
}`;

  const update = <K extends keyof ButtonState>(key: K, val: ButtonState[K]) =>
    setState((prev) => ({ ...prev, [key]: val }));

  const hoverStyle = hovered
    ? state.hoverEffect === 'lift'
      ? { transform: 'translateY(-3px)' }
      : state.hoverEffect === 'scale'
        ? { transform: 'scale(1.05)' }
        : state.hoverEffect === 'glow'
          ? { boxShadow: `0 0 36px rgba(${rgb}, 0.85)` }
          : {}
    : {};

  return (
    <StudioShell
      title="Button Designer"
      code={generatedCss}
      codeLabel="Generated CSS"
      onReset={() => setState(DEFAULT_BTN)}
      toolSlug="button-designer"
      currentState={state}
      defaultState={DEFAULT_BTN}
      onLoadState={(data) => setState(data as unknown as ButtonState)}
      preview={
        <div className="flex flex-col items-center gap-4">
          <button
            type="button"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            className="cursor-pointer font-semibold transition-all duration-200 active:scale-95"
            style={{
              width: `${state.width}px`,
              maxWidth: '100%',
              height: `${state.height}px`,
              backgroundColor: state.bgColor,
              color: state.textColor,
              borderRadius: `${state.radius}px`,
              border: `${state.borderWidth}px solid rgba(255,255,255,0.24)`,
              fontSize: `${state.fontSize}px`,
              boxShadow: state.shadow
                ? `0 14px 30px -8px rgba(${rgb}, 0.62)`
                : 'none',
              ...hoverStyle,
            }}
          >
            {state.text || 'Button'}
          </button>
          <span className="font-mono text-[0.7rem] text-(--color-text-muted)">
            Hover or click to test interaction
          </span>
        </div>
      }
      controls={
        <>
          <StudioTextField
            id="pg-btn-text"
            label="Button Text"
            value={state.text}
            maxLength={28}
            onChange={(v) => update('text', v)}
          />
          <div className="grid grid-cols-2 gap-3">
            <StudioColorField
              id="pg-btn-bg"
              label="Background"
              value={state.bgColor}
              onChange={(v) => update('bgColor', v)}
            />
            <StudioColorField
              id="pg-btn-color"
              label="Text Color"
              value={state.textColor}
              onChange={(v) => update('textColor', v)}
            />
          </div>
          <DemoSlider
            id="pg-btn-w"
            label="Width"
            value={state.width}
            min={100}
            max={300}
            unit="px"
            onChange={(v) => update('width', v)}
          />
          <DemoSlider
            id="pg-btn-h"
            label="Height"
            value={state.height}
            min={34}
            max={76}
            unit="px"
            onChange={(v) => update('height', v)}
          />
          <DemoSlider
            id="pg-btn-rad"
            label="Border Radius"
            value={state.radius}
            min={0}
            max={999}
            unit="px"
            onChange={(v) => update('radius', v)}
          />
          <DemoSlider
            id="pg-btn-bw"
            label="Border Thickness"
            value={state.borderWidth}
            min={0}
            max={6}
            unit="px"
            onChange={(v) => update('borderWidth', v)}
          />
          <DemoSlider
            id="pg-btn-fs"
            label="Font Size"
            value={state.fontSize}
            min={12}
            max={24}
            unit="px"
            onChange={(v) => update('fontSize', v)}
          />
          <DemoSegmented
            label="Hover Effect"
            value={state.hoverEffect}
            onChange={(v) => update('hoverEffect', v)}
            options={[
              { value: 'lift', label: 'Lift' },
              { value: 'glow', label: 'Glow' },
              { value: 'scale', label: 'Scale' },
              { value: 'none', label: 'None' },
            ]}
          />
          <DemoSwitch
            id="pg-btn-shadow"
            label="Drop Shadow"
            checked={state.shadow}
            onChange={(v) => update('shadow', v)}
          />
        </>
      }
    />
  );
}
