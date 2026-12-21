import { lazy, Suspense, type ComponentType } from 'react';
import type { CategorySlug } from '../data/categories';

// Load a category demonstration only when its detail page is visited.
const GlassmorphismDemo = lazy(() => import('./glassmorphism/GlassmorphismDemo').then((m) => ({ default: m.GlassmorphismDemo })));
const NeumorphismDemo = lazy(() => import('./glassmorphism/NeumorphismDemo').then((m) => ({ default: m.NeumorphismDemo })));
const BrutalismDemo = lazy(() => import('./glassmorphism/BrutalismDemo').then((m) => ({ default: m.BrutalismDemo })));
const MinimalismDemo = lazy(() => import('./glassmorphism/MinimalismDemo').then((m) => ({ default: m.MinimalismDemo })));
const ParallaxScrollingDemo = lazy(() => import('./animations/ParallaxScrollingDemo').then((m) => ({ default: m.ParallaxScrollingDemo })));
const MicroInteractionsDemo = lazy(() => import('./animations/MicroInteractionsDemo').then((m) => ({ default: m.MicroInteractionsDemo })));
const KineticTypographyDemo = lazy(() => import('./animations/KineticTypographyDemo').then((m) => ({ default: m.KineticTypographyDemo })));
const ScrollAnimationsDemo = lazy(() => import('./animations/ScrollAnimationsDemo').then((m) => ({ default: m.ScrollAnimationsDemo })));
const ParticleEffectsDemo = lazy(() => import('./effects/ParticleEffectsDemo').then((m) => ({ default: m.ParticleEffectsDemo })));
const BentoGridsDemo = lazy(() => import('./layouts/BentoGridsDemo').then((m) => ({ default: m.BentoGridsDemo })));
const DashboardUIDemo = lazy(() => import('./layouts/DashboardUIDemo').then((m) => ({ default: m.DashboardUIDemo })));
const ExperimentalLayoutsDemo = lazy(() => import('./layouts/ExperimentalLayoutsDemo').then((m) => ({ default: m.ExperimentalLayoutsDemo })));
const ResponsiveUIDemo = lazy(() => import('./layouts/ResponsiveUIDemo').then((m) => ({ default: m.ResponsiveUIDemo })));

// Lazy-load heavy WebGL/Three.js demonstrations to keep core bundle fast
const ThreeDInterfacesDemo = lazy(() =>
  import('./3d/ThreeDInterfacesDemo').then((m) => ({ default: m.ThreeDInterfacesDemo }))
);
const ShaderEffectsDemo = lazy(() =>
  import('./3d/ShaderEffectsDemo').then((m) => ({ default: m.ShaderEffectsDemo }))
);
const ImmersiveEnvironmentDemo = lazy(() =>
  import('./3d/ImmersiveEnvironmentDemo').then((m) => ({ default: m.ImmersiveEnvironmentDemo }))
);

const DEMO_MAP: Record<CategorySlug, ComponentType> = {
  glassmorphism: GlassmorphismDemo,
  neumorphism: NeumorphismDemo,
  brutalism: BrutalismDemo,
  minimalism: MinimalismDemo,
  'parallax-scrolling': ParallaxScrollingDemo,
  'micro-interactions': MicroInteractionsDemo,
  'kinetic-typography': KineticTypographyDemo,
  'scroll-animations': ScrollAnimationsDemo,
  '3d-interfaces': ThreeDInterfacesDemo,
  'particle-effects': ParticleEffectsDemo,
  'shader-effects': ShaderEffectsDemo,
  'immersive-environments': ImmersiveEnvironmentDemo,
  'bento-grids': BentoGridsDemo,
  'dashboard-ui': DashboardUIDemo,
  'responsive-ui': ResponsiveUIDemo,
  'experimental-layouts': ExperimentalLayoutsDemo,
};

export function InteractiveCategoryDemo({ slug }: { slug: CategorySlug }) {
  const DemoComponent = DEMO_MAP[slug];

  return (
    <Suspense
      fallback={
        <div className="surface-panel flex h-96 w-full items-center justify-center rounded-(--radius-xl) text-sm text-(--color-text-secondary)">
          Loading interactive demonstration…
        </div>
      }
    >
      <DemoComponent />
    </Suspense>
  );
}
