import {
  ArrowRight,
  Bookmark,
  Box,
  Clock,
  Layers,
  MousePointerClick,
  Palette,
  SlidersHorizontal,
  Sparkles,
  SunMedium,
  Type,
} from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Badge, buttonStyles, Card, CardDescription, CardTitle, Heading, Text } from '../components/ui';
import { usePreferences } from '../context/PreferencesContext';
import { useReducedMotion } from '../hooks/useReducedMotion';
import {
  getPlaygroundToolBySlug,
  PLAYGROUND_TOOL_LIST,
  type PlaygroundToolSlug,
} from '../playground/toolsMeta';

const TOOL_ICONS: Record<PlaygroundToolSlug, typeof Box> = {
  '3d-object': Box,
  'glass-generator': Layers,
  'gradient-studio': Palette,
  'shadow-studio': SunMedium,
  'animation-studio': SlidersHorizontal,
  'button-designer': MousePointerClick,
  'typography-studio': Type,
  'background-studio': Sparkles,
};

function ToolCardPreview({ slug }: { slug: PlaygroundToolSlug }) {
  const base = 'relative flex h-36 w-full items-center justify-center overflow-hidden rounded-lg border border-white/10';
  switch (slug) {
    case '3d-object':
      return (
        <div className={`${base} bg-[#050614]`}>
          <div className="absolute h-24 w-24 rounded-full bg-accent-violet/35 blur-2xl" />
          <svg viewBox="0 0 100 100" className="anim-crystal-hero relative h-20 w-20" fill="none" aria-hidden="true">
            <polygon points="50,8 88,50 50,92 12,50" fill="rgba(139,92,246,0.55)" stroke="#ddd6fe" strokeWidth="1.4" />
            <polygon points="50,8 88,50 50,52" fill="rgba(56,189,248,0.45)" />
            <line x1="50" y1="8" x2="50" y2="92" stroke="#fff" strokeWidth="0.9" opacity="0.6" />
          </svg>
        </div>
      );
    case 'glass-generator':
      return (
        <div className={`${base} bg-[#070917]`}>
          <div className="absolute left-6 top-2 h-20 w-20 rounded-full bg-accent-violet/65 blur-xl" />
          <div className="absolute bottom-2 right-6 h-20 w-20 rounded-full bg-accent-electric/55 blur-xl" />
          <div className="relative h-16 w-36 rounded-xl border border-white/30 bg-white/12 backdrop-blur-xl transition-transform duration-300 group-hover:scale-105" />
        </div>
      );
    case 'gradient-studio':
      return (
        <div
          className={base}
          style={{
            backgroundImage: 'linear-gradient(135deg, #7c3aed 0%, #6366f1 42%, #38bdf8 78%, #f6b392 100%)',
          }}
        />
      );
    case 'shadow-studio':
      return (
        <div className={`${base} bg-[#090c1d]`}>
          <div
            className="h-14 w-28 rounded-xl border border-accent-lavender/30 bg-[#121731] transition-transform duration-300 group-hover:-translate-y-1"
            style={{ boxShadow: '0 18px 36px -6px rgba(139,92,246,0.68)' }}
          />
        </div>
      );
    case 'animation-studio':
      return (
        <div className={`${base} bg-[#070615]`}>
          <div className="flex items-center gap-3">
            <span className="h-3 w-3 rounded-full bg-accent-lavender opacity-35" />
            <span className="h-7 w-7 rounded-lg bg-linear-to-br from-accent-violet to-accent-electric shadow-(--shadow-glow-purple) transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12" />
            <span className="h-3 w-3 rounded-full bg-accent-electric opacity-55" />
          </div>
        </div>
      );
    case 'button-designer':
      return (
        <div className={`${base} bg-[#070917]`}>
          <span className="btn-primary-gradient rounded-full border border-white/20 px-5 py-2 text-xs font-semibold text-white">
            Button CTA
          </span>
        </div>
      );
    case 'typography-studio':
      return (
        <div className={`${base} bg-[#070917]`}>
          <span className="font-display text-4xl font-bold tracking-tight text-brand-gradient">
            Aa Bb
          </span>
        </div>
      );
    case 'background-studio':
      return (
        <div
          className={`${base} bg-[#06091a]`}
          style={{
            backgroundImage:
              'linear-gradient(rgba(196,181,253,0.16) 1px, transparent 1px), linear-gradient(90deg, rgba(196,181,253,0.16) 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }}
        >
          <span className="h-2 w-2 rounded-full bg-accent-electric shadow-[0_0_16px_#38bdf8]" />
        </div>
      );
  }
}

export function PlaygroundPage() {
  const prefersReduced = useReducedMotion();
  const { recentTools, savedPresets } = usePreferences();

  const heroMotion = (delay: number) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <div className="w-full py-12 sm:py-16 lg:py-20">
      <div className="mx-auto w-full max-w-(--container-wide) px-(--space-container-x)">
        {/* Playground Hero */}
        <section aria-labelledby="playground-page-heading" className="mx-auto max-w-3xl text-center">
          <motion.div {...heroMotion(0.02)} className="mb-6 flex justify-center">
            <Badge variant="violet" icon={<Sparkles className="h-3.5 w-3.5" />}>
              8 Interactive Creative Studios
            </Badge>
          </motion.div>

          <motion.div {...heroMotion(0.08)}>
            <Heading
              as="h1"
              size="display"
              gradient
              id="playground-page-heading"
              className="uiverse-title-glow"
            >
              Your Creative Space.
            </Heading>
          </motion.div>

          <motion.div {...heroMotion(0.16)}>
            <Text variant="lead" className="mx-auto mt-5 max-w-2xl text-(--color-text-secondary)">
              Experiment with visual styles, customize interactive elements and bring your
              design ideas to life.
            </Text>
          </motion.div>
        </section>

        {/* 8 Tools Responsive Grid */}
        <section
          aria-label="Creative Playground tools"
          className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {PLAYGROUND_TOOL_LIST.map((tool) => {
            const Icon = TOOL_ICONS[tool.slug];
            return (
              <Card
                key={tool.slug}
                variant="interactive"
                padding="sm"
                className="group flex h-full flex-col"
              >
                <Link
                  to={`/playground/${tool.slug}`}
                  aria-label={`Open ${tool.name}`}
                  className="block rounded-lg focus-visible:outline-none"
                >
                  <ToolCardPreview slug={tool.slug} />
                </Link>

                <div className="mt-4 flex items-center justify-between gap-2">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-accent-lavender/25 bg-accent-purple/14 text-accent-lavender">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <Badge variant="default">{tool.tag}</Badge>
                </div>

                <CardTitle className="mt-3 text-lg transition-colors group-hover:text-accent-lavender">
                  {tool.name}
                </CardTitle>
                <CardDescription className="mt-1.5 flex-1 text-xs sm:text-sm">
                  {tool.description}
                </CardDescription>

                <div className="mt-5 border-t border-white/8 pt-3.5">
                  <Link
                    to={`/playground/${tool.slug}`}
                    className={buttonStyles({
                      variant: 'secondary',
                      size: 'sm',
                      fullWidth: true,
                    })}
                  >
                    <span>Open Tool</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </Card>
            );
          })}
        </section>

        {/* Phase 8: Recently Used Tools & Saved Configurations Overview */}
        {(recentTools.length > 0 || savedPresets.length > 0) && (
          <section
            aria-label="Recent tools and saved configurations"
            className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2"
          >
            {recentTools.length > 0 && (
              <Card variant="glass" padding="md">
                <div className="mb-4 flex items-center gap-2 text-accent-electric">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                  <h2 className="font-display text-base font-semibold text-white">
                    Recently Used Studios
                  </h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  {recentTools.map((entry) => {
                    const meta = getPlaygroundToolBySlug(entry.slug);
                    if (!meta) return null;
                    return (
                      <Link
                        key={entry.slug}
                        to={`/playground/${entry.slug}`}
                        className={buttonStyles({ variant: 'secondary', size: 'sm' })}
                      >
                        {meta.shortName}
                      </Link>
                    );
                  })}
                </div>
              </Card>
            )}

            {savedPresets.length > 0 && (
              <Card variant="glass" padding="md">
                <div className="mb-4 flex items-center gap-2 text-accent-lavender">
                  <Bookmark className="h-4 w-4" aria-hidden="true" />
                  <h2 className="font-display text-base font-semibold text-white">
                    Saved Configurations ({savedPresets.length})
                  </h2>
                </div>
                <ul className="space-y-2">
                  {savedPresets.slice(0, 4).map((preset) => {
                    const meta = getPlaygroundToolBySlug(preset.toolSlug);
                    return (
                      <li
                        key={preset.id}
                        className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-white/4 px-3.5 py-2"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-white">
                            {preset.name}
                          </p>
                          <p className="font-mono text-[0.65rem] text-(--color-text-muted)">
                            {meta?.name ?? preset.toolSlug}
                          </p>
                        </div>
                        <Link
                          to={`/playground/${preset.toolSlug}`}
                          className="shrink-0 font-mono text-xs text-accent-electric hover:text-white"
                        >
                          Open →
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </Card>
            )}
          </section>
        )}
      </div>
    </div>
  );
}
