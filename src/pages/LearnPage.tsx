import { useMemo } from 'react';
import { BookOpen, RotateCcw, Search, Sparkles, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useSearchParams } from 'react-router-dom';
import { TutorialCard } from '../components/learn/TutorialCard';
import { Badge, Button, Card, Heading, Text } from '../components/ui';
import {
  DIFFICULTY_LEVELS,
  EXPLORE_GROUPS,
  type DifficultyLevel,
  type ExploreGroupName,
} from '../data/categories';
import { TUTORIALS } from '../data/tutorials';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { cn } from '../utils/cn';

/**
 * Phase 7 — UIverse Learning Hub featuring all 16 structured UI tutorials,
 * featured guides, live search, and combined group/difficulty filters.
 */
export function LearnPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const prefersReduced = useReducedMotion();

  const query = searchParams.get('q') ?? '';
  const selectedGroup = (searchParams.get('group') ?? 'All') as 'All' | ExploreGroupName;
  const selectedDifficulty = (searchParams.get('difficulty') ?? 'All') as
    | 'All'
    | DifficultyLevel;

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'All') next.delete(key);
    else next.set(key, value);
    setSearchParams(next, { replace: true });
  };

  const resetFilters = () => setSearchParams({}, { replace: true });

  const hasActiveFilters =
    query.trim().length > 0 || selectedGroup !== 'All' || selectedDifficulty !== 'All';

  const featuredTutorials = useMemo(
    () => TUTORIALS.filter((t) => t.featured),
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TUTORIALS.filter((t) => {
      if (selectedGroup !== 'All' && t.group !== selectedGroup) return false;
      if (selectedDifficulty !== 'All' && t.difficulty !== selectedDifficulty) return false;
      if (!q) return true;
      const haystack = [
        t.name,
        t.group,
        t.summary,
        t.whatIsIt,
        t.difficulty,
        ...t.technologies,
        ...t.styleKeywords,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query, selectedGroup, selectedDifficulty]);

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
        {/* Learning Hub Hero */}
        <section aria-labelledby="learn-hub-heading" className="mx-auto max-w-3xl text-center">
          <motion.div {...heroMotion(0.02)} className="mb-6 flex justify-center">
            <Badge variant="blue" icon={<BookOpen className="h-3.5 w-3.5" />}>
              {TUTORIALS.length} Step-by-Step UI Guides
            </Badge>
          </motion.div>

          <motion.div {...heroMotion(0.08)}>
            <Heading
              as="h1"
              size="display"
              gradient
              id="learn-hub-heading"
              className="uiverse-title-glow"
            >
              Learn. Build. Create.
            </Heading>
          </motion.div>

          <motion.div {...heroMotion(0.16)}>
            <Text variant="lead" className="mx-auto mt-5 max-w-2xl text-(--color-text-secondary)">
              Understand how modern interfaces work through step-by-step guides, clean
              syntax-highlighted code examples, and direct links to live demonstrations.
            </Text>
          </motion.div>

          {/* Search input */}
          <motion.div {...heroMotion(0.24)} className="mx-auto mt-10 max-w-xl">
            <label htmlFor="learn-search" className="sr-only">
              Search tutorials and UI concepts
            </label>
            <div className="group relative flex items-center border-b border-white/25 transition-colors focus-within:border-accent-lavender">
              <Search
                aria-hidden="true"
                className="h-4 w-4 shrink-0 text-(--color-text-muted) transition-colors group-focus-within:text-accent-lavender"
              />
              <input
                id="learn-search"
                type="search"
                value={query}
                onChange={(e) => updateParam('q', e.target.value)}
                placeholder="Search tutorials, properties, or tech (e.g. GSAP, Grid, Glass)..."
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
              Showing <span className="text-white">{filtered.length}</span> of {TUTORIALS.length}{' '}
              tutorials
            </p>
          </motion.div>
        </section>

        {/* Featured Tutorials (visible when unfiltered) */}
        {!hasActiveFilters && featuredTutorials.length > 0 && (
          <section aria-labelledby="featured-tutorials-heading" className="mt-14">
            <div className="mb-6 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-accent-lavender" aria-hidden="true" />
              <Heading as="h2" size="h3" id="featured-tutorials-heading">
                Featured Tutorials
              </Heading>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {featuredTutorials.map((tutorial) => (
                <TutorialCard key={tutorial.slug} tutorial={tutorial} featured />
              ))}
            </div>
          </section>
        )}

        {/* Filter Bar */}
        <section
          aria-label="Filter tutorials"
          className="surface-panel mt-14 rounded-(--radius-xl) p-4 sm:p-5"
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 font-mono text-[0.68rem] tracking-widest text-(--color-text-muted) uppercase">
                Topic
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
                  onClick={resetFilters}
                  leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
                >
                  Reset
                </Button>
              )}
            </div>
          </div>
        </section>

        {/* All Matching Tutorials */}
        <section aria-live="polite" className="mt-10">
          {filtered.length === 0 ? (
            <Card variant="glass" padding="lg" className="mx-auto max-w-lg text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-white/14 bg-white/6 text-accent-lavender">
                <Search className="h-5 w-5" aria-hidden="true" />
              </div>
              <Heading as="h2" size="h3">
                No tutorials found
              </Heading>
              <Text variant="body" className="mt-2 text-sm">
                Nothing matched your current search or filter selection. Try clearing filters
                to browse all 16 UI guides.
              </Text>
              <div className="mt-6 flex justify-center">
                <Button
                  variant="primary"
                  size="md"
                  onClick={resetFilters}
                  leftIcon={<RotateCcw className="h-4 w-4" />}
                >
                  Clear Filters
                </Button>
              </div>
            </Card>
          ) : (
            <>
              <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-3">
                <Heading as="h2" size="h3">
                  {hasActiveFilters ? 'Matching Tutorials' : 'All 16 Tutorials'}
                </Heading>
                <span className="font-mono text-xs text-(--color-text-muted)">
                  {filtered.length} guides
                </span>
              </div>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {filtered.map((tutorial) => (
                  <TutorialCard key={tutorial.slug} tutorial={tutorial} />
                ))}
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
