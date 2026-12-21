import type { CSSProperties } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { buttonStyles, Heading, Text } from '../ui';

const CTA_PARTICLES = [
  { left: '12%', top: '26%', size: 3, color: '#c4b5fd', dx: '18px', dy: '-30px', duration: '9s', delay: '0s' },
  { left: '24%', top: '76%', size: 3.5, color: '#38bdf8', dx: '-16px', dy: '-36px', duration: '11s', delay: '-2s' },
  { left: '78%', top: '24%', size: 3, color: '#f6b392', dx: '-20px', dy: '28px', duration: '10s', delay: '-3s' },
  { left: '86%', top: '70%', size: 4, color: '#a855f7', dx: '14px', dy: '-34px', duration: '12s', delay: '-1s' },
  { left: '54%', top: '18%', size: 2.5, color: '#f8fafc', dx: '16px', dy: '-22px', duration: '8s', delay: '-4s' },
];

/**
 * Closing cinematic call-to-action band leading users into the Explore experience.
 */
export function FinalCtaSection() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="relative w-full pt-12 pb-24 sm:pb-32"
    >
      <div className="mx-auto w-full max-w-(--container-wide) px-(--space-container-x)">
        <div
          data-reveal
          className="card-gradient-surface relative overflow-hidden rounded-2xl border border-accent-lavender/28 px-7 py-16 text-center sm:px-14 sm:py-22"
        >
          {/* Top specular rim highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-16 top-0 h-px bg-linear-to-r from-transparent via-accent-lavender/80 to-transparent"
          />

          {/* Soft atmospheric glow pool */}
          <div
            aria-hidden="true"
            className="anim-aurora pointer-events-none absolute left-1/2 top-1/2 h-72 w-md -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-purple/22 blur-3xl sm:w-2xl"
          />

          {/* Subtle drifting embers */}
          {CTA_PARTICLES.map((p, idx) => (
            <span
              key={idx}
              aria-hidden="true"
              className="anim-particle pointer-events-none absolute rounded-full"
              style={
                {
                  left: p.left,
                  top: p.top,
                  width: `${p.size}px`,
                  height: `${p.size}px`,
                  backgroundColor: p.color,
                  boxShadow: `0 0 ${p.size * 4}px ${p.color}`,
                  '--dx': p.dx,
                  '--dy': p.dy,
                  '--duration': p.duration,
                  '--delay': p.delay,
                } as CSSProperties
              }
            />
          ))}

          <div className="relative z-10 mx-auto max-w-2xl">
            <Text variant="eyebrow" className="mb-4">
              Ready to Begin
            </Text>
            <Heading as="h2" size="h1" id="cta-heading" gradient className="uiverse-title-glow">
              Your Next Creative Experience Starts Here.
            </Heading>
            <Text variant="lead" className="mx-auto mt-5 max-w-lg text-(--color-text-secondary)">
              Explore new possibilities. Experiment with interfaces. Bring your ideas to life.
            </Text>
            <div className="mt-9 flex justify-center">
              <Link
                to="/explore"
                className={buttonStyles({ variant: 'primary', size: 'lg' })}
              >
                <span>Start Exploring</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
