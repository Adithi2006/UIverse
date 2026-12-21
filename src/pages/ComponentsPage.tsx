import { ArrowRight, Layers, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ComponentShowcaseCard } from '../components/library/ComponentShowcaseCard';
import {
  FeedbackPreview,
  FormElementsPreview,
  InteractiveWidgetsPreview,
  NavigationPreview,
} from '../components/library/InteractiveWidgets';
import {
  Badge,
  Button,
  buttonStyles,
  Card,
  CardDescription,
  CardTitle,
  Heading,
  Text,
} from '../components/ui';
import { useReducedMotion } from '../hooks/useReducedMotion';

const SECTION_LINKS = [
  { id: 'buttons', label: 'Buttons' },
  { id: 'cards', label: 'Cards' },
  { id: 'forms', label: 'Forms' },
  { id: 'navigation', label: 'Navigation' },
  { id: 'badges', label: 'Badges' },
  { id: 'interactive', label: 'Interactive' },
  { id: 'feedback', label: 'Feedback' },
];

export function ComponentsPage() {
  const prefersReduced = useReducedMotion();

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
        {/* Hero */}
        <section aria-labelledby="components-heading" className="mx-auto max-w-3xl text-center">
          <motion.div {...heroMotion(0.02)} className="mb-6 flex justify-center">
            <Badge variant="violet" icon={<Layers className="h-3.5 w-3.5" />}>
              Reusable Design System
            </Badge>
          </motion.div>

          <motion.div {...heroMotion(0.08)}>
            <Heading
              as="h1"
              size="display"
              gradient
              id="components-heading"
              className="uiverse-title-glow"
            >
              UI Component Library.
            </Heading>
          </motion.div>

          <motion.div {...heroMotion(0.16)}>
            <Text variant="lead" className="mx-auto mt-5 max-w-2xl text-(--color-text-secondary)">
              Explore production-ready interactive primitives built with React, TypeScript,
              and Tailwind CSS v4. Test every state and copy clean source snippets instantly.
            </Text>
          </motion.div>

          {/* Section jump pills */}
          <motion.nav
            aria-label="Component sections"
            {...heroMotion(0.24)}
            className="mt-9 flex flex-wrap justify-center gap-2"
          >
            {SECTION_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="rounded-full border border-white/12 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-(--color-text-secondary) transition-colors hover:border-accent-lavender/50 hover:bg-accent-purple/18 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </motion.nav>
        </section>

        <div className="mt-16 space-y-16">
          {/* 1. Buttons */}
          <section id="buttons" className="scroll-mt-24 space-y-4">
            <div>
              <Text variant="eyebrow" className="mb-1">01 · Actions</Text>
              <Heading as="h2" size="h2">Buttons</Heading>
            </div>
            <ComponentShowcaseCard
              title="Button Variants & States"
              description="Primary gradient, secondary outlined, ghost, icon, and accessible disabled states."
              filename="Buttons.tsx"
              code={`import { Sparkles } from 'lucide-react';
import { Button } from './components/ui';

export function ButtonVariants() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button variant="primary">Primary Gradient</Button>
      <Button variant="secondary">Secondary Outline</Button>
      <Button variant="ghost">Ghost Action</Button>
      <Button variant="icon" aria-label="Sparkle">
        <Sparkles className="h-4 w-4" />
      </Button>
      <Button variant="primary" disabled>Disabled</Button>
    </div>
  );
}`}
              preview={
                <>
                  <Button variant="primary">Primary Gradient</Button>
                  <Button variant="secondary">Secondary Outline</Button>
                  <Button variant="ghost">Ghost Action</Button>
                  <Button variant="icon" aria-label="Sparkle action">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                  </Button>
                  <Button variant="primary" disabled>
                    Disabled
                  </Button>
                </>
              }
            />
          </section>

          {/* 2. Cards */}
          <section id="cards" className="scroll-mt-24 space-y-4">
            <div>
              <Text variant="eyebrow" className="mb-1">02 · Surfaces</Text>
              <Heading as="h2" size="h2">Cards</Heading>
            </div>
            <ComponentShowcaseCard
              title="Glass, Gradient & Interactive Cards"
              description="Modular surfaces engineered for dark-mode depth, subtle borders, and smooth hover lift."
              filename="Cards.tsx"
              code={`import { Card, CardTitle, CardDescription } from './components/ui';

export function CardVariants() {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      <Card variant="glass">
        <CardTitle>Glassmorphism</CardTitle>
        <CardDescription>Frosted backdrop blur with specular rim.</CardDescription>
      </Card>
      <Card variant="gradient">
        <CardTitle>Gradient Card</CardTitle>
        <CardDescription>Soft violet-to-blue atmospheric fill.</CardDescription>
      </Card>
      <Card variant="interactive">
        <CardTitle>Interactive Hover</CardTitle>
        <CardDescription>Elevates smoothly with purple ambient glow.</CardDescription>
      </Card>
    </div>
  );
}`}
              preview={
                <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-3">
                  <Card variant="glass" padding="md">
                    <CardTitle>Glassmorphism</CardTitle>
                    <CardDescription className="mt-1.5">
                      Frosted backdrop blur with subtle specular border highlight.
                    </CardDescription>
                  </Card>
                  <Card variant="gradient" padding="md">
                    <CardTitle>Gradient Card</CardTitle>
                    <CardDescription className="mt-1.5">
                      Soft violet-to-electric-blue surface lighting for focal blocks.
                    </CardDescription>
                  </Card>
                  <Card variant="interactive" padding="md">
                    <CardTitle>Interactive Card</CardTitle>
                    <CardDescription className="mt-1.5">
                      Hover to feel smooth vertical lift and subtle glowing elevation.
                    </CardDescription>
                  </Card>
                </div>
              }
            />
          </section>

          {/* 3. Form Elements */}
          <section id="forms" className="scroll-mt-24 space-y-4">
            <div>
              <Text variant="eyebrow" className="mb-1">03 · Inputs</Text>
              <Heading as="h2" size="h2">Form Elements</Heading>
            </div>
            <ComponentShowcaseCard
              title="Accessible Form Controls"
              description="Live text, search, select, checkbox, radio, and toggle switch primitives."
              language="html"
              filename="forms.html"
              code={`<label for="email" class="text-xs text-slate-300">Email</label>
<input
  id="email"
  type="email"
  placeholder="you@example.com"
  class="h-10 rounded-lg border border-white/15 bg-white/5 px-3.5 text-sm text-white focus:border-violet-300"
/>`}
              preview={<FormElementsPreview />}
            />
          </section>

          {/* 4. Navigation */}
          <section id="navigation" className="scroll-mt-24 space-y-4">
            <div>
              <Text variant="eyebrow" className="mb-1">04 · Wayfinding</Text>
              <Heading as="h2" size="h2">Navigation</Heading>
            </div>
            <ComponentShowcaseCard
              title="Navbar, Breadcrumbs & Pagination"
              description="Click tabs and page buttons to test active indicators and disabled boundary states."
              language="html"
              filename="breadcrumb.html"
              code={`<nav aria-label="Breadcrumb">
  <ol class="flex items-center gap-2 font-mono text-xs text-slate-400">
    <li><a href="/">Home</a></li>
    <li aria-hidden="true">/</li>
    <li aria-current="page" class="text-violet-300">Components</li>
  </ol>
</nav>`}
              preview={<NavigationPreview />}
            />
          </section>

          {/* 5. Badges & Tags */}
          <section id="badges" className="scroll-mt-24 space-y-4">
            <div>
              <Text variant="eyebrow" className="mb-1">05 · Labels</Text>
              <Heading as="h2" size="h2">Badges &amp; Tags</Heading>
            </div>
            <ComponentShowcaseCard
              title="Status & Category Indicators"
              description="Compact semantic badges for difficulty tiers, live statuses, and technology tags."
              filename="Badges.tsx"
              code={`import { Badge } from './components/ui';

export function BadgeRow() {
  return (
    <div className="flex flex-wrap gap-2.5">
      <Badge variant="default">Default</Badge>
      <Badge variant="violet">Advanced</Badge>
      <Badge variant="blue">Intermediate</Badge>
      <Badge variant="lavender">Featured</Badge>
      <Badge variant="success">Completed</Badge>
    </div>
  );
}`}
              preview={
                <>
                  <Badge variant="default">Default</Badge>
                  <Badge variant="violet">Advanced</Badge>
                  <Badge variant="blue">Intermediate</Badge>
                  <Badge variant="lavender">Featured</Badge>
                  <Badge variant="success">Completed</Badge>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-(--color-status-success)/30 bg-(--color-status-success)/10 px-3 py-1 font-mono text-xs text-(--color-status-success)">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-(--color-status-success)" />
                    Live
                  </span>
                </>
              }
            />
          </section>

          {/* 6. Interactive Components */}
          <section id="interactive" className="scroll-mt-24 space-y-4">
            <div>
              <Text variant="eyebrow" className="mb-1">06 · Overlays &amp; Disclosures</Text>
              <Heading as="h2" size="h2">Interactive Components</Heading>
            </div>
            <ComponentShowcaseCard
              title="Dialog, Tooltip, Dropdown, Tabs & Accordion"
              description="Fully interactive components with Escape-key dismissal and keyboard focus support."
              language="react"
              filename="TabsExample.tsx"
              code={`const [tab, setTab] = useState<'design' | 'code'>('design');

<div role="tablist" className="flex gap-2">
  <button role="tab" aria-selected={tab === 'design'} onClick={() => setTab('design')}>
    Design
  </button>
  <button role="tab" aria-selected={tab === 'code'} onClick={() => setTab('code')}>
    Code
  </button>
</div>`}
              preview={<InteractiveWidgetsPreview />}
            />
          </section>

          {/* 7. Feedback Components */}
          <section id="feedback" className="scroll-mt-24 space-y-4">
            <div>
              <Text variant="eyebrow" className="mb-1">07 · System Status</Text>
              <Heading as="h2" size="h2">Feedback Components</Heading>
            </div>
            <ComponentShowcaseCard
              title="Loaders, Progress Bar & Toast Notifications"
              description="Spinner, bouncing dots, skeleton placeholder, interactive progress bar, and auto-dismiss toasts."
              language="html"
              filename="progress.html"
              code={`<div role="progressbar" aria-valuenow="64" aria-valuemin="0" aria-valuemax="100"
  class="h-2.5 w-full overflow-hidden rounded-full bg-white/10">
  <div class="h-full rounded-full bg-linear-to-r from-violet-500 to-sky-400" style="width: 64%"></div>
</div>`}
              preview={<FeedbackPreview />}
            />
          </section>
        </div>

        {/* Bottom link into Playground */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-3">
          <Link to="/playground" className={buttonStyles({ variant: 'primary', size: 'lg' })}>
            <span>Customize in Playground</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link to="/learn" className={buttonStyles({ variant: 'secondary', size: 'lg' })}>
            Browse Learning Guides
          </Link>
        </div>
      </div>
    </div>
  );
}
