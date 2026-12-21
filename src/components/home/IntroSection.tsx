import { BookOpen, Compass, FlaskConical, Hammer } from 'lucide-react';
import { JOURNEY_PILLARS } from '../../data/homeData';
import { Card, CardDescription, CardIcon, CardTitle, Heading, Text } from '../ui';

const ICONS = {
  explore: Compass,
  experiment: FlaskConical,
  learn: BookOpen,
  create: Hammer,
} as const;

/**
 * Introduction section presenting UIverse's four-stage learning journey:
 * Explore → Experiment → Learn → Create.
 */
export function IntroSection() {
  return (
    <section
      aria-labelledby="intro-heading"
      className="relative w-full py-(--space-section)"
    >
      <div className="mx-auto w-full max-w-(--container-wide) px-(--space-container-x)">
        <div data-reveal className="mx-auto max-w-2xl text-center">
          <Text variant="eyebrow" className="mb-3">
            The UIverse Journey
          </Text>
          <Heading as="h2" size="h1" id="intro-heading">
            Explore. Experiment. <span className="text-brand-gradient">Create.</span>
          </Heading>
          <Text variant="lead" className="mt-5 text-(--color-text-secondary)">
            One creative space to explore modern interface design, experiment with
            interactive effects, and learn how beautiful digital experiences are built.
          </Text>
        </div>

        <div
          data-stagger-group
          className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {JOURNEY_PILLARS.map((pillar) => {
            const Icon = ICONS[pillar.id as keyof typeof ICONS] ?? Compass;
            return (
              <div key={pillar.id} data-stagger-item>
                <Card variant="feature" padding="md" className="flex h-full flex-col">
                  <div className="mb-5 flex items-center justify-between">
                    <CardIcon className="mb-0">
                      <Icon className="h-5 w-5" />
                    </CardIcon>
                    <span className="font-mono text-xs tracking-widest text-(--color-text-muted)">
                      {pillar.step}
                    </span>
                  </div>
                  <CardTitle className="tracking-wide">{pillar.label}</CardTitle>
                  <CardDescription className="mt-2">{pillar.description}</CardDescription>
                </Card>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
