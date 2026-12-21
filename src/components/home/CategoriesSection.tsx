import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  CATEGORY_DOMAINS,
  UI_CATEGORIES,
  type CategoryDomain,
  type UICategoryItem,
} from '../../data/homeData';
import { cn } from '../../utils/cn';
import { Card, Heading, Text } from '../ui';

const ACCENT_DOT: Record<UICategoryItem['accent'], string> = {
  violet: 'bg-accent-violet shadow-[0_0_12px_rgba(168,85,247,0.75)]',
  blue: 'bg-accent-electric shadow-[0_0_12px_rgba(56,189,248,0.75)]',
  lavender: 'bg-accent-lavender shadow-[0_0_12px_rgba(196,181,253,0.75)]',
  indigo: 'bg-accent-indigo shadow-[0_0_12px_rgba(99,102,241,0.75)]',
};

/**
 * Displays all 16 planned UIverse categories organized across four domains
 * (Visual Design, Motion, Advanced Visual, Layouts) with working filter tabs.
 */
export function CategoriesSection() {
  const [activeDomain, setActiveDomain] = useState<'All' | CategoryDomain>('All');

  const visibleCategories =
    activeDomain === 'All'
      ? UI_CATEGORIES
      : UI_CATEGORIES.filter((cat) => cat.domain === activeDomain);

  return (
    <section
      aria-labelledby="categories-heading"
      className="relative w-full py-(--space-section)"
    >
      <div className="mx-auto w-full max-w-(--container-wide) px-(--space-container-x)">
        <div
          data-reveal
          className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <Text variant="eyebrow" className="mb-3">
              16 Interface Domains
            </Text>
            <Heading as="h2" size="h1" id="categories-heading">
              Explore UI <span className="text-brand-gradient">Categories</span>
            </Heading>
            <Text variant="body" className="mt-4 max-w-xl">
              From frosted glass surfaces to custom GLSL shaders and bento layouts—every
              corner of modern frontend craft organized in one place.
            </Text>
          </div>

          {/* Interactive domain filter pills */}
          <div
            role="tablist"
            aria-label="Filter UI categories by domain"
            className="flex flex-wrap gap-2"
          >
            {CATEGORY_DOMAINS.map((domain) => {
              const selected = activeDomain === domain;
              return (
                <button
                  key={domain}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveDomain(domain)}
                  className={cn(
                    'cursor-pointer rounded-(--radius-pill) border px-4 py-2 text-xs font-medium tracking-wide transition-all duration-200 sm:text-sm',
                    selected
                      ? 'border-accent-lavender/45 bg-accent-purple/22 text-white shadow-(--shadow-glow-purple)'
                      : 'border-white/10 bg-white/4 text-(--color-text-secondary) hover:border-white/22 hover:bg-white/8 hover:text-white'
                  )}
                >
                  {domain}
                </button>
              );
            })}
          </div>
        </div>

        <div
          data-stagger-group
          className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {visibleCategories.map((category) => (
            <Link
              key={category.id}
              to={category.to}
              data-stagger-item
              className="group block rounded-(--radius-xl) focus-visible:outline-none"
            >
              <Card
                variant="interactive"
                padding="sm"
                className="flex h-full flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 font-mono text-[0.7rem] tracking-wider text-(--color-text-muted) uppercase">
                      <span
                        aria-hidden="true"
                        className={cn('h-2 w-2 rounded-full', ACCENT_DOT[category.accent])}
                      />
                      {category.domain}
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-(--color-text-muted) transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-lavender"
                    />
                  </div>
                  <h3 className="mt-3 font-display text-lg font-semibold tracking-tight text-white">
                    {category.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-(--color-text-secondary) sm:text-sm">
                    {category.description}
                  </p>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
