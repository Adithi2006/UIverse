import { ArrowLeft, BookOpen, CheckCircle2, ChevronRight, Lightbulb } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { CategoryCard } from '../components/explore/CategoryCard';
import { Badge, buttonStyles, Card, CardTitle, Heading, Text } from '../components/ui';
import { getCategoryBySlug, getRelatedCategories } from '../data/categories';
import { InteractiveCategoryDemo } from '../demos/DemoRegistry';

/**
 * Reusable dynamic detail & live demonstration page for all 16 UIverse categories
 * (`/explore/:slug`).
 */
export function CategoryDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const category = getCategoryBySlug(slug);

  if (!category) {
    return (
      <div className="mx-auto flex w-full max-w-xl flex-1 items-center justify-center px-(--space-container-x) py-20">
        <Card variant="glass" padding="lg" className="w-full text-center">
          <div className="flex justify-center">
            <Badge variant="violet" className="font-mono">
              Category Not Found
            </Badge>
          </div>
          <Heading as="h1" size="h2" className="mt-5">
            Unknown UI Category
          </Heading>
          <Text variant="body" className="mt-3 text-sm">
            We couldn’t find a category matching{' '}
            <span className="font-mono text-white">“{slug}”</span>.
          </Text>
          <div className="mt-8 flex justify-center">
            <Link to="/explore" className={buttonStyles({ variant: 'primary', size: 'md' })}>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Explore</span>
            </Link>
          </div>
        </Card>
      </div>
    );
  }

  const related = getRelatedCategories(category);

  return (
    <div className="w-full py-10 sm:py-14 lg:py-16">
      <div className="mx-auto w-full max-w-(--container-wide) px-(--space-container-x)">
        {/* Accessible Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex flex-wrap items-center gap-2 font-mono text-xs text-(--color-text-muted)">
            <li>
              <Link to="/" className="transition-colors hover:text-white">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5" />
            </li>
            <li>
              <Link to="/explore" className="transition-colors hover:text-white">
                Explore
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5" />
            </li>
            <li aria-current="page" className="text-accent-lavender">
              {category.name}
            </li>
          </ol>
        </nav>

        {/* Category Header */}
        <header className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge variant="lavender">
                {category.groupCode} · {category.group}
              </Badge>
              <Badge variant={category.difficultyVariant}>{category.difficulty}</Badge>
              <span className="font-mono text-xs text-(--color-text-muted)">
                #{category.number}
              </span>
            </div>

            <Heading as="h1" size="display" gradient className="uiverse-title-glow mt-5">
              {category.name}
            </Heading>

            <Text variant="lead" className="mt-4 max-w-2xl text-(--color-text-secondary)">
              {category.introduction}
            </Text>
          </div>

          <div className="flex shrink-0 flex-wrap gap-3">
            <Link
              to={`/learn/${category.slug}`}
              className={buttonStyles({ variant: 'primary', size: 'md' })}
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>Learn How It Works</span>
            </Link>
            <Link
              to="/explore"
              className={buttonStyles({ variant: 'secondary', size: 'md' })}
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Explore</span>
            </Link>
          </div>
        </header>

        {/* Phase 5: Live Interactive Demonstration */}
        <section
          aria-label={`Interactive ${category.name} demonstration`}
          className="mt-10 sm:mt-12"
        >
          <InteractiveCategoryDemo slug={category.slug} />
        </section>

        {/* Details & Explanation Grid */}
        <section
          aria-label={`${category.name} technical breakdown`}
          className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12"
        >
          {/* How It Works */}
          <Card variant="gradient" padding="md" className="lg:col-span-7">
            <div className="mb-3 flex items-center gap-2.5 text-accent-lavender">
              <Lightbulb className="h-4 w-4" aria-hidden="true" />
              <span className="type-eyebrow">How It Works</span>
            </div>
            <CardTitle className="text-xl">Core Implementation Concept</CardTitle>
            <Text variant="body" className="mt-3">
              {category.howItWorks}
            </Text>
            <div className="mt-5">
              <Link
                to={`/learn/${category.slug}#code-examples`}
                className="inline-flex items-center gap-1.5 font-mono text-xs text-accent-electric transition-colors hover:text-white"
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>View implementation &amp; code examples →</span>
              </Link>
            </div>
          </Card>

          {/* Technologies Involved */}
          <Card variant="glass" padding="md" className="lg:col-span-5">
            <p className="type-eyebrow mb-3 text-accent-electric">Technologies Involved</p>
            <CardTitle className="text-xl">Recommended Stack</CardTitle>
            <p className="mt-2 text-xs text-(--color-text-muted)">
              Click any technology to filter matching categories in Explore.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {category.technologies.map((tech) => (
                <Link
                  key={tech}
                  to={`/explore?q=${encodeURIComponent(tech)}`}
                  className="rounded-(--radius-pill) border border-white/15 bg-white/6 px-3.5 py-1.5 font-mono text-xs text-white transition-colors hover:border-accent-lavender/50 hover:bg-accent-purple/20"
                >
                  {tech}
                </Link>
              ))}
            </div>
            <div className="mt-6 border-t border-white/8 pt-4">
              <span className="font-mono text-xs text-(--color-text-muted)">
                Difficulty level:{' '}
              </span>
              <Badge variant={category.difficultyVariant} className="ml-1">
                {category.difficulty}
              </Badge>
            </div>
          </Card>

          {/* Main Characteristics */}
          <Card variant="standard" padding="md" className="lg:col-span-4">
            <p className="type-eyebrow mb-3 text-accent-lavender">Main Characteristics</p>
            <ul className="space-y-3">
              {category.characteristics.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-(--color-text-secondary)"
                >
                  <CheckCircle2
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent-violet"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>

          {/* Advantages */}
          <Card variant="standard" padding="md" className="lg:col-span-4">
            <p className="type-eyebrow mb-3 text-accent-electric">Advantages</p>
            <ul className="space-y-3">
              {category.advantages.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-(--color-text-secondary)"
                >
                  <CheckCircle2
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-(--color-status-success)"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>

          {/* Common Use Cases */}
          <Card variant="standard" padding="md" className="lg:col-span-4">
            <p className="type-eyebrow mb-3 text-(--color-accent-peach)">Common Use Cases</p>
            <ul className="space-y-3">
              {category.useCases.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-(--color-text-secondary)"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-(--color-accent-peach)"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>
        </section>

        {/* Related Categories */}
        {related.length > 0 && (
          <section aria-labelledby="related-heading" className="mt-20">
            <div className="mb-8 flex items-end justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <Text variant="eyebrow" className="mb-1">
                  Continue Exploring
                </Text>
                <Heading as="h2" size="h2" id="related-heading">
                  Related Categories
                </Heading>
              </div>
              <Link
                to="/explore"
                className={buttonStyles({ variant: 'ghost', size: 'sm' })}
              >
                View all 16
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((rel) => (
                <CategoryCard key={rel.slug} category={rel} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
