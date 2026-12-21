import { DemoSegmented, DemoSlider } from '../../demos/DemoControls';
import { useLocalState } from '../../hooks/useLocalState';
import { StudioColorField, StudioSelectField, StudioShell } from '../StudioShell';

interface TypeState {
  sampleText: string;
  fontFamily: string;
  fontSize: number;
  fontWeight: number;
  lineHeight: number;
  letterSpacing: number;
  color: string;
  textAlign: 'left' | 'center' | 'right';
  textTransform: 'none' | 'uppercase' | 'lowercase' | 'capitalize';
}

const DEFAULT_TYPE: TypeState = {
  sampleText: 'Where Interfaces Come Alive.',
  fontFamily: "'Space Grotesk', sans-serif",
  fontSize: 40,
  fontWeight: 700,
  lineHeight: 1.15,
  letterSpacing: -0.02,
  color: '#f8fafc',
  textAlign: 'center',
  textTransform: 'none',
};

export function TypographyStudioTool() {
  const [state, setState] = useLocalState<TypeState>('uiverse-pg-type', DEFAULT_TYPE);

  const generatedCss = `.heading-style {
  font-family: ${state.fontFamily};
  font-size: ${state.fontSize}px;
  font-weight: ${state.fontWeight};
  line-height: ${state.lineHeight.toFixed(2)};
  letter-spacing: ${state.letterSpacing.toFixed(2)}em;
  color: ${state.color};
  text-align: ${state.textAlign};
  text-transform: ${state.textTransform};
}`;

  const update = <K extends keyof TypeState>(key: K, val: TypeState[K]) =>
    setState((prev) => ({ ...prev, [key]: val }));

  return (
    <StudioShell
      title="Typography Studio"
      code={generatedCss}
      codeLabel="Generated CSS"
      onReset={() => setState(DEFAULT_TYPE)}
      toolSlug="typography-studio"
      currentState={state}
      defaultState={DEFAULT_TYPE}
      onLoadState={(data) => setState(data as unknown as TypeState)}
      preview={
        <div className="w-full max-w-lg px-2">
          <p
            className="wrap-break-word transition-all duration-150"
            style={{
              fontFamily: state.fontFamily,
              fontSize: `${state.fontSize}px`,
              fontWeight: state.fontWeight,
              lineHeight: state.lineHeight,
              letterSpacing: `${state.letterSpacing}em`,
              color: state.color,
              textAlign: state.textAlign,
              textTransform: state.textTransform,
            }}
          >
            {state.sampleText || 'Type something creative...'}
          </p>
        </div>
      }
      controls={
        <>
          <div className="flex flex-col gap-2">
            <label htmlFor="pg-type-text" className="text-xs font-medium text-(--color-text-secondary)">
              Sample Text
            </label>
            <textarea
              id="pg-type-text"
              rows={2}
              maxLength={90}
              value={state.sampleText}
              onChange={(e) => update('sampleText', e.target.value)}
              className="w-full resize-none rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs text-white focus:border-accent-lavender focus:outline-none"
            />
          </div>
          <StudioSelectField
            id="pg-type-font"
            label="Font Family"
            value={state.fontFamily}
            onChange={(v) => update('fontFamily', v)}
            options={[
              { value: "'Space Grotesk', sans-serif", label: 'Space Grotesk (Display)' },
              { value: "'Inter', sans-serif", label: 'Inter (UI Sans)' },
              { value: "'JetBrains Mono', monospace", label: 'JetBrains Mono (Code)' },
              { value: 'Georgia, serif', label: 'Georgia (Editorial Serif)' },
            ]}
          />
          <DemoSlider
            id="pg-type-size"
            label="Font Size"
            value={state.fontSize}
            min={14}
            max={68}
            unit="px"
            onChange={(v) => update('fontSize', v)}
          />
          <DemoSlider
            id="pg-type-weight"
            label="Font Weight"
            value={state.fontWeight}
            min={400}
            max={700}
            step={100}
            onChange={(v) => update('fontWeight', v)}
          />
          <DemoSlider
            id="pg-type-lh"
            label="Line Height"
            value={state.lineHeight}
            min={0.9}
            max={2.2}
            step={0.05}
            onChange={(v) => update('lineHeight', v)}
          />
          <DemoSlider
            id="pg-type-ls"
            label="Letter Spacing"
            value={state.letterSpacing}
            min={-0.08}
            max={0.3}
            step={0.01}
            unit="em"
            onChange={(v) => update('letterSpacing', v)}
          />
          <StudioColorField
            id="pg-type-color"
            label="Text Color"
            value={state.color}
            onChange={(v) => update('color', v)}
          />
          <DemoSegmented
            label="Alignment"
            value={state.textAlign}
            onChange={(v) => update('textAlign', v)}
            options={[
              { value: 'left', label: 'Left' },
              { value: 'center', label: 'Center' },
              { value: 'right', label: 'Right' },
            ]}
          />
          <StudioSelectField
            id="pg-type-tr"
            label="Transform"
            value={state.textTransform}
            onChange={(v) => update('textTransform', v)}
            options={[
              { value: 'none', label: 'None' },
              { value: 'uppercase', label: 'UPPERCASE' },
              { value: 'lowercase', label: 'lowercase' },
              { value: 'capitalize', label: 'Capitalize' },
            ]}
          />
        </>
      }
    />
  );
}
