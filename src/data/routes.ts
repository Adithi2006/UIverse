import type { AppRoute } from '../types/navigation';

/**
 * Core route definitions prepared in Phase 1.
 * Individual page implementations will be built in subsequent phases.
 */
export const APP_ROUTES: AppRoute[] = [
  {
    path: '/',
    label: 'Home',
    description: 'Immersive animated UIverse homepage.',
    phaseHint: 'Phase 3',
  },
  {
    path: '/explore',
    label: 'Explore',
    description: 'Searchable gallery of all 16 UIverse interface design categories.',
    phaseHint: 'Phase 4',
  },
  {
    path: '/3d-lab',
    label: '3D Lab',
    description: 'Interactive WebGL lab with materials, lighting rigs, zoom, and fullscreen.',
    phaseHint: 'Phase 8',
  },
  {
    path: '/playground',
    label: 'Playground',
    description: '8 interactive creative studios with live previews and CSS code generation.',
    phaseHint: 'Phase 6',
  },
  {
    path: '/components',
    label: 'Components',
    description: 'Interactive UI component library with live previews and copyable code.',
    phaseHint: 'Completed',
  },
  {
    path: '/learn',
    label: 'Learn',
    description: '16 step-by-step UI guides with syntax-highlighted code examples.',
    phaseHint: 'Phase 7',
  },
  {
    path: '/about',
    label: 'About',
    description: 'Mission, learning philosophy, and open-source stack behind UIverse.',
    phaseHint: 'Completed',
  },
];
