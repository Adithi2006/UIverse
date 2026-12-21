import type { ReactNode } from 'react';
import { RotateCcw, Play } from 'lucide-react';
import { FullscreenFrame } from '../components/common/FullscreenFrame';
import { Button, Card } from '../components/ui';
import { cn } from '../utils/cn';

interface DemoShellProps {
  title: string;
  subtitle: string;
  stage: ReactNode;
  controls: ReactNode;
  onReset: () => void;
  onReplay?: () => void;
  stageClassName?: string;
}

/**
 * Shared interactive demonstration frame containing the live preview stage,
 * tailored controls sidebar, Reset button, and optional Replay button.
 */
export function DemoShell({
  title,
  subtitle,
  stage,
  controls,
  onReset,
  onReplay,
  stageClassName,
}: DemoShellProps) {
  return (
    <Card variant="glass" padding="none" className="overflow-hidden">
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-white/4 px-5 py-3.5 sm:px-6">
        <div>
          <p className="font-mono text-[0.68rem] tracking-widest text-accent-electric uppercase">
            Live Interactive Demo
          </p>
          <h2 className="font-display text-base font-semibold text-white sm:text-lg">
            {title}
          </h2>
          <p className="text-xs text-(--color-text-muted)">{subtitle}</p>
        </div>

        <div className="flex items-center gap-2">
          {onReplay && (
            <Button
              size="sm"
              variant="secondary"
              onClick={onReplay}
              leftIcon={<Play className="h-3.5 w-3.5" />}
            >
              Replay
            </Button>
          )}
          <Button
            size="sm"
            variant="ghost"
            onClick={onReset}
            leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
          >
            Reset
          </Button>
        </div>
      </div>

      {/* Stage + Controls split */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="relative min-h-88 border-b border-white/10 bg-[#04050c] lg:col-span-8 lg:border-r lg:border-b-0 sm:min-h-104">
          <FullscreenFrame title={title}>
            <div className={cn('relative flex h-full min-h-88 w-full flex-1 flex-col p-5 sm:min-h-104 sm:p-6', stageClassName)}>
              {stage}
            </div>
          </FullscreenFrame>
        </div>

        <aside
          aria-label={`${title} controls`}
          className="flex flex-col gap-5 bg-[#070a18]/75 p-5 sm:p-6 lg:col-span-4"
        >
          <p className="font-mono text-[0.68rem] tracking-widest text-accent-lavender/90 uppercase">
            Interactive Controls
          </p>
          {controls}
        </aside>
      </div>
    </Card>
  );
}

interface DemoSliderProps {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  onChange: (value: number) => void;
}

export function DemoSlider({
  id,
  label,
  value,
  min,
  max,
  step = 1,
  unit = '',
  onChange,
}: DemoSliderProps) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-2 text-xs">
        <label htmlFor={id} className="font-medium text-(--color-text-secondary)">
          {label}
        </label>
        <span className="font-mono text-white tabular-nums">
          {value}
          {unit}
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-1.5 w-full cursor-pointer rounded-full accent-violet-500"
      />
    </div>
  );
}

interface DemoSegmentedProps<T extends string> {
  label: string;
  options: Array<{ value: T; label: string }>;
  value: T;
  onChange: (value: T) => void;
}

export function DemoSegmented<T extends string>({
  label,
  options,
  value,
  onChange,
}: DemoSegmentedProps<T>) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-xs font-medium text-(--color-text-secondary)">{label}</span>
      <div className="flex flex-wrap gap-1.5">
        {options.map((option) => {
          const active = value === option.value;
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(option.value)}
              className={cn(
                'cursor-pointer rounded-(--radius-pill) border px-3 py-1.5 text-xs font-medium transition-all duration-150',
                active
                  ? 'border-accent-lavender/50 bg-accent-purple/22 text-white shadow-(--shadow-glow-purple)'
                  : 'border-white/12 bg-white/4 text-(--color-text-secondary) hover:border-white/24 hover:text-white'
              )}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

interface DemoSwitchProps {
  id: string;
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export function DemoSwitch({ id, label, checked, onChange }: DemoSwitchProps) {
  return (
    <div className="flex items-center justify-between gap-3">
      <label htmlFor={id} className="cursor-pointer text-xs font-medium text-(--color-text-secondary)">
        {label}
      </label>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cn(
          'relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border transition-colors duration-200',
          checked
            ? 'border-accent-lavender/60 bg-accent-purple/60'
            : 'border-white/15 bg-white/10'
        )}
      >
        <span
          className={cn(
            'inline-block h-4 w-4 rounded-full bg-white shadow transition-transform duration-200',
            checked ? 'translate-x-6' : 'translate-x-1'
          )}
        />
      </button>
    </div>
  );
}

interface DemoSwatchesProps<T extends string> {
  label: string;
  options: Array<{ value: T; label: string; color: string }>;
  value: T;
  onChange: (value: T) => void;
}

export function DemoSwatches<T extends string>({
  label,
  options,
  value,
  onChange,
}: DemoSwatchesProps<T>) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-xs font-medium text-(--color-text-secondary)">{label}</span>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const active = value === option.value;
          return (
            <button
              key={option.value}
              type="button"
              aria-label={option.label}
              aria-pressed={active}
              title={option.label}
              onClick={() => onChange(option.value)}
              className={cn(
                'h-8 w-8 cursor-pointer rounded-full border transition-transform hover:scale-110',
                active
                  ? 'border-white ring-2 ring-accent-lavender/70'
                  : 'border-white/25'
              )}
              style={{ background: option.color }}
            />
          );
        })}
      </div>
    </div>
  );
}
