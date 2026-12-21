export type PlaygroundToolSlug =
  | '3d-object'
  | 'glass-generator'
  | 'gradient-studio'
  | 'shadow-studio'
  | 'animation-studio'
  | 'button-designer'
  | 'typography-studio'
  | 'background-studio';

export interface PlaygroundToolMeta {
  slug: PlaygroundToolSlug;
  number: string;
  name: string;
  shortName: string;
  description: string;
  tag: string;
  outputLabel: string;
}

export const PLAYGROUND_TOOL_LIST: PlaygroundToolMeta[] = [
  {
    slug: '3d-object',
    number: '01',
    name: '3D Object Playground',
    shortName: '3D Object',
    description: 'Sculpt, rotate, zoom, light, and color real-time Three.js geometries.',
    tag: '3D / R3F',
    outputLabel: 'React Three Fiber JSX',
  },
  {
    slug: 'glass-generator',
    number: '02',
    name: 'Glass Generator',
    shortName: 'Glass',
    description: 'Fine-tune frosted blur, transparency, color tint, border glow, and radius.',
    tag: 'Surface',
    outputLabel: 'CSS',
  },
  {
    slug: 'gradient-studio',
    number: '03',
    name: 'Gradient Studio',
    shortName: 'Gradient',
    description: 'Compose linear, radial, and conic gradients with custom multi-stop colors.',
    tag: 'Color',
    outputLabel: 'CSS',
  },
  {
    slug: 'shadow-studio',
    number: '04',
    name: 'Shadow Studio',
    shortName: 'Shadow',
    description: 'Position shadows via drag pad or sliders for crisp outer and inset depth.',
    tag: 'Depth',
    outputLabel: 'CSS',
  },
  {
    slug: 'animation-studio',
    number: '05',
    name: 'Animation Studio',
    shortName: 'Animate',
    description: 'Choreograph keyframes with duration, delay, easing, direction, and replay.',
    tag: 'Motion',
    outputLabel: 'CSS Keyframes',
  },
  {
    slug: 'button-designer',
    number: '06',
    name: 'Button Designer',
    shortName: 'Buttons',
    description: 'Style custom interactive buttons with colors, sizing, borders, and hover motion.',
    tag: 'Component',
    outputLabel: 'CSS',
  },
  {
    slug: 'typography-studio',
    number: '07',
    name: 'Typography Studio',
    shortName: 'Type',
    description: 'Craft fluid text pairings with editable live copy, tracking, and transforms.',
    tag: 'Typography',
    outputLabel: 'CSS',
  },
  {
    slug: 'background-studio',
    number: '08',
    name: 'Background Studio',
    shortName: 'Backgrounds',
    description: 'Generate solid, gradient, animated particle, or geometric pattern backdrops.',
    tag: 'Atmosphere',
    outputLabel: 'CSS / JS',
  },
];

export function getPlaygroundToolBySlug(slug: string | undefined): PlaygroundToolMeta | undefined {
  return PLAYGROUND_TOOL_LIST.find((t) => t.slug === slug);
}
