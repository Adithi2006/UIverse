import { useState } from 'react';
import {
  ArrowRight,
  Layers,
  MousePointerClick,
  Palette,
  SlidersHorizontal,
  Sparkles,
  Type,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { PLAYGROUND_TOOLS, type PlaygroundToolId } from '../../data/homeData';
import { cn } from '../../utils/cn';
import { Badge, Button, buttonStyles, Card, Heading, Text } from '../ui';

const TOOL_ICONS: Record<PlaygroundToolId, typeof Palette> = {
  gradient: Palette,
  glass: Layers,
  shadow: Sparkles,
  button: MousePointerClick,
  typography: Type,
  animation: SlidersHorizontal,
};

const GRADIENT_PRESETS = [
  'linear-gradient(135deg, #7c3aed 0%, #6366f1 48%, #38bdf8 100%)',
  'linear-gradient(135deg, #a855f7 0%, #ec4899 52%, #f6b392 100%)',
  'linear-gradient(135deg, #1d4ed8 0%, #3b82f6 48%, #c4b5fd 100%)',
];

function InteractivePreviewStage({ toolId }: { toolId: PlaygroundToolId }) {
  const [gradientIdx, setGradientIdx] = useState(0);
  const [blurLevel, setBlurLevel] = useState(18);
  const [glowStrong, setGlowStrong] = useState(true);
  const [btnVariant, setBtnVariant] = useState<'primary' | 'secondary' | 'ghost'>('primary');
  const [trackingWide, setTrackingWide] = useState(false);
  const [animFast, setAnimFast] = useState(false);

  if (toolId === 'gradient') {
    return (
      <div className="flex h-full flex-col justify-between gap-6">
        <div
          className="h-44 w-full rounded-xl border border-white/15 transition-all duration-500"
          style={{ backgroundImage: GRADIENT_PRESETS[gradientIdx] }}
        />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-xs text-(--color-text-muted)">
            Preset 0{gradientIdx + 1} · Click to preview
          </span>
          <div className="flex items-center gap-2">
            {GRADIENT_PRESETS.map((preset, idx) => (
              <button
                key={preset}
                type="button"
                aria-label={`Select gradient preset ${idx + 1}`}
                onClick={() => setGradientIdx(idx)}
                className={cn(
                  'h-7 w-7 cursor-pointer rounded-full border transition-transform hover:scale-110',
                  gradientIdx === idx ? 'border-white ring-2 ring-accent-lavender/60' : 'border-white/25'
                )}
                style={{ backgroundImage: preset }}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (toolId === 'glass') {
    return (
      <div className="flex h-full flex-col justify-between gap-6">
        <div className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#080a18]">
          <div className="absolute left-10 top-4 h-24 w-24 rounded-full bg-accent-violet/65 blur-xl" />
          <div className="absolute bottom-3 right-12 h-24 w-24 rounded-full bg-accent-electric/55 blur-xl" />
          <div
            className="relative flex h-24 w-52 items-center justify-center rounded-xl border border-white/22 bg-white/10 text-sm font-medium text-white shadow-xl"
            style={{
              backdropFilter: `blur(${blurLevel}px)`,
              WebkitBackdropFilter: `blur(${blurLevel}px)`,
            }}
          >
            blur({blurLevel}px)
          </div>
        </div>
        <label className="flex items-center gap-4 text-xs text-(--color-text-secondary)">
          <span className="font-mono whitespace-nowrap">Blur</span>
          <input
            type="range"
            min={0}
            max={28}
            value={blurLevel}
            onChange={(e) => setBlurLevel(Number(e.target.value))}
            className="h-1.5 flex-1 cursor-pointer accent-violet-500"
          />
          <span className="w-10 text-right font-mono text-white">{blurLevel}px</span>
        </label>
      </div>
    );
  }

  if (toolId === 'shadow') {
    return (
      <div className="flex h-full flex-col justify-between gap-6">
        <div className="flex h-44 w-full items-center justify-center rounded-xl border border-white/10 bg-[#080a18]">
          <div
            className="flex h-24 w-44 items-center justify-center rounded-xl border border-accent-lavender/30 bg-(--color-bg-surface) font-mono text-xs text-accent-lavender transition-shadow duration-500"
            style={{
              boxShadow: glowStrong
                ? '0 24px 60px -10px rgba(139,92,246,0.62), 0 0 36px -6px rgba(56,189,248,0.45)'
                : '0 14px 32px -12px rgba(0,0,0,0.8)',
            }}
          >
            {glowStrong ? 'Ambient Glow On' : 'Subtle Elevation'}
          </div>
        </div>
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs text-(--color-text-muted)">
            Shadow depth preview
          </span>
          <Button
            size="sm"
            variant="secondary"
            onClick={() => setGlowStrong((prev) => !prev)}
          >
            Toggle {glowStrong ? 'Subtle' : 'Glow'}
          </Button>
        </div>
      </div>
    );
  }

  if (toolId === 'button') {
    return (
      <div className="flex h-full flex-col justify-between gap-6">
        <div className="flex h-44 w-full items-center justify-center rounded-xl border border-white/10 bg-[#080a18]">
          <Button variant={btnVariant} size="lg">
            Interactive Action
          </Button>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs text-(--color-text-muted)">Variant</span>
          <div className="flex gap-1.5">
            {(['primary', 'secondary', 'ghost'] as const).map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setBtnVariant(v)}
                className={cn(
                  'cursor-pointer rounded-(--radius-pill) border px-3 py-1 text-xs capitalize transition-colors',
                  btnVariant === v
                    ? 'border-accent-lavender/50 bg-accent-purple/22 text-white'
                    : 'border-white/10 text-(--color-text-secondary) hover:text-white'
                )}
              >
                {v}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (toolId === 'typography') {
    return (
      <div className="flex h-full flex-col justify-between gap-6">
        <div className="flex h-44 w-full flex-col items-center justify-center rounded-xl border border-white/10 bg-[#080a18] px-6 text-center">
          <p
            className={cn(
              'font-display text-3xl font-bold text-brand-gradient transition-all duration-300 sm:text-4xl',
              trackingWide ? 'tracking-[0.18em] uppercase' : 'tracking-tight'
            )}
          >
            UIverse Type
          </p>
          <p className="mt-2 text-xs text-(--color-text-secondary)">
            Space Grotesk · Inter · JetBrains Mono
          </p>
        </div>
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs text-(--color-text-muted)">
            Tracking preview
          </span>
          <Button
            size="sm"
            variant="secondary"
            onClick={() => setTrackingWide((prev) => !prev)}
          >
            {trackingWide ? 'Tight Display' : 'Wide Caps'}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col justify-between gap-6">
      <div className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#080a18]">
        <div
          className="h-14 w-14 rounded-2xl border border-accent-lavender/45 bg-linear-to-br from-accent-violet to-accent-electric shadow-(--shadow-glow-purple)"
          style={{
            animation: `crystal-float-hero ${animFast ? '2.2s' : '5.5s'} cubic-bezier(0.22, 1, 0.36, 1) infinite`,
          }}
        />
      </div>
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs text-(--color-text-muted)">
          Tempo: {animFast ? 'Snappy (2.2s)' : 'Cinematic (5.5s)'}
        </span>
        <Button
          size="sm"
          variant="secondary"
          onClick={() => setAnimFast((prev) => !prev)}
        >
          Switch Tempo
        </Button>
      </div>
    </div>
  );
}

/**
 * Interactive preview introducing the 6 future Playground studios without
 * building the full Playground application inside Phase 3.
 */
export function PlaygroundPreviewSection() {
  const [selectedTool, setSelectedTool] = useState<PlaygroundToolId>('gradient');
  const currentTool =
    PLAYGROUND_TOOLS.find((tool) => tool.id === selectedTool) ?? PLAYGROUND_TOOLS[0];

  return (
    <section
      aria-labelledby="playground-heading"
      className="relative w-full py-(--space-section)"
    >
      <div className="mx-auto w-full max-w-(--container-wide) px-(--space-container-x)">
        <div data-reveal className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <Text variant="eyebrow" className="mb-3">
              Upcoming Creative Suite
            </Text>
            <Heading as="h2" size="h1" id="playground-heading">
              Creative <span className="text-brand-gradient">Playground</span> Preview
            </Heading>
            <Text variant="body" className="mt-4 max-w-xl">
              Select a studio below for a quick interactive teaser of the experimentation
              tools coming to the UIverse Playground.
            </Text>
          </div>
          <Link
            to="/playground"
            className={buttonStyles({ variant: 'primary', size: 'md' })}
          >
            <span>Open Playground</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* 6 Studio selector cards */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
            {PLAYGROUND_TOOLS.map((tool) => {
              const Icon = TOOL_ICONS[tool.id];
              const isSelected = selectedTool === tool.id;
              return (
                <button
                  key={tool.id}
                  type="button"
                  onClick={() => setSelectedTool(tool.id)}
                  aria-pressed={isSelected}
                  className={cn(
                    'cursor-pointer rounded-(--radius-xl) border p-5 text-left transition-all duration-200',
                    isSelected
                      ? 'card-gradient-surface border-accent-lavender/50 shadow-(--shadow-card-hover)'
                      : 'border-(--color-border-subtle) bg-(--color-bg-surface)/65 hover:border-white/22 hover:bg-(--color-bg-elevated)/75'
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={cn(
                        'inline-flex h-9 w-9 items-center justify-center rounded-md border',
                        isSelected
                          ? 'border-accent-lavender/40 bg-accent-purple/22 text-accent-lavender'
                          : 'border-white/10 bg-white/5 text-(--color-text-secondary)'
                      )}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <Badge variant={isSelected ? 'lavender' : 'default'}>{tool.tag}</Badge>
                  </div>
                  <h3 className="mt-4 font-display text-base font-semibold text-white">
                    {tool.name}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-(--color-text-secondary)">
                    {tool.tagline}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Live lightweight interactive preview stage */}
          <Card
            variant="glass"
            padding="md"
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div className="mb-5 flex items-center justify-between gap-3">
              <div>
                <p className="font-mono text-[0.68rem] tracking-widest text-accent-electric uppercase">
                  Interactive Preview
                </p>
                <h3 className="mt-1 font-display text-xl font-semibold text-white">
                  {currentTool.name}
                </h3>
              </div>
              <Badge variant="violet">Preview</Badge>
            </div>
            <InteractivePreviewStage toolId={selectedTool} />
          </Card>
        </div>
      </div>
    </section>
  );
}
