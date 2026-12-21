import type { BadgeVariant } from '../components/ui';

export interface JourneyPillar {
  id: string;
  label: string;
  description: string;
  step: string;
}

export const JOURNEY_PILLARS: JourneyPillar[] = [
  {
    id: 'explore',
    step: '01',
    label: 'EXPLORE',
    description: 'Discover creative interface styles.',
  },
  {
    id: 'experiment',
    step: '02',
    label: 'EXPERIMENT',
    description: 'Play with interactive visual effects.',
  },
  {
    id: 'learn',
    step: '03',
    label: 'LEARN',
    description: 'Understand modern frontend techniques.',
  },
  {
    id: 'create',
    step: '04',
    label: 'CREATE',
    description: 'Build and customize your own experiences.',
  },
];

export interface FeaturedExperience {
  id: 'glassmorphism' | '3d-interfaces' | 'particle-effects' | 'parallax-scrolling';
  title: string;
  category: string;
  description: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  difficultyVariant: BadgeVariant;
  to: string;
  actionLabel: string;
}

export const FEATURED_EXPERIENCES: FeaturedExperience[] = [
  {
    id: 'glassmorphism',
    title: 'Glassmorphism',
    category: 'Visual Design',
    description:
      'Translucent frosted surfaces layered with subtle border highlights, refraction blur, and ambient glow.',
    difficulty: 'Beginner',
    difficultyVariant: 'success',
    to: '/explore',
    actionLabel: 'Explore',
  },
  {
    id: '3d-interfaces',
    title: '3D Interfaces',
    category: 'Advanced Visual',
    description:
      'Sculpted depth, iridescent reflections, and pointer-reactive spatial objects powered by Three.js.',
    difficulty: 'Advanced',
    difficultyVariant: 'violet',
    to: '/3d-lab',
    actionLabel: 'Explore',
  },
  {
    id: 'particle-effects',
    title: 'Particle Effects',
    category: 'Advanced Visual',
    description:
      'Atmospheric ember fields, luminous bokeh particles, and fluid orbital motion calibrated for smooth frame rates.',
    difficulty: 'Intermediate',
    difficultyVariant: 'blue',
    to: '/explore',
    actionLabel: 'Explore',
  },
  {
    id: 'parallax-scrolling',
    title: 'Parallax Scrolling',
    category: 'Motion',
    description:
      'Multi-plane depth choreography driven by scroll progress so foreground and backdrop tell a cohesive story.',
    difficulty: 'Intermediate',
    difficultyVariant: 'lavender',
    to: '/explore',
    actionLabel: 'Explore',
  },
];

export type CategoryDomain = 'Visual Design' | 'Motion' | 'Advanced Visual' | 'Layouts';

export interface UICategoryItem {
  id: string;
  name: string;
  domain: CategoryDomain;
  description: string;
  accent: 'violet' | 'blue' | 'lavender' | 'indigo';
  to: string;
}

export const CATEGORY_DOMAINS: Array<'All' | CategoryDomain> = [
  'All',
  'Visual Design',
  'Motion',
  'Advanced Visual',
  'Layouts',
];

