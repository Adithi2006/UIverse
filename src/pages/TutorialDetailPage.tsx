import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  ExternalLink,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { CodeExampleBlock } from '../components/learn/CodeExampleBlock';
import { TutorialCard } from '../components/learn/TutorialCard';
import { Badge, buttonStyles, Card, Heading, Text } from '../components/ui';
import {
  getAdjacentTutorials,
  getRelatedTutorials,
  getTutorialBySlug,
} from '../data/tutorials';

const TOC_ITEMS = [
  { id: 'overview', label: 'What is it?' },
  { id: 'how-it-works', label: 'How it works' },
  { id: 'steps', label: 'Step-by-step guide' },
  { id: 'code-examples', label: 'Code examples' },
  { id: 'mistakes', label: 'Common mistakes' },
  { id: 'use-cases', label: 'Real-world use cases' },
  { id: 'related', label: 'Related tutorials' },
];

export function TutorialDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const tutorial = getTutorialBySlug(slug);

  if (!tutorial) {
    return (
      <div className="mx-auto flex w-full max-w-xl flex-1 items-center justify-center px-(--space-container-x) py-20">
        <Card variant="glass" padding="lg" className="w-full text-center">
          <div className="flex justify-center">
            <Badge variant="violet" className="font-mono">
              Tutorial Not Found
            </Badge>
          </div>
          <Heading as="h1" size="h2" className="mt-5">
            Unknown Tutorial
          </Heading>
          <Text variant="body" className="mt-3 text-sm">
            No learning guide matches <span className="font-mono text-white">“{slug}”</span>.
          </Text>
          <div className="mt-8 flex justify-center">
            <Link to="/learn" className={buttonStyles({ variant: 'primary', size: 'md' })}>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Learn</span>
            </Link>
          </div>
        </Card>
      </div>
    );
  }

  const { prev, next } = getAdjacentTutorials(tutorial.slug);
  const related = getRelatedTutorials(tutorial);

  return (
    <div className="w-full py-10 sm:py-14 lg:py-16">
      <div className="mx-auto w-full max-w-(--container-wide) px-(--space-container-x)">
        {/* Breadcrumb */}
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
              <Link to="/learn" className="transition-colors hover:text-white">
                Learn
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5" />
            </li>
            <li aria-current="page" className="text-accent-lavender">
              {tutorial.name}
            </li>
          </ol>
        </nav>

        {/* Tutorial Hero */}
        <header className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge variant="lavender">{tutorial.group}</Badge>
              <Badge variant={tutorial.difficultyVariant}>{tutorial.difficulty}</Badge>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-(--color-text-muted)">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {tutorial.readTime}
              </span>
            </div>

            <Heading as="h1" size="display" gradient className="uiverse-title-glow mt-5">
              {tutorial.name}
            </Heading>

            <Text variant="lead" className="mt-4 max-w-2xl text-(--color-text-secondary)">
              {tutorial.introduction}
            </Text>
          </div>

          <div className="flex shrink-0 flex-wrap gap-3">
            <Link
              to={`/explore/${tutorial.slug}`}
              className={buttonStyles({ variant: 'primary', size: 'md' })}
            >
              <span>Open Live Demo</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/learn"
              className={buttonStyles({ variant: 'secondary', size: 'md' })}
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>All Guides</span>
            </Link>
          </div>
        </header>

        {/* Main Content + Sticky Table of Contents */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Table of Contents */}
          <aside className="lg:col-span-3">
            <nav
              aria-label="Tutorial table of contents"
              className="surface-panel rounded-(--radius-xl) p-5 lg:sticky lg:top-24"
            >
              <p className="font-mono text-[0.68rem] tracking-widest text-accent-electric uppercase">
                On this page
              </p>
              <ul className="mt-4 space-y-2">
                {TOC_ITEMS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="block rounded-md px-2.5 py-1.5 text-xs text-(--color-text-secondary) transition-colors hover:bg-white/6 hover:text-white sm:text-sm"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-6 border-t border-white/10 pt-4">
                <p className="font-mono text-[0.68rem] tracking-widest text-(--color-text-muted) uppercase">
                  Technologies
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {tutorial.technologies.map((tech) => (
                    <Link
                      key={tech}
                      to={`/learn?q=${encodeURIComponent(tech)}`}
                      className="rounded-full border border-white/12 bg-white/4 px-2.5 py-0.5 font-mono text-[0.68rem] text-white transition-colors hover:border-accent-lavender/50 hover:bg-accent-purple/20"
                    >
                      {tech}
                    </Link>
                  ))}
                </div>
              </div>
            </nav>
          </aside>

          {/* Article Body */}
          <article className="space-y-12 lg:col-span-9">
            {/* What is this UI concept? */}
            <section id="overview" className="scroll-mt-24">
              <Text variant="eyebrow" className="mb-2">
                Concept Overview
              </Text>
              <Heading as="h2" size="h2">
                What is {tutorial.name}?
              </Heading>
              <Text variant="body" className="mt-3">
                {tutorial.whatIsIt}
              </Text>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {tutorial.characteristics.map((char) => (
                  <div
                    key={char}
                    className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/4 p-4 text-sm text-(--color-text-secondary)"
                  >
                    <CheckCircle2
                      aria-hidden="true"
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent-violet"
                    />
                    <span>{char}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* How does it work? */}
            <section id="how-it-works" className="scroll-mt-24">
              <Card variant="gradient" padding="md">
                <Text variant="eyebrow" className="mb-2 text-accent-electric">
                  Under the Hood
                </Text>
                <Heading as="h2" size="h3">
                  How Does It Work?
                </Heading>
                <Text variant="body" className="mt-3">
                  {tutorial.howItWorks}
                </Text>
              </Card>
            </section>

            {/* Step-by-Step Guide */}
            <section id="steps" className="scroll-mt-24">
              <Text variant="eyebrow" className="mb-2">
                Implementation Path
              </Text>
              <Heading as="h2" size="h2">
                Step-by-Step Guide
              </Heading>
              <ol className="mt-6 space-y-4">
                {tutorial.steps.map((step, idx) => (
                  <li
                    key={step.title}
                    className="surface-panel flex items-start gap-4 rounded-xl p-5"
                  >
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-accent-lavender/35 bg-accent-purple/20 font-mono text-xs font-bold text-accent-lavender">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 className="font-display text-base font-semibold text-white">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-(--color-text-secondary)">
                        {step.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            {/* Code Examples */}
            <section id="code-examples" className="scroll-mt-24 space-y-6">
              <div>
                <Text variant="eyebrow" className="mb-2">
                  Hands-On Code
                </Text>
                <Heading as="h2" size="h2">
                  Practical Code Examples
                </Heading>
              </div>
              {tutorial.examples.map((example) => (
                <CodeExampleBlock key={example.heading} example={example} />
              ))}
            </section>

            {/* Common Mistakes */}
            <section id="mistakes" className="scroll-mt-24">
              <Text variant="eyebrow" className="mb-2 text-(--color-accent-peach)">
                Watch Out For
              </Text>
              <Heading as="h2" size="h2">
                Common Mistakes
              </Heading>
              <ul className="mt-5 space-y-3">
                {tutorial.commonMistakes.map((mistake) => (
                  <li
                    key={mistake}
                    className="flex items-start gap-3 rounded-xl border border-(--color-accent-peach)/22 bg-(--color-accent-peach)/6 p-4 text-sm text-(--color-text-secondary)"
                  >
                    <AlertTriangle
                      aria-hidden="true"
                      className="mt-0.5 h-4 w-4 shrink-0 text-(--color-accent-peach)"
                    />
                    <span>{mistake}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Real-World Use Cases */}
            <section id="use-cases" className="scroll-mt-24">
              <Text variant="eyebrow" className="mb-2">
                Where It Shines
              </Text>
              <Heading as="h2" size="h2">
                Real-World Use Cases
              </Heading>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {tutorial.useCases.map((useCase) => (
                  <Card key={useCase} variant="standard" padding="sm">
                    <p className="text-sm leading-relaxed text-white/90">{useCase}</p>
                  </Card>
                ))}
              </div>
            </section>

            {/* Previous / Next Navigation */}
            <nav
              aria-label="Tutorial pagination"
              className="grid grid-cols-1 gap-4 border-t border-white/10 pt-8 sm:grid-cols-2"
            >
              {prev ? (
                <Link
                  to={`/learn/${prev.slug}`}
                  className="surface-panel group flex flex-col gap-1 rounded-xl p-5 transition-all hover:border-accent-lavender/45"
                >
                  <span className="inline-flex items-center gap-1.5 font-mono text-[0.68rem] tracking-widest text-(--color-text-muted) uppercase">
                    <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
                    Previous
                  </span>
                  <span className="font-display text-lg font-semibold text-white group-hover:text-accent-lavender">
                    {prev.name}
                  </span>
                </Link>
              ) : (
                <div />
              )}

              {next ? (
                <Link
                  to={`/learn/${next.slug}`}
                  className="surface-panel group flex flex-col items-end gap-1 rounded-xl p-5 text-right transition-all hover:border-accent-lavender/45"
                >
                  <span className="inline-flex items-center gap-1.5 font-mono text-[0.68rem] tracking-widest text-(--color-text-muted) uppercase">
                    Next
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                  <span className="font-display text-lg font-semibold text-white group-hover:text-accent-lavender">
                    {next.name}
                  </span>
                </Link>
              ) : (
                <div />
              )}
            </nav>

            {/* Related Tutorials */}
            {related.length > 0 && (
              <section id="related" className="scroll-mt-24 pt-4">
                <Heading as="h2" size="h2" className="mb-6">
                  Related Tutorials
                </Heading>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {related.map((rel) => (
                    <TutorialCard key={rel.slug} tutorial={rel} />
                  ))}
                </div>
              </section>
            )}
          </article>
        </div>
      </div>
    </div>
  );
}
