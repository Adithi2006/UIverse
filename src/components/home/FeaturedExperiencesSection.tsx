import { useRef, type CSSProperties, type PointerEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FEATURED_EXPERIENCES, type FeaturedExperience } from '../../data/homeData';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import {
  Badge,
  buttonStyles,
  Card,
  CardDescription,
  CardFooter,
  CardTitle,
  Heading,
  Text,
} from '../ui';

function ExperiencePreview({ id }: { id: FeaturedExperience['id'] }) {
  if (id === 'glassmorphism') {
    return (
      <div className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-[#080a18]">
        <div
          aria-hidden="true"
          className="absolute -left-6 top-2 h-28 w-28 rounded-full bg-accent-purple/45 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="absolute -right-4 bottom-0 h-24 w-24 rounded-full bg-accent-electric/35 blur-2xl"
        />
        <div className="relative h-24 w-44 rounded-xl border border-white/22 bg-white/8 p-4 shadow-2xl backdrop-blur-xl transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-105 motion-reduce:transform-none">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-accent-lavender/80" />
            <span className="h-2 w-16 rounded-full bg-white/25" />
          </div>
          <div className="mt-4 h-2 w-28 rounded-full bg-white/18" />
          <div className="mt-2 h-2 w-20 rounded-full bg-white/12" />
        </div>
      </div>
    );
  }

  if (id === '3d-interfaces') {
    return (
      <div className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-[#080a18]">
        <div
          aria-hidden="true"
          className="absolute h-32 w-32 rounded-full bg-accent-indigo/30 blur-2xl"
        />
        <svg
          viewBox="0 0 140 120"
          fill="none"
          aria-hidden="true"
          className="relative h-32 w-36 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6 motion-reduce:transform-none"
        >
          <polygon
            points="70,10 120,38 120,84 70,112 20,84 20,38"
            fill="rgba(139,92,246,0.22)"
            stroke="rgba(196,181,253,0.75)"
            strokeWidth="1.2"
          />
          <polygon
            points="70,10 120,38 70,64 20,38"
            fill="rgba(147,197,253,0.28)"
            stroke="rgba(224,242,254,0.8)"
            strokeWidth="1"
          />
          <polygon
            points="70,64 120,38 120,84 70,112"
            fill="rgba(246,179,146,0.18)"
            stroke="rgba(255,212,184,0.72)"
            strokeWidth="1"
          />
          <line x1="70" y1="64" x2="70" y2="112" stroke="rgba(255,255,255,0.6)" strokeWidth="1" />
        </svg>
      </div>
    );
  }

  if (id === 'particle-effects') {
    const dots = [
      { left: '16%', top: '28%', s: 6, c: '#c4b5fd', d: '0s' },
      { left: '30%', top: '62%', s: 5, c: '#38bdf8', d: '-1.2s' },
      { left: '46%', top: '26%', s: 8, c: '#f6b392', d: '-2s' },
      { left: '62%', top: '54%', s: 6, c: '#a855f7', d: '-0.8s' },
      { left: '78%', top: '30%', s: 5, c: '#7dd3fc', d: '-2.6s' },
      { left: '84%', top: '72%', s: 7, c: '#c084fc', d: '-1.6s' },
      { left: '22%', top: '78%', s: 4, c: '#fff7ed', d: '-3s' },
      { left: '54%', top: '78%', s: 5, c: '#818cf8', d: '-0.4s' },
    ];
    return (
      <div className="relative h-44 w-full overflow-hidden rounded-lg border border-white/10 bg-[#080a18]">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_55%_45%,rgba(139,92,246,0.28),transparent_68%)]"
        />
        {dots.map((dot, idx) => (
          <span
            key={idx}
            aria-hidden="true"
            className="anim-particle absolute rounded-full"
            style={
              {
                left: dot.left,
                top: dot.top,
                width: `${dot.s}px`,
                height: `${dot.s}px`,
                backgroundColor: dot.c,
                boxShadow: `0 0 ${dot.s * 3}px ${dot.c}`,
                '--dx': `${idx % 2 === 0 ? 16 : -16}px`,
                '--dy': `${idx % 3 === 0 ? -24 : 20}px`,
                '--duration': `${6 + (idx % 4)}s`,
                '--delay': dot.d,
              } as CSSProperties
            }
          />
        ))}
      </div>
    );
  }

  return (
    <div className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-[#080a18]">
      <div className="relative h-28 w-44">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-16 rounded-lg border border-white/10 bg-accent-indigo/22 transition-transform duration-500 group-hover:-translate-y-2 motion-reduce:transform-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-4 top-6 h-16 rounded-lg border border-accent-lavender/30 bg-accent-purple/28 backdrop-blur-md transition-transform duration-500 group-hover:-translate-y-0.5 motion-reduce:transform-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-8 top-12 h-16 rounded-lg border border-accent-electric/40 bg-linear-to-r from-accent-purple/35 to-accent-blue/35 backdrop-blur-lg transition-transform duration-500 group-hover:translate-y-1.5 motion-reduce:transform-none"
        />
      </div>
    </div>
  );
}

function TiltExperienceCard({ experience }: { experience: FeaturedExperience }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || event.pointerType !== 'mouse') return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty('--tilt-y', `${(px * 8).toFixed(2)}deg`);
    el.style.setProperty('--tilt-x', `${(-py * 8).toFixed(2)}deg`);
  };

  const handlePointerLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--tilt-x', '0deg');
    el.style.setProperty('--tilt-y', '0deg');
  };

  return (
    <div
      data-stagger-item
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="tilt-card group h-full"
    >
      <Card variant="interactive" padding="md" className="flex h-full flex-col">
        <ExperiencePreview id={experience.id} />

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs tracking-wider text-accent-lavender/85 uppercase">
            {experience.category}
          </span>
          <Badge variant={experience.difficultyVariant}>{experience.difficulty}</Badge>
        </div>

        <CardTitle className="mt-3 text-xl">{experience.title}</CardTitle>
        <CardDescription className="mt-2 flex-1">{experience.description}</CardDescription>

        <CardFooter className="mt-6 pt-4">
          <Link
            to={experience.to}
            className={buttonStyles({ variant: 'secondary', size: 'sm' })}
          >
            <span>{experience.actionLabel}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </CardFooter>
      </Card>
    </div>
  );
}

/**
 * Showcase grid highlighting four flagship UIverse experience themes.
 * Each card routes cleanly to an existing route (full demos arrive in future phases).
 */
export function FeaturedExperiencesSection() {
  return (
    <section
      aria-labelledby="featured-heading"
      className="relative w-full py-(--space-section)"
    >
      <div className="mx-auto w-full max-w-(--container-wide) px-(--space-container-x)">
        <div
          data-reveal
          className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end"
        >
          <div className="max-w-xl">
            <Text variant="eyebrow" className="mb-3">
              Curated Showcase
            </Text>
            <Heading as="h2" size="h1" id="featured-heading">
              Experiences Worth <span className="text-brand-gradient">Exploring</span>
            </Heading>
          </div>
          <Link
            to="/explore"
            className={buttonStyles({ variant: 'ghost', size: 'md' })}
          >
            <span>View all routes</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div
          data-stagger-group
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          {FEATURED_EXPERIENCES.map((experience) => (
            <TiltExperienceCard key={experience.id} experience={experience} />
          ))}
        </div>
      </div>
    </section>
  );
}
