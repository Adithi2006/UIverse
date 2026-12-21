import { useMemo } from 'react';
import { RotateCcw, Search, Sparkles, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useSearchParams } from 'react-router-dom';
import { CategoryCard } from '../components/explore/CategoryCard';
import { Badge, Button, Card, Heading, Text } from '../components/ui';
import {
  DIFFICULTY_LEVELS,
  EXPLORE_CATEGORIES,
  EXPLORE_GROUPS,
  type DifficultyLevel,
  type ExploreGroupName,
} from '../data/categories';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { cn } from '../utils/cn';

const easeSmooth: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Phase 4 — Interactive, searchable Explore UI Gallery containing all 16 UIverse
 * categories organized across 4 groups with URL-synced search and combined filters.
 */
export function ExplorePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const prefersReduced = useReducedMotion();

  const query = searchParams.get('q') ?? '';
  const selectedGroup = (searchParams.get('group') ?? 'All') as 'All' | ExploreGroupName;
  const selectedDifficulty = (searchParams.get('difficulty') ?? 'All') as
    | 'All'
    | DifficultyLevel;

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'All') {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next, { replace: true });
  };

  const resetAllFilters = () => {
    setSearchParams({}, { replace: true });
  };

  const hasActiveFilters =
    query.trim().length > 0 || selectedGroup !== 'All' || selectedDifficulty !== 'All';

  const filteredCategories = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    return EXPLORE_CATEGORIES.filter((cat) => {
      if (selectedGroup !== 'All' && cat.group !== selectedGroup) return false;
      if (selectedDifficulty !== 'All' && cat.difficulty !== selectedDifficulty) return false;
      if (!normalized) return true;

      const haystack = [
        cat.name,
        cat.group,
        cat.shortDescription,
        cat.introduction,
        cat.difficulty,
        ...cat.technologies,
        ...cat.styleKeywords,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(normalized);
    });
  }, [query, selectedGroup, selectedDifficulty]);

  const groupedResults = useMemo(() => {
    return EXPLORE_GROUPS.map((group) => ({
      ...group,
      items: filteredCategories.filter((cat) => cat.group === group.name),
    })).filter((g) => g.items.length > 0);
  }, [filteredCategories]);

  const heroMotion = (delay: number) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.65, delay, ease: easeSmooth },
        };

  return (
    <div className="w-full py-12 sm:py-16 lg:py-20">
      <div className="mx-auto w-full max-w-(--container-wide) px-(--space-container-x)">
        {/* Minimalist Gallery Hero (inspired by curated design discovery galleries) */}
        <section aria-labelledby="explore-heading" className="mx-auto max-w-3xl text-center">
          <motion.div {...heroMotion(0.02)} className="mb-6 flex justify-center">
            <Badge
              variant="lavender"
              icon={<Sparkles className="h-3.5 w-3.5" />}
            >
              {EXPLORE_CATEGORIES.length} Curated Categories · 4 Groups
            </Badge>
          </motion.div>

          <motion.div {...heroMotion(0.08)}>
            <Heading
              as="h1"
              size="display"
              gradient
              id="explore-heading"
              className="uiverse-title-glow"
            >
              Explore the World of Interfaces.
            </Heading>
          </motion.div>

          <motion.div {...heroMotion(0.16)}>
            <Text
              variant="lead"
              className="mx-auto mt-5 max-w-2xl text-(--color-text-secondary)"
            >
              Discover creative design styles, immersive visual effects and interactive
              experiences that bring modern interfaces to life.
            </Text>
          </motion.div>

          {/* Sleek horizontal search bar */}
          <motion.div {...heroMotion(0.24)} className="mx-auto mt-10 max-w-xl">
            <label htmlFor="explore-search" className="sr-only">
              Search UI categories by name, design style, description, or technology
            </label>
            <div className="group relative flex items-center border-b border-white/25 transition-colors focus-within:border-accent-lavender">
              <Search
                aria-hidden="true"
                className="h-4 w-4 shrink-0 text-(--color-text-muted) transition-colors group-focus-within:text-accent-lavender"
              />
              <input
                id="explore-search"
                type="search"
                value={query}
                onChange={(e) => updateParam('q', e.target.value)}
                placeholder="Search by style, category, or tech (e.g. Glass, Three.js, Motion)..."
                className="w-full bg-transparent px-3.5 py-3.5 text-sm text-white placeholder:text-(--color-text-muted) focus:outline-none sm:text-base"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => updateParam('q', '')}
                  aria-label="Clear search"
                  className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-(--color-text-muted) transition-colors hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
            <p className="mt-3 font-mono text-xs text-(--color-text-muted)">
              Showing <span className="text-white">{filteredCategories.length}</span> of{' '}
              {EXPLORE_CATEGORIES.length} categories
            </p>
          </motion.div>
        </section>

        {/* Combined Filter Bar */}
        <section
          aria-label="Filter categories"
          className="surface-panel mt-12 rounded-(--radius-xl) p-4 sm:p-5"
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Group filter */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 font-mono text-[0.68rem] tracking-widest text-(--color-text-muted) uppercase">
                Group
              </span>
              {(['All', ...EXPLORE_GROUPS.map((g) => g.name)] as const).map((group) => {
                const active = selectedGroup === group;
                return (
                  <button
                    key={group}
                    type="button"
                    aria-pressed={active}
                    onClick={() => updateParam('group', group)}
                    className={cn(
                      'cursor-pointer rounded-(--radius-pill) border px-3.5 py-1.5 text-xs font-medium transition-all duration-150',
                      active
                        ? 'border-accent-lavender/50 bg-accent-purple/22 text-white shadow-(--shadow-glow-purple)'
                        : 'border-white/10 bg-white/4 text-(--color-text-secondary) hover:border-white/22 hover:text-white'
                    )}
                  >
                    {group}
                  </button>
                );
              })}
            </div>

            {/* Difficulty filter + Reset */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 font-mono text-[0.68rem] tracking-widest text-(--color-text-muted) uppercase">
                Level
              </span>
              {(['All', ...DIFFICULTY_LEVELS] as const).map((level) => {
                const active = selectedDifficulty === level;
                return (
                  <button
                    key={level}
                    type="button"
                    aria-pressed={active}
                    onClick={() => updateParam('difficulty', level)}
                    className={cn(
                      'cursor-pointer rounded-(--radius-pill) border px-3 py-1.5 text-xs font-medium transition-all duration-150',
                      active
                        ? 'border-accent-electric/50 bg-accent-electric/16 text-accent-electric'
                        : 'border-white/10 bg-white/4 text-(--color-text-secondary) hover:border-white/22 hover:text-white'
                    )}
                  >
                    {level}
                  </button>
                );
              })}

              {hasActiveFilters && (
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={resetAllFilters}
                  leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
                  className="ml-1"
                >
                  Reset
                </Button>
              )}
            </div>
          </div>
        </section>

        {/* Gallery Results */}
        <section aria-live="polite" className="mt-14 space-y-16">
          {filteredCategories.length === 0 ? (
            <Card variant="glass" padding="lg" className="mx-auto max-w-lg text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-white/14 bg-white/6 text-accent-lavender">
                <Search className="h-5 w-5" aria-hidden="true" />
              </div>
              <Heading as="h2" size="h3">
                No matching categories
              </Heading>
              <Text variant="body" className="mt-2 text-sm">
                Nothing matched{' '}
                {query ? <span className="font-medium text-white">“{query}”</span> : 'your current filters'}.
                Try broadening your search or resetting the filters.
              </Text>
              <div className="mt-6 flex justify-center">
                <Button
                  variant="primary"
                  size="md"
                  onClick={resetAllFilters}
                  leftIcon={<RotateCcw className="h-4 w-4" />}
                >
                  Clear All Filters
                </Button>
              </div>
            </Card>
          ) : (
            groupedResults.map((group) => (
              <div key={group.name}>
                <div className="mb-6 flex flex-col justify-between gap-2 border-b border-white/10 pb-4 sm:flex-row sm:items-end">
                  <div>
                    <p className="font-mono text-xs tracking-widest text-accent-lavender/85 uppercase">
                      {group.code}
                    </p>
                    <Heading as="h2" size="h2" className="mt-1">
                      {group.name}
                    </Heading>
                  </div>
                  <p className="max-w-md text-xs text-(--color-text-secondary) sm:text-right sm:text-sm">
                    {group.summary}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {group.items.map((category) => (
                    <CategoryCard key={category.slug} category={category} />
                  ))}
                </div>
              </div>
            ))
          )}
        </section>
      </div>
    </div>
  );
}