export const UI_CATEGORIES: UICategoryItem[] = [
  // Visual Design
  {
    id: 'cat-glassmorphism',
    name: 'Glassmorphism',
    domain: 'Visual Design',
    description: 'Frosted depth, translucent borders, and layered light diffusion.',
    accent: 'violet',
    to: '/explore',
  },
  {
    id: 'cat-neumorphism',
    name: 'Neumorphism',
    domain: 'Visual Design',
    description: 'Soft extruded surfaces sculpted with dual directional shadows.',
    accent: 'lavender',
    to: '/explore',
  },
  {
    id: 'cat-brutalism',
    name: 'Brutalism',
    domain: 'Visual Design',
    description: 'Unapologetic geometry, crisp contrast, and bold expressive grids.',
    accent: 'blue',
    to: '/explore',
  },
  {
    id: 'cat-minimalism',
    name: 'Minimalism',
    domain: 'Visual Design',
    description: 'Deliberate negative space, crisp hierarchy, and quiet refinement.',
    accent: 'indigo',
    to: '/explore',
  },

  // Motion
  {
    id: 'cat-parallax',
    name: 'Parallax Scrolling',
    domain: 'Motion',
    description: 'Depth planes responding fluidly to vertical scroll velocity.',
    accent: 'blue',
    to: '/explore',
  },
  {
    id: 'cat-micro-interactions',
    name: 'Micro-interactions',
    domain: 'Motion',
    description: 'Tactile feedback on hovers, toggles, presses, and state changes.',
    accent: 'violet',
    to: '/explore',
  },
  {
    id: 'cat-kinetic-type',
    name: 'Kinetic Typography',
    domain: 'Motion',
    description: 'Expressive headlines moving with rhythm, mask reveals, and weight shifts.',
    accent: 'lavender',
    to: '/explore',
  },
  {
    id: 'cat-scroll-animations',
    name: 'Scroll Animations',
    domain: 'Motion',
    description: 'Timeline-driven scene transitions powered by GSAP ScrollTrigger.',
    accent: 'indigo',
    to: '/explore',
  },

  // Advanced Visual
  {
    id: 'cat-3d-interfaces',
    name: '3D Interfaces',
    domain: 'Advanced Visual',
    description: 'Real-time WebGL meshes, lighting rigs, and spatial perspectives.',
    accent: 'violet',
    to: '/3d-lab',
  },
  {
    id: 'cat-particles',
    name: 'Particle Effects',
    domain: 'Advanced Visual',
    description: 'Dynamic ambient starfields, embers, and interactive cursor trails.',
    accent: 'blue',
    to: '/3d-lab',
  },
  {
    id: 'cat-shaders',
    name: 'Shader Effects',
    domain: 'Advanced Visual',
    description: 'Custom GLSL distortions, iridescence, and procedural noise fields.',
    accent: 'indigo',
    to: '/3d-lab',
  },
  {
    id: 'cat-immersive',
    name: 'Immersive Environments',
    domain: 'Advanced Visual',
    description: 'Full-viewport atmospheric worlds combining soundless motion and light.',
    accent: 'lavender',
    to: '/3d-lab',
  },

  // Layouts
  {
    id: 'cat-bento',
    name: 'Bento Grids',
    domain: 'Layouts',
    description: 'Modular asymmetrical tiles balancing content density and visual calm.',
    accent: 'indigo',
    to: '/components',
  },
  {
    id: 'cat-dashboard',
    name: 'Dashboard UI',
    domain: 'Layouts',
    description: 'High-clarity analytical workspaces with responsive panel choreography.',
    accent: 'blue',
    to: '/components',
  },
  {
    id: 'cat-responsive',
    name: 'Responsive UI',
    domain: 'Layouts',
    description: 'Fluid systems adapting effortlessly from phone to ultrawide displays.',
    accent: 'violet',
    to: '/components',
  },
  {
    id: 'cat-experimental',
    name: 'Experimental Layouts',
    domain: 'Layouts',
    description: 'Editorial overlaps, diagonal storytelling, and rule-breaking compositions.',
    accent: 'lavender',
    to: '/components',
  },
];

export type PlaygroundToolId =
  | 'gradient'
  | 'glass'
  | 'shadow'
  | 'button'
  | 'typography'
  | 'animation';

export interface PlaygroundToolPreview {
  id: PlaygroundToolId;
  name: string;
  tagline: string;
  tag: string;
}

export const PLAYGROUND_TOOLS: PlaygroundToolPreview[] = [
  {
    id: 'gradient',
    name: 'Gradient Studio',
    tagline: 'Compose luminous multi-stop cosmic gradients with instant CSS output.',
    tag: 'Color',
  },
  {
    id: 'glass',
    name: 'Glass Generator',
    tagline: 'Tune backdrop blur, surface tint, and specular border transparency.',
    tag: 'Surface',
  },
  {
    id: 'shadow',
    name: 'Shadow Studio',
    tagline: 'Sculpt layered depth shadows and ambient violet-blue light glows.',
    tag: 'Depth',
  },
  {
    id: 'button',
    name: 'Button Designer',
    tagline: 'Preview gradient, outlined, ghost, and icon interaction states live.',
    tag: 'UI',
  },
  {
    id: 'typography',
    name: 'Typography Studio',
    tagline: 'Explore fluid display pairings, tracking, weight, and line height.',
    tag: 'Type',
  },
  {
    id: 'animation',
    name: 'Animation Studio',
    tagline: 'Compare easing curves, timing rhythms, and reduced-motion behaviors.',
    tag: 'Motion',
  },
];

export interface LearningPoint {
  id: string;
  title: string;
  description: string;
}

export const LEARNING_POINTS: LearningPoint[] = [
  {
    id: 'learn-design',
    title: 'Learn modern interface design',
    description: 'Hierarchy, glass depth, dark-mode contrast, and visual balance explained clearly.',
  },
  {
    id: 'learn-animation',
    title: 'Understand animation techniques',
    description: 'GPU-friendly transforms, easing curves, and scroll-linked choreography.',
  },
  {
    id: 'learn-tech',
    title: 'Discover frontend technologies',
    description: 'Practical guides covering React, TypeScript, Tailwind v4, GSAP, and Three.js.',
  },
  {
    id: 'learn-patterns',
    title: 'Explore reusable implementation patterns',
    description: 'Clean modular architectures you can understand, customize, and reuse.',
  },
];
