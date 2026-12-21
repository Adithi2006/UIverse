import {
  ArrowRight,
  BookOpen,
  Box,
  Compass,
  FlaskConical,
  Hammer,
  Layers,
  Sparkles,
} from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import {
  Badge,
  buttonStyles,
  Card,
  CardDescription,
  CardIcon,
  CardTitle,
  Heading,
  Text,
} from '../components/ui';
import { useReducedMotion } from '../hooks/useReducedMotion';

const WHY_ITEMS = [
  'Interactive UI exploration across 16 curated categories.',
  'Practical real-time experimentation with live code output.',
  'Beginner-friendly explanations paired with working examples.',
  'Reusable React, TypeScript, and Tailwind v4 components.',
  'Authentic implementation patterns—zero paid APIs or lock-in.',
];

const CAPABILITIES = [
  {
    icon: Compass,
    title: 'Explore 16 UI Categories',
    desc: 'Browse Visual Design, Motion, Advanced Visual, and Layout galleries with live search and filters.',
    to: '/explore',
  },
  {
    icon: FlaskConical,
    title: 'Experiment in Creative Playground',
    desc: 'Customize glass, gradients, shadows, buttons, type, animations, backgrounds, and 3D objects live.',
    to: '/playground',
  },
  {
    icon: Box,
    title: 'Discover Immersive 3D',
    desc: 'Rotate, zoom, light, and switch materials on real-time Three.js meshes in the 3D Lab.',
    to: '/3d-lab',
  },
  {
    icon: BookOpen,
    title: 'Learn With Code Examples',
    desc: 'Step-by-step guides with syntax-highlighted snippets, property breakdowns, and common pitfalls.',
    to: '/learn',
  },
  {
    icon: Layers,
    title: 'Reuse UI Components',
    desc: 'Test accessible buttons, cards, forms, overlays, tabs, and feedback widgets with copyable code.',
    to: '/components',
  },
];

// Verified directly from package.json
const TECH_STACK = [
  { name: 'React', version: '19.3', role: 'Component architecture & state' },
  { name: 'Vite', version: '8.4', role: 'Fast dev server & code-split bundling' },
  { name: 'TypeScript', version: '7.1', role: 'Strict type safety across the codebase' },
  { name: 'Tailwind CSS', version: '4.3', role: 'Utility-first styling via @tailwindcss/vite' },
  { name: 'React Router DOM', version: '7.18', role: 'Dynamic client-side routing' },
  { name: 'Three.js', version: '0.187', role: 'Real-time WebGL graphics & GLSL shaders' },
  { name: 'React Three Fiber', version: '9.8', role: 'Declarative 3D scenes inside React' },
  { name: 'Motion', version: '15.0', role: 'Smooth React transitions & micro-interactions' },
  { name: 'GSAP', version: '3.15', role: 'ScrollTrigger choreography on the homepage' },
  { name: 'Lucide React', version: '1.94', role: 'Consistent open-source icon set' },
];

const PHILOSOPHY_STEPS = [
  { num: '01', title: 'Learn', desc: 'Grasp how modern visual effects and layout systems actually work under the hood.' },
  { num: '02', title: 'Experiment', desc: 'Adjust sliders, colors, blur, motion, and lighting directly in live sandboxes.' },
  { num: '03', title: 'Build', desc: 'Copy clean, accessible code snippets straight into your own frontend projects.' },
  { num: '04', title: 'Create', desc: 'Combine styles, motion, and depth to invent memorable digital experiences.' },
];

