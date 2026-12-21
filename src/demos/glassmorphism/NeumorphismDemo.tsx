import { useState } from 'react';
import { Power, Volume2 } from 'lucide-react';
import { DemoSegmented, DemoShell, DemoSlider, DemoSwatches } from '../DemoControls';

const SURFACES = [
  { value: 'slate', label: 'Midnight Slate', color: '#1b2033', light: '#272f4b', dark: '#0e111d', ink: '#e2e8f0' },
  { value: 'plum', label: 'Soft Plum', color: '#241c38', light: '#342852', dark: '#130e20', ink: '#ede9fe' },
  { value: 'cloud', label: 'Ceramic Light', color: '#e2e8f0', light: '#ffffff', dark: '#b6c2d2', ink: '#0f172a' },
];

const INITIAL = {
  surface: 'slate',
  distance: 10,
  radius: 24,
  mode: 'raised' as 'raised' | 'pressed',
};

export function NeumorphismDemo() {
  const [surfaceId, setSurfaceId] = useState(INITIAL.surface);
  const [distance, setDistance] = useState(INITIAL.distance);
  const [radius, setRadius] = useState(INITIAL.radius);
  const [mode, setMode] = useState<'raised' | 'pressed'>(INITIAL.mode);
  const [powerOn, setPowerOn] = useState(true);

  const s = SURFACES.find((item) => item.value === surfaceId) ?? SURFACES[0];
  const blur = distance * 2;
  const shadow =
    mode === 'raised'
      ? `${distance}px ${distance}px ${blur}px ${s.dark}, -${distance}px -${distance}px ${blur}px ${s.light}`
      : `inset ${distance}px ${distance}px ${blur}px ${s.dark}, inset -${distance}px -${distance}px ${blur}px ${s.light}`;

  const handleReset = () => {
    setSurfaceId(INITIAL.surface);
    setDistance(INITIAL.distance);
    setRadius(INITIAL.radius);
    setMode(INITIAL.mode);
    setPowerOn(true);
  };

  return (
    <DemoShell
      title="Soft UI Tactile Sculptor"
      subtitle="Tune opposing highlight and dark shadows, surface color, elevation mode, and corner radius."
      onReset={handleReset}
      stageClassName="flex items-center justify-center p-0 sm:p-0"
      stage={
        <div
          className="flex h-full min-h-88 w-full flex-col items-center justify-center gap-8 p-8 transition-colors duration-300"
          style={{ backgroundColor: s.color, color: s.ink }}
        >
          <div
            className="flex w-full max-w-sm items-center justify-between gap-4 p-6 transition-all duration-300"
            style={{
              backgroundColor: s.color,
              borderRadius: `${radius}px`,
              boxShadow: shadow,
            }}
          >
            <div>
              <p className="font-mono text-[0.68rem] tracking-widest opacity-65 uppercase">
                Soft Surface
              </p>
              <h3 className="mt-1 font-display text-lg font-semibold">
                {powerOn ? 'Studio Active' : 'Standby Mode'}
              </h3>
              <p className="mt-1 text-xs opacity-70">
                Mode: {mode} · Radius: {radius}px
              </p>
            </div>

            <button
              type="button"
              onClick={() => setPowerOn((p) => !p)}
              aria-pressed={powerOn}
              aria-label="Toggle studio power"
              className="flex h-14 w-14 shrink-0 cursor-pointer items-center justify-center transition-all duration-200"
              style={{
                backgroundColor: s.color,
                borderRadius: `${Math.min(radius, 999)}px`,
                boxShadow: powerOn
                  ? `inset ${Math.max(4, distance - 3)}px ${Math.max(4, distance - 3)}px ${distance + 4}px ${s.dark}, inset -${Math.max(4, distance - 3)}px -${Math.max(4, distance - 3)}px ${distance + 4}px ${s.light}`
                  : `${Math.max(4, distance - 3)}px ${Math.max(4, distance - 3)}px ${distance + 4}px ${s.dark}, -${Math.max(4, distance - 3)}px -${Math.max(4, distance - 3)}px ${distance + 4}px ${s.light}`,
                color: powerOn ? '#8b5cf6' : s.ink,
              }}
            >
              <Power className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div
            className="flex w-full max-w-sm items-center gap-4 px-5 py-4 transition-all duration-300"
            style={{
              backgroundColor: s.color,
              borderRadius: `${Math.min(radius, 36)}px`,
              boxShadow: `inset ${Math.max(4, Math.round(distance * 0.6))}px ${Math.max(4, Math.round(distance * 0.6))}px ${distance + 2}px ${s.dark}, inset -${Math.max(4, Math.round(distance * 0.6))}px -${Math.max(4, Math.round(distance * 0.6))}px ${distance + 2}px ${s.light}`,
            }}
          >
            <Volume2 className="h-4 w-4 shrink-0 opacity-75" aria-hidden="true" />
            <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-black/15">
              <div
                className="h-full rounded-full bg-linear-to-r from-accent-violet to-accent-electric transition-all duration-300"
                style={{ width: powerOn ? '72%' : '18%' }}
              />
            </div>
            <span className="font-mono text-xs opacity-75">{powerOn ? '72%' : '18%'}</span>
          </div>
        </div>
      }
      controls={
        <>
          <DemoSwatches
            label="Surface Color"
            options={SURFACES}
            value={surfaceId}
            onChange={setSurfaceId}
          />
          <DemoSegmented
            label="Elevation Mode"
            value={mode}
            onChange={setMode}
            options={[
              { value: 'raised', label: 'Raised' },
              { value: 'pressed', label: 'Pressed' },
            ]}
          />
          <DemoSlider
            id="neu-distance"
            label="Shadow Depth"
            value={distance}
            min={3}
            max={20}
            unit="px"
            onChange={setDistance}
          />
          <DemoSlider
            id="neu-radius"
            label="Border Radius"
            value={radius}
            min={4}
            max={40}
            unit="px"
            onChange={setRadius}
          />
        </>
      }
    />
  );
}
