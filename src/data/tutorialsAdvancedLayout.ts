import type { CategorySlug } from './categories';
import type { TutorialContent } from './tutorialsVisualMotion';

export const TUTORIALS_PART_B: Partial<Record<CategorySlug, TutorialContent>> = {
  '3d-interfaces': {
    readTime: '9 min read',
    featured: true,
    summary: 'Bring interactive Three.js & React Three Fiber meshes, lighting rigs, and drag rotation to the web.',
    whatIsIt:
      '3D interfaces embed real-time WebGL sculptures right into web pages—allowing users to inspect geometry from different angles, respond to light reflections, and pair 3D depth with crisp HTML typography.',
    steps: [
      { title: 'Mount a lazy-loaded `<Canvas>`', detail: 'Code-split Three.js chunks so initial page load stays fast.' },
      { title: 'Add balanced 3-point lighting', detail: 'Combine ambient fill, a cool key directional light, and a warm opposing rim light.' },
      { title: 'Use `meshPhysicalMaterial` for sheen', detail: 'Properties like `iridescence`, `metalness`, and low `roughness` create jewel-like reflections.' },
      { title: 'Animate inside `useFrame`', detail: 'Mutate mesh refs directly—never call React `setState` at 60fps.' },
      { title: 'Wrap in an Error Boundary', detail: 'Provide a clean fallback when WebGL context is unavailable or lost.' },
    ],
    examples: [
      {
        heading: 'Rotating Iridescent Crystal Mesh (R3F)',
        purpose: 'Renders a lit octahedron crystal that spins smoothly without triggering React re-renders.',
        language: 'react',
        filename: 'CrystalMesh.tsx',
        code: `import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import type * as THREE from 'three';

function RotatingCrystal() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y += Math.min(delta, 0.05) * 0.6;
  });

  return (
    <mesh ref={meshRef}>
      <octahedronGeometry args={[1.35, 0]} />
      <meshPhysicalMaterial
        color="#7c3aed"
        metalness={0.55}
        roughness={0.14}
        iridescence={1}
        flatShading
      />
    </mesh>
  );
}

export function CrystalScene() {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 4.6], fov: 42 }}>
      <ambientLight intensity={0.45} />
      <directionalLight position={[4, 5, 5]} intensity={2.4} color="#7dd3fc" />
      <RotatingCrystal />
    </Canvas>
  );
}`,
        keyPoints: [
          { term: 'useFrame', detail: 'Runs once per animation frame directly on the GPU loop.' },
          { term: 'dpr={[1, 1.5]}', detail: 'Caps pixel density for crisp visuals without draining mobile GPUs.' },
          { term: 'flatShading', detail: 'Keeps crystal facets crisp and razor-sharp.' },
        ],
        expectedOutput: 'A glowing purple faceted crystal smoothly spinning under cool cyan studio lighting.',
      },
    ],
    commonMistakes: [
      'Calling `setState` inside `useFrame`, causing severe lag and garbage collection pauses.',
      'Leaving geometries/textures undisposed or omitting a WebGL error fallback.',
    ],
  },

  'particle-effects': {
    readTime: '7 min read',
    summary: 'Animate crisp HTML5 Canvas constellation particles with pointer forces and DPR scaling.',
    whatIsIt:
      'Particle effects scatter dozens or hundreds of luminous sprites along organic velocity vectors—ideal for ambient cosmic starfields, interactive cursor fields, and subtle celebratory sparkle.',
    steps: [
      { title: 'Scale the canvas for retina DPI', detail: 'Multiply width/height by `window.devicePixelRatio` and apply `ctx.setTransform(dpr, ...)`.' },
      { title: 'Observe container resizes', detail: 'Use `ResizeObserver` so particles never stretch when switching desktop to mobile.' },
      { title: 'Apply pointer attract/repel forces', detail: 'Compare distance between particle and cursor; push or pull smoothly inside a radius.' },
      { title: 'Fade lines by distance', detail: 'Draw delicate connecting strokes whose opacity shrinks as particles move apart.' },
    ],
    examples: [
      {
        heading: 'Core Canvas 2D Particle Loop',
        purpose: 'Demonstrates clean particle physics with boundary bouncing and velocity damping.',
        language: 'javascript',
        filename: 'particles.js',
        code: `const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');

const particles = Array.from({ length: 60 }, () => ({
  x: Math.random() * canvas.width,
  y: Math.random() * canvas.height,
  vx: (Math.random() - 0.5) * 1.4,
  vy: (Math.random() - 0.5) * 1.4,
  r: 2 + Math.random() * 2.5,
}));

function tick() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (const p of particles) {
    p.x += p.vx;
    p.y += p.vy;
    if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = '#c4b5fd';
    ctx.fill();
  }

  requestAnimationFrame(tick);
}

tick();`,
        keyPoints: [
          { term: 'clearRect', detail: 'Clears the previous frame before redrawing updated positions.' },
          { term: 'requestAnimationFrame', detail: 'Synchronizes updates with the display refresh rate.' },
        ],
        expectedOutput: 'Sixty soft lavender glowing particles drifting smoothly and bouncing gently off canvas edges.',
      },
    ],
    commonMistakes: [
      'Forgetting `devicePixelRatio` scaling, making dots look blurry on HiDPI laptops and phones.',
      'Not canceling `requestAnimationFrame` on React unmount, leaking CPU loops.',
    ],
  },

  'shader-effects': {
    readTime: '10 min read',
    summary: 'Write custom GLSL fragment shaders to render liquid cosmic auroras directly on the GPU.',
    whatIsIt:
      'Shaders are compact math programs running in parallel for every single pixel on the GPU. They unlock infinite-resolution plasma gradients, glass ripples, and organic waves impossible with static images.',
    steps: [
      { title: 'Create a fullscreen vertex shader', detail: 'Pass UV coordinates (`vUv`) through to the fragment shader.' },
      { title: 'Supply dynamic uniforms', detail: 'Send `uTime` and `uMouse` into the shader inside `useFrame`.' },
      { title: 'Blend colors with sine & `smoothstep`', detail: 'Layer two or more sine waves to create smooth organic fluid warping.' },
      { title: 'Always provide a CSS fallback', detail: 'Display a lush radial gradient if WebGL fails to initialize.' },
    ],
    examples: [
      {
        heading: 'Minimal Liquid Aurora Fragment Shader',
        purpose: 'Blends deep obsidian, electric violet, and sky blue into a living wave surface.',
        language: 'javascript',
        filename: 'auroraShader.js',
        code: `export const fragmentShader = \`
  uniform float uTime;
  varying vec2 vUv;

  void main() {
    vec2 uv = vUv * 2.2;
    float wave = sin(uv.x * 2.2 + uTime) + cos(uv.y * 2.0 - uTime * 0.8);
    float blend = 0.5 + 0.5 * sin(wave * 1.4);

    vec3 deep = vec3(0.03, 0.03, 0.08);
    vec3 violet = vec3(0.55, 0.36, 0.96);
    vec3 blue = vec3(0.22, 0.74, 0.97);

    vec3 color = mix(deep, violet, smoothstep(0.1, 0.9, blend));
    color = mix(color, blue, smoothstep(0.45, 1.0, blend) * 0.75);

    gl_FragColor = vec4(color, 1.0);
  }
\`;`,
        keyPoints: [
          { term: 'uniform float uTime', detail: 'Continuously advancing clock shared across all pixels.' },
          { term: 'smoothstep()', detail: 'Creates velvety non-linear transitions between colors.' },
          { term: 'gl_FragColor', detail: 'Outputs the final RGBA color for each pixel.' },
        ],
        expectedOutput: 'An ultra-smooth liquid aurora rippling continuously between obsidian, violet, and electric blue.',
      },
    ],
    commonMistakes: [
      'Forgetting to flip `pointer.y` (`0.5 - y`) to match WebGL bottom-left UV origin.',
      'Running heavy nested loops inside fragment shaders on mobile devices.',
    ],
  },

  'immersive-environments': {
    readTime: '8 min read',
    summary: 'Combine fog depth, ambient color grading, floating landmarks, and safe readability scrims.',
    whatIsIt:
      'Immersive environments treat the whole viewport as one living digital space—connecting atmospheric lighting, depth fog, background movement, and UI copy seamlessly from top to bottom.',
    steps: [
      { title: 'Establish a cohesive mood palette', detail: 'Tint fog, lights, and surfaces toward the same hue family (e.g., obsidian + indigo + violet).' },
      { title: 'Add exponential depth fog', detail: '`fogExp2` softly fades distant floating geometry into the horizon.' },
      { title: 'Protect foreground typography', detail: 'Place subtle directional gradient scrims behind editorial copy.' },
      { title: 'Isolate stacking contexts', detail: 'Keep backdrops at `z-0` inside an `isolate` container under `z-10` content.' },
    ],
    examples: [
      {
        heading: 'Isolated Atmospheric Backdrop Shell',
        purpose: 'Guarantees full-viewport animated scenes stay visible above `body` and below UI content.',
        language: 'html',
        filename: 'scene-shell.html',
        code: `<div class="relative isolate min-h-screen overflow-x-clip">
  <!-- Background atmospheric scene -->
  <div class="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
    <!-- 3D Canvas, SVG crystals, fog scrim -->
  </div>

  <!-- Foreground UI content -->
  <header class="relative z-30">Navigation</header>
  <main class="relative z-10">Page Content</main>
</div>`,
        keyPoints: [
          { term: 'isolate', detail: 'Creates a predictable stacking context so backgrounds never sink behind body.' },
          { term: 'pointer-events-none', detail: 'Lets clicks pass cleanly through decorative atmospheres.' },
        ],
        expectedOutput: 'Full-viewport animated atmosphere sitting seamlessly behind interactive UI without blocking clicks.',
      },
    ],
    commonMistakes: [
      'Using `-z-10` without `isolate`, which can hide the entire scene behind `body`.',
      'Letting bright animated shapes compete directly behind small body paragraphs.',
    ],
  },

  'bento-grids': {
    readTime: '5 min read',
    featured: true,
    summary: 'Build asymmetrical modular CSS Grid mosaics that reflow effortlessly across every screen.',
    whatIsIt:
      'Bento grids organize diverse feature cards into tidy rectangular tiles of varied column and row spans—balancing high information density with calm visual rhythm.',
    steps: [
      { title: 'Start with a single-column mobile grid', detail: 'Define `grid-cols-1` first for clean phone readability.' },
      { title: 'Expand to 3 or 4 columns on desktop', detail: 'Add `sm:grid-cols-3 lg:grid-cols-4` with consistent gap spacing.' },
      { title: 'Highlight key tiles with spans', detail: 'Assign `col-span-2` or `row-span-2` to your hero feature card.' },
      { title: 'Keep outer radii and borders uniform', detail: 'Matching curvature ties varied tile sizes into one unified mosaic.' },
    ],
    examples: [
      {
        heading: 'Responsive Asymmetrical Bento Grid',
        purpose: 'Uses pure CSS Grid to spotlight a hero feature alongside compact supporting tiles.',
        language: 'css',
        filename: 'bento.css',
        code: `.bento-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
}

.bento-hero {
  grid-column: span 2 / span 2;
}

.bento-tall {
  grid-row: span 2 / span 2;
}

@media (max-width: 640px) {
  .bento-grid {
    grid-template-columns: 1fr;
  }
  .bento-hero,
  .bento-tall {
    grid-column: auto;
    grid-row: auto;
  }
}`,
        keyPoints: [
          { term: 'minmax(0, 1fr)', detail: 'Prevents long text inside a tile from blowing out the grid width.' },
          { term: 'grid-column / grid-row', detail: 'Creates editorial visual emphasis without absolute positioning.' },
        ],
        expectedOutput: 'A balanced multi-span desktop mosaic that stacks neatly into one column on mobile.',
      },
    ],
    commonMistakes: [
      'Using fixed pixel heights that clip wrapped text on narrower tablets.',
      'Forgetting to reset `grid-column: span 2` on single-column mobile layouts.',
    ],
  },

  'dashboard-ui': {
    readTime: '6 min read',
    summary: 'Structure clear dark-mode KPI panels, tabular numbers, and interactive bar charts.',
    whatIsIt:
      'Dashboard UI pairs calm surface hierarchy with structured metrics, visual charts, and fast controls so users scan key insights immediately without visual fatigue.',
    steps: [
      { title: 'Group metrics into scannable strips', detail: 'Display 3–4 top-level KPI cards with clear labels and icons.' },
      { title: 'Use `tabular-nums` on numbers', detail: 'Align digits evenly when timeframes or live values update.' },
      { title: 'Reserve saturated color for signals', detail: 'Keep card chrome quiet so trend bars and status badges draw focus.' },
      { title: 'Make chart bars keyboard interactive', detail: 'Use `<button>` elements so both mouse and keyboard users inspect values.' },
    ],
    examples: [
      {
        heading: 'Accessible KPI Metric Card',
        purpose: 'Renders crisp numeric alignment and subtle semantic accent contrast.',
        language: 'react',
        filename: 'KpiCard.tsx',
        code: `interface KpiCardProps {
  label: string;
  value: string;
  trend: string;
}

export function KpiCard({ label, value, trend }: KpiCardProps) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-5">
      <p className="text-xs text-slate-400">{label}</p>
      <p className="mt-2 font-display text-3xl font-bold text-white tabular-nums">
        {value}
      </p>
      <span className="mt-2 inline-block font-mono text-xs text-emerald-400">
        {trend}
      </span>
    </div>
  );
}`,
        keyPoints: [
          { term: 'tabular-nums', detail: 'Prevents numbers from shifting horizontally during live updates.' },
          { term: 'border-white/10', detail: 'Separates panels cleanly without heavy dark outlines.' },
        ],
        expectedOutput: 'A clean dark-mode metric tile with crisp alignment and clear positive trend cue.',
      },
    ],
    commonMistakes: [
      'Using bright neon backgrounds on every KPI card, burying what actually matters.',
      'Relying solely on color (without text or icons) to communicate status.',
    ],
  },

  'responsive-ui': {
    readTime: '5 min read',
    summary: 'Combine mobile-first grids, fluid `clamp()` typography, and adaptive navigation drawers.',
    whatIsIt:
      'Responsive UI ensures an interface feels purposefully designed across phone, tablet, laptop, and ultrawide displays—eliminating cramped controls and horizontal scrollbars.',
    steps: [
      { title: 'Write mobile-first CSS', detail: 'Default to stacked single-column flow, then expand at `sm`, `md`, and `lg`.' },
      { title: 'Use `clamp()` for fluid headings', detail: 'Scale headings smoothly between minimum mobile and maximum desktop sizes.' },
      { title: 'Provide ≥40px touch targets', detail: 'Keep buttons and filter pills comfortable to tap on phones.' },
      { title: 'Test horizontal overflow', detail: 'Guard wide roots with `overflow-x-clip` and avoid rigid pixel widths.' },
    ],
    examples: [
      {
        heading: 'Fluid Clamped Typography Scale',
        purpose: 'Scales headings smoothly across every viewport width without extra media queries.',
        language: 'css',
        filename: 'fluid-type.css',
        code: `:root {
  --text-display: clamp(2.5rem, 6vw + 1rem, 5.5rem);
  --space-container: clamp(1.25rem, 4vw, 2.5rem);
}

.hero-title {
  font-size: var(--text-display);
  line-height: 1.04;
  letter-spacing: -0.03em;
}

.container {
  max-width: 72rem;
  margin-inline: auto;
  padding-inline: var(--space-container);
}`,
        keyPoints: [
          { term: 'clamp(min, fluid, max)', detail: 'Continuously interpolates between lower and upper bounds.' },
          { term: 'padding-inline', detail: 'Modern logical property adapting automatically across writing modes.' },
        ],
        expectedOutput: 'Headlines and page gutters grow smoothly from 375px phones up to wide 1440px monitors.',
      },
    ],
    commonMistakes: [
      'Using fixed `width: 500px` containers that overflow horizontally on phones.',
      'Forgetting `overflow-x-auto` on code blocks and data tables.',
    ],
  },

  'experimental-layouts': {
    readTime: '6 min read',
    summary: 'Break repetitive templates with diagonal `clip-path`, overlapping layers, and vertical rails.',
    whatIsIt:
      'Experimental layouts use asymmetry, oversized background numerals, vertical writing modes, and intentional overlaps to create bold, art-directed editorial experiences.',
    steps: [
      { title: 'Anchor one strong geometric gesture', detail: 'Use a single diagonal split or oversized numeral rather than competing gimmicks.' },
      { title: 'Sculpt diagonals with `clip-path`', detail: 'Crisp polygon masks slice backdrops cleanly with zero extra SVG files.' },
      { title: 'Add vertical metadata rails', detail: '`writing-mode: vertical-rl` frames wide desktop screens like a printed magazine.' },
      { title: 'Simplify cleanly on mobile', detail: 'Ensure reading order remains logical when elements stack vertically.' },
    ],
    examples: [
      {
        heading: 'Diagonal Clip-Path & Vertical Editorial Rail',
        purpose: 'Combines crisp angled backdrop geometry with magazine-style margin typography.',
        language: 'css',
        filename: 'editorial-split.css',
        code: `.diagonal-backdrop {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.55), rgba(56, 189, 248, 0.28));
  clip-path: polygon(0 0, 68% 0, 38% 100%, 0 100%);
}

.vertical-rail {
  writing-mode: vertical-rl;
  text-transform: uppercase;
  letter-spacing: 0.26em;
  font-size: 0.7rem;
}`,
        keyPoints: [
          { term: 'clip-path: polygon()', detail: 'Slices elements crisply without adding extra DOM wrappers.' },
          { term: 'writing-mode: vertical-rl', detail: 'Rotates text cleanly while preserving crisp selection and screen readers.' },
        ],
        expectedOutput: 'An art-directed diagonal color plane paired with crisp vertical editorial margin copy.',
      },
    ],
    commonMistakes: [
      'Scrambling keyboard tab order or screen-reader flow via extreme CSS reordering.',
      'Forgetting contrast checks where diagonal splits intersect foreground headlines.',
    ],
  },
};