export function AboutPage() {
  const prefersReduced = useReducedMotion();

  const reveal = prefersReduced
    ? {}
    : {
        initial: { opacity: 0, y: 22 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.2 },
        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
      };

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
      <div className="mx-auto w-full max-w-(--container-wide) space-y-24 px-(--space-container-x)">
        {/* 1. Hero Section */}
        <section aria-labelledby="about-heading" className="mx-auto max-w-3xl text-center">
          <motion.div {...heroMotion(0.02)} className="mb-6 flex justify-center">
            <Badge variant="lavender" icon={<Sparkles className="h-3.5 w-3.5" />}>
              About UIverse
            </Badge>
          </motion.div>
          <motion.div {...heroMotion(0.08)}>
            <Heading
              as="h1"
              size="display"
              gradient
              id="about-heading"
              className="uiverse-title-glow"
            >
              Beyond Interfaces.
              <br />
              Into Experiences.
            </Heading>
          </motion.div>
          <motion.div {...heroMotion(0.16)}>
            <Text variant="lead" className="mx-auto mt-6 max-w-2xl text-(--color-text-secondary)">
              UIverse is a free, open-source interactive frontend platform where students and
              developers explore design styles, experiment with real-time visual effects, and
              turn inspiration into working code.
            </Text>
          </motion.div>
          <motion.div
            {...heroMotion(0.24)}
            className="mt-9 flex flex-wrap items-center justify-center gap-3.5"
          >
            <Link to="/explore" className={buttonStyles({ variant: 'primary', size: 'lg' })}>
              <span>Explore Gallery</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to="/playground" className={buttonStyles({ variant: 'secondary', size: 'lg' })}>
              Open Playground
            </Link>
          </motion.div>
        </section>

        {/* 2. Our Mission & 3. Why UIverse? */}
        <motion.section
          {...reveal}
          aria-labelledby="mission-heading"
          className="grid grid-cols-1 gap-6 lg:grid-cols-12"
        >
          <Card variant="gradient" padding="lg" className="flex flex-col justify-center lg:col-span-6">
            <Text variant="eyebrow" className="mb-3">
              Our Mission
            </Text>
            <Heading as="h2" size="h2" id="mission-heading">
              Making modern UI craft approachable for everyone.
            </Heading>
            <Text variant="body" className="mt-4">
              Great interfaces shouldn’t feel like secret magic. UIverse exists to demystify
              glassmorphism, spatial 3D, shaders, scroll choreography, and responsive design
              systems by letting learners touch, adjust, and inspect every detail firsthand—at
              zero cost.
            </Text>
          </Card>

          <Card variant="glass" padding="lg" className="lg:col-span-6">
            <Text variant="eyebrow" className="mb-3 text-accent-electric">
              Why UIverse?
            </Text>
            <Heading as="h2" size="h3">
              Built for hands-on discovery
            </Heading>
            <ul className="mt-5 space-y-3.5">
              {WHY_ITEMS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-relaxed text-(--color-text-secondary)"
                >
                  <Hammer
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent-lavender"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>
        </motion.section>

        {/* 4. What You Can Do */}
        <motion.section {...reveal} aria-labelledby="capabilities-heading">
          <div className="mb-10 max-w-2xl">
            <Text variant="eyebrow" className="mb-2">
              Platform Overview
            </Text>
            <Heading as="h2" size="h1" id="capabilities-heading">
              What You Can <span className="text-brand-gradient">Do</span>
            </Heading>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CAPABILITIES.map((cap) => (
              <Link
                key={cap.title}
                to={cap.to}
                className="group block rounded-(--radius-xl) focus-visible:outline-none"
              >
                <Card variant="feature" padding="md" className="flex h-full flex-col">
                  <CardIcon>
                    <cap.icon className="h-5 w-5" />
                  </CardIcon>
                  <CardTitle className="mt-2 group-hover:text-accent-lavender">
                    {cap.title}
                  </CardTitle>
                  <CardDescription className="mt-2 flex-1">{cap.desc}</CardDescription>
                  <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs text-accent-electric">
                    <span>Open section</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </Card>
              </Link>
            ))}
          </div>
        </motion.section>

        {/* 5. Technology Stack (verified from package.json) */}
        <motion.section {...reveal} aria-labelledby="stack-heading">
          <div className="mb-10 max-w-2xl">
            <Text variant="eyebrow" className="mb-2">
              Free &amp; Open-Source
            </Text>
            <Heading as="h2" size="h1" id="stack-heading">
              Technology <span className="text-brand-gradient">Stack</span>
            </Heading>
            <Text variant="body" className="mt-3">
              Every dependency powering UIverse is free, open-source, and actively used in
              this repository.
            </Text>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {TECH_STACK.map((tech) => (
              <Card key={tech.name} variant="standard" padding="sm">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-display text-sm font-semibold text-white">{tech.name}</p>
                  <Badge variant="default" className="px-2 py-0.5 font-mono text-[0.65rem]">
                    v{tech.version}
                  </Badge>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-(--color-text-secondary)">
                  {tech.role}
                </p>
              </Card>
            ))}
          </div>
        </motion.section>

        {/* 6. Learning Philosophy */}
        <motion.section {...reveal} aria-labelledby="philosophy-heading">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <Text variant="eyebrow" className="mb-2">
              Our Learning Philosophy
            </Text>
            <Heading as="h2" size="h1" id="philosophy-heading">
              Learn → Experiment → Build → <span className="text-brand-gradient">Create</span>
            </Heading>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PHILOSOPHY_STEPS.map((step) => (
              <Card key={step.num} variant="glass" padding="md">
                <span className="font-mono text-xs tracking-widest text-accent-lavender">
                  {step.num}
                </span>
                <CardTitle className="mt-2 text-xl">{step.title}</CardTitle>
                <CardDescription className="mt-2">{step.desc}</CardDescription>
              </Card>
            ))}
          </div>
        </motion.section>

        {/* 7. Final Call to Action */}
        <motion.section {...reveal} aria-labelledby="about-cta-heading">
          <div className="card-gradient-surface relative overflow-hidden rounded-2xl border border-accent-lavender/28 px-7 py-16 text-center sm:px-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-16 top-0 h-px bg-linear-to-r from-transparent via-accent-lavender/80 to-transparent"
            />
            <Heading
              as="h2"
              size="h1"
              gradient
              id="about-cta-heading"
              className="uiverse-title-glow"
            >
              Ready to Bring Your Interfaces to Life?
            </Heading>
            <Text variant="lead" className="mx-auto mt-4 max-w-lg text-(--color-text-secondary)">
              Jump into the gallery to explore ideas, or head straight into the Playground to
              craft something new.
            </Text>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <Link to="/explore" className={buttonStyles({ variant: 'primary', size: 'lg' })}>
                <span>Explore Categories</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/playground" className={buttonStyles({ variant: 'secondary', size: 'lg' })}>
                Enter Playground
              </Link>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
