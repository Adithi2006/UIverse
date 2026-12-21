import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { LEARNING_POINTS } from '../../data/homeData';
import { buttonStyles, Card, Heading, Text } from '../ui';

/**
 * Compact educational section highlighting UIverse's learning pillar alongside
 * a real design-token snippet card and link to the Learn route.
 */
export function LearnSection() {
  return (
    <section
      aria-labelledby="learn-heading"
      className="relative w-full py-(--space-section)"
    >
      <div className="mx-auto w-full max-w-(--container-wide) px-(--space-container-x)">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div data-reveal className="lg:col-span-6">
            <Text variant="eyebrow" className="mb-3">
              Learn the Craft
            </Text>
            <Heading as="h2" size="h1" id="learn-heading">
              Understand How Great UI <span className="text-brand-gradient">Works</span>
            </Heading>
            <Text variant="body" className="mt-4 max-w-lg">
              Every visual effect in UIverse is built to be studied, understood, and
              adapted—turning inspiration directly into practical frontend skill.
            </Text>

            <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {LEARNING_POINTS.map((point) => (
                <li key={point.id} className="flex items-start gap-3">
                  <CheckCircle2
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent-electric"
                  />
                  <div>
                    <p className="text-sm font-medium text-white">{point.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-(--color-text-secondary)">
                      {point.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-9">
              <Link
                to="/learn"
                className={buttonStyles({ variant: 'secondary', size: 'md' })}
              >
                <span>Explore Learning Path</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div data-reveal className="lg:col-span-6">
            <Card variant="gradient" padding="none" className="overflow-hidden">
              <div className="flex items-center justify-between border-b border-white/10 bg-white/4 px-5 py-3">
                <div className="flex items-center gap-2" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/18" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/12" />
                </div>
                <span className="font-mono text-xs text-(--color-text-muted)">
                  tokens.css
                </span>
              </div>
              <pre className="overflow-x-auto p-6 font-mono text-xs leading-7 text-(--color-text-secondary) sm:text-[0.82rem]">
                <code>
                  <span className="text-accent-lavender">:root</span> {'{\n'}
                  {'  '}
                  <span className="text-accent-electric">--color-bg-obsidian</span>:{' '}
                  <span className="text-white">#05050a</span>;{'\n'}
                  {'  '}
                  <span className="text-accent-electric">--color-accent-purple</span>:{' '}
                  <span className="text-white">#8b5cf6</span>;{'\n'}
                  {'  '}
                  <span className="text-accent-electric">--color-accent-electric</span>:{' '}
                  <span className="text-white">#38bdf8</span>;{'\n'}
                  {'  '}
                  <span className="text-accent-electric">--ease-smooth</span>:{' '}
                  <span className="text-(--color-accent-peach)">
                    cubic-bezier(0.22, 1, 0.36, 1)
                  </span>
                  ;{'\n'}
                  {'}\n\n'}
                  <span className="text-accent-lavender">.surface-glass</span> {'{\n'}
                  {'  '}
                  <span className="text-accent-electric">backdrop-filter</span>:{' '}
                  <span className="text-white">blur(22px)</span>;{'\n'}
                  {'  '}
                  <span className="text-accent-electric">border</span>:{' '}
                  <span className="text-white">1px solid rgba(196, 181, 253, 0.18)</span>;{'\n'}
                  {'}'}
                </code>
              </pre>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
