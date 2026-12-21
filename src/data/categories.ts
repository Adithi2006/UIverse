import type { BadgeVariant } from '../components/ui';

export type ExploreGroupName =
  | 'Visual Design'
  | 'Motion & Animation'
  | 'Advanced Visual'
  | 'Layout & Structure';

export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export type CategorySlug =
  | 'glassmorphism'
  | 'neumorphism'
  | 'brutalism'
  | 'minimalism'
  | 'parallax-scrolling'
  | 'micro-interactions'
  | 'kinetic-typography'
  | 'scroll-animations'
  | '3d-interfaces'
  | 'particle-effects'
  | 'shader-effects'
  | 'immersive-environments'
  | 'bento-grids'
  | 'dashboard-ui'
  | 'responsive-ui'
  | 'experimental-layouts';

export interface ExploreCategory {
  slug: CategorySlug;
  number: string;
  name: string;
  group: ExploreGroupName;
  groupCode: 'Group A' | 'Group B' | 'Group C' | 'Group D';
  shortDescription: string;
  introduction: string;
  difficulty: DifficultyLevel;
  difficultyVariant: BadgeVariant;
  technologies: string[];
  styleKeywords: string[];
  howItWorks: string;
  characteristics: string[];
  advantages: string[];
  useCases: string[];
  relatedSlugs: CategorySlug[];
  previewNote: string;
}

export const EXPLORE_GROUPS: Array<{
  code: 'Group A' | 'Group B' | 'Group C' | 'Group D';
  name: ExploreGroupName;
  summary: string;
}> = [
  {
    code: 'Group A',
    name: 'Visual Design',
    summary: 'Surface aesthetics, material depth, color philosophy, and tactile styling systems.',
  },
  {
    code: 'Group B',
    name: 'Motion & Animation',
    summary: 'Scroll choreography, kinetic typography, and responsive state-driven movement.',
  },
  {
    code: 'Group C',
    name: 'Advanced Visual',
    summary: 'Real-time 3D geometry, particle physics, custom shaders, and atmospheric worlds.',
  },
  {
    code: 'Group D',
    name: 'Layout & Structure',
    summary: 'Modular grids, adaptive viewports, high-clarity workspaces, and editorial framing.',
  },
];

export const DIFFICULTY_LEVELS: DifficultyLevel[] = ['Beginner', 'Intermediate', 'Advanced'];

export const EXPLORE_CATEGORIES: ExploreCategory[] = [
  // ── GROUP A: VISUAL DESIGN ────────────────────────────────────────────────
  {
    slug: 'glassmorphism',
    number: '01',
    name: 'Glassmorphism',
    group: 'Visual Design',
    groupCode: 'Group A',
    shortDescription:
      'Frosted translucent layers with crisp edge highlights diffusing rich background light.',
    introduction:
      'Glassmorphism mimics frosted glass floating over vibrant gradients or imagery. By combining semi-transparent backgrounds, backdrop blur, and delicate borders, it establishes clear hierarchy without heavy solid boxes.',
    difficulty: 'Intermediate',
    difficultyVariant: 'blue',
    technologies: ['HTML', 'CSS', 'Tailwind', 'React'],
    styleKeywords: ['glass', 'frosted', 'blur', 'translucent', 'depth', 'apple'],
    howItWorks:
      'A translucent RGBA surface sits above colorful blurred shapes. Applying CSS `backdrop-filter: blur()` softens whatever passes underneath, while a 1px light inner/outer border defines the glass edge.',
    characteristics: [
      'Multi-layered frosted transparency over vivid gradients',
      'Subtle 1px luminous border mimicking specular light',
      'Soft diffused shadows separating elevation planes',
      'Clean typography carefully calibrated for contrast',
    ],
    advantages: [
      'Creates immediate spatial depth without clutter',
      'Feels sleek, tactile, and modern across dark themes',
      'Adapts smoothly to dynamic backgrounds and themes',
    ],
    useCases: [
      'Floating navigation bars and modals',
      'Hero overlay panels and feature highlights',
      'Music players, weather widgets, and control overlays',
    ],
    relatedSlugs: ['minimalism', 'neumorphism', 'immersive-environments'],
    previewNote: 'CSS backdrop-filter glass surface over animated ambient orbs.',
  },
  {
    slug: 'neumorphism',
    number: '02',
    name: 'Neumorphism',
    group: 'Visual Design',
    groupCode: 'Group A',
    shortDescription:
      'Soft extruded controls sculpted from matching surfaces using dual opposing shadows.',
    introduction:
      'Neumorphism (Soft UI) blends elements directly into their parent background, making buttons and cards appear physically pressed into or extruded from the same matte material.',
    difficulty: 'Intermediate',
    difficultyVariant: 'blue',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    styleKeywords: ['soft ui', 'extruded', 'shadow', 'tactile', 'embossed', 'matte'],
    howItWorks:
      'Elements share the exact background hue of their container. Two opposing box shadows—one lighter highlight on the top-left and one darker shadow on the bottom-right—simulate soft directional lighting.',
    characteristics: [
      'Same-color foreground and background surfaces',
      'Paired highlight and shadow offsets (outset or inset)',
      'Generous rounded corners for pillowy physicality',
      'Minimal saturated accent pops for active states',
    ],
    advantages: [
      'Unmistakably tactile and calm aesthetic',
      'Works nicely for compact hardware-inspired controls',
      'Lightweight CSS-only implementation with zero images',
    ],
    useCases: [
      'Audio sliders, dials, and smart-home control panels',
      'Minimalist calculator or timer apps',
      'Interactive toggle buttons and state pads',
    ],
    relatedSlugs: ['glassmorphism', 'micro-interactions', 'minimalism'],
    previewNote: 'Interactive soft-extruded surface simulated with paired dark-theme CSS shadows.',
  },
  {
    slug: 'brutalism',
    number: '03',
    name: 'Brutalism',
    group: 'Visual Design',
    groupCode: 'Group A',
    shortDescription:
      'High-contrast ink borders, raw offset shadows, and bold unpolished poster energy.',
    introduction:
      'Neo-brutalism strips away soft gradients and subtle polish in favor of thick borders, hard drop shadows, electric flat colors, and unmistakable geometric personality.',
    difficulty: 'Beginner',
    difficultyVariant: 'success',
    technologies: ['HTML', 'CSS', 'Tailwind'],
    styleKeywords: ['neo-brutalism', 'bold', 'poster', 'retro', 'raw', 'high-contrast'],
    howItWorks:
      'Containers pair solid saturated fills with crisp 2–4px borders and zero-blur offset shadows (`box-shadow: 6px 6px 0 #000`). On hover or press, elements snap directly along the shadow vector.',
    characteristics: [
      'Thick high-contrast outlines and hard zero-blur shadows',
      'Unapologetic flat color blocks and clashing accents',
      'Heavy expressive display typography',
      'Crisp snappy press transitions',
    ],
    advantages: [
      'Extremely memorable and stands out from generic SaaS UI',
      'High legibility when paired with strong foreground contrast',
      'Fast rendering using pure flat CSS properties',
    ],
    useCases: [
      'Creative portfolios, indie tools, and design collectives',
      'Editorial zines, event landing pages, and launch microsites',
      'Playful developer utilities and sticker-like badges',
    ],
    relatedSlugs: ['kinetic-typography', 'experimental-layouts', 'bento-grids'],
    previewNote: 'CSS neo-brutalist poster tile with thick borders and hard offset shadow.',
  },
  {
    slug: 'minimalism',
    number: '04',
    name: 'Minimalism',
    group: 'Visual Design',
    groupCode: 'Group A',
    shortDescription:
      'Intentional negative space, disciplined grids, and typography that carries the message.',
    introduction:
      'Minimalism removes every decorative distraction until only structure, rhythm, and clarity remain. Every line, spacing unit, and font weight earns its place on screen.',
    difficulty: 'Beginner',
    difficultyVariant: 'success',
    technologies: ['HTML', 'CSS', 'Typography'],
    styleKeywords: ['clean', 'swiss', 'whitespace', 'editorial', 'simple', 'modern'],
    howItWorks:
      'Relies on a strict typographic scale, generous padding, restrained neutral palettes, and at most one intentional accent color to guide focus without noise.',
    characteristics: [
      'Expansive breathing room and balanced alignment',
      'Limited palette anchored by strong contrast',
      'Single-purpose visual hierarchy led by typography',
      'Subtle hairline dividers instead of heavy boxes',
    ],
    advantages: [
      'Timeless aesthetic that rarely feels dated',
      'Exceptional readability and accessibility',
      'Blazing performance with minimal visual overhead',
    ],
    useCases: [
      'Architecture studios, fashion brands, and editorial blogs',
      'Documentation hubs and reading-focused web apps',
      'Product detail pages demanding crisp clarity',
    ],
    relatedSlugs: ['bento-grids', 'responsive-ui', 'glassmorphism'],
    previewNote: 'Swiss-inspired minimal layout composition built with pure CSS rules.',
  },

  // ── GROUP B: MOTION & ANIMATION ───────────────────────────────────────────
  {
    slug: 'parallax-scrolling',
    number: '05',
    name: 'Parallax Scrolling',
    group: 'Motion & Animation',
    groupCode: 'Group B',
    shortDescription:
      'Multi-plane depth layers shifting at distinct speeds to create cinematic immersion.',
    introduction:
      'Parallax scrolling translates foreground, midground, and background elements at different rates as the user scrolls or moves the pointer, turning flat web pages into layered depth journeys.',
    difficulty: 'Intermediate',
    difficultyVariant: 'blue',
    technologies: ['CSS', 'JavaScript', 'GSAP', 'Motion'],
    styleKeywords: ['depth', 'scroll', 'layers', 'storytelling', 'cinematic', '3d'],
    howItWorks:
      'Scroll progress maps directly to GPU-friendly `translate3d()` offsets multiplied by each layer’s depth factor—distant horizons move slowly while close elements travel faster.',
    characteristics: [
      'Distinct velocity multipliers across background and foreground',
      'Smooth easing interpolation to prevent jitter',
      'Compositor-only transforms for 60fps fluidity',
      'Graceful static fallback under prefers-reduced-motion',
    ],
    advantages: [
      'Creates natural spatial storytelling while scrolling',
      'Guides user attention through narrative milestones',
      'Adds rich dimensionality without requiring heavy WebGL',
    ],
    useCases: [
      'Product launch storytelling pages',
      'Interactive editorial features and case studies',
      'Atmospheric hero backdrops and chapter dividers',
    ],
    relatedSlugs: ['scroll-animations', 'immersive-environments', '3d-interfaces'],
    previewNote: 'Layered CSS depth planes shifting smoothly on hover.',
  },
  {
    slug: 'micro-interactions',
    number: '06',
    name: 'Micro-interactions',
    group: 'Motion & Animation',
    groupCode: 'Group B',
    shortDescription:
      'Tactile, purposeful feedback on clicks, toggles, hovers, and subtle state changes.',
    introduction:
      'Micro-interactions are the tiny choreographed moments—like a satisfying toggle slide, button press spring, or copy checkmark—that make an interface feel alive, attentive, and human.',
    difficulty: 'Intermediate',
    difficultyVariant: 'blue',
    technologies: ['CSS', 'JavaScript', 'React', 'Motion'],
    styleKeywords: ['feedback', 'hover', 'toggle', 'spring', 'tactile', 'polish'],
    howItWorks:
      'Triggered by user events (`hover`, `focus`, `click`, state toggle), short 120–300ms spring or cubic-bezier transitions animate transform, opacity, or stroke dash offsets to confirm action.',
    characteristics: [
      'Short duration (typically 120–300ms) so UI feels snappy',
      'Clear cause-and-effect tied directly to user input',
      'Subtle scale, glow, icon morph, or ripple feedback',
      'Accessible focus and keyboard parity',
    ],
    advantages: [
      'Increases perceived responsiveness and user confidence',
      'Reduces ambiguity after clicks, saves, and switches',
      'Elevates ordinary forms and cards into polished craft',
    ],
    useCases: [
      'Copy-to-clipboard buttons, like pulses, and toggles',
      'Drag handles, tab indicators, and form validation ticks',
      'Interactive tooltips and menu icon morphs',
    ],
    relatedSlugs: ['neumorphism', 'kinetic-typography', 'dashboard-ui'],
    previewNote: 'Interactive mini toggle preview illustrating instant state feedback.',
  },
  {
    slug: 'kinetic-typography',
    number: '07',
    name: 'Kinetic Typography',
    group: 'Motion & Animation',
    groupCode: 'Group B',
    shortDescription:
      'Expressive headlines moving with rhythm, marquee flow, tracking shifts, and energy.',
    introduction:
      'Kinetic typography turns type itself into the visual centerpiece—combining motion paths, variable font weight morphs, staggered reveals, and marquee loops to convey emotion and tempo.',
    difficulty: 'Intermediate',
    difficultyVariant: 'blue',
    technologies: ['CSS', 'GSAP', 'Motion', 'React'],
    styleKeywords: ['text', 'marquee', 'headline', 'reveal', 'variable', 'editorial'],
    howItWorks:
      'Words or characters are wrapped in masked overflow containers or duplicated tracks, then animated via CSS keyframes, GSAP timelines, or variable font axis transitions.',
    characteristics: [
      'Expressive contrast between large display and micro copy',
      'Masked slide-ups, wave offsets, and continuous marquees',
      'Tightly timed rhythm coordinated with page scroll',
      'Clean readable fallback when motion is reduced',
    ],
    advantages: [
      'Delivers dramatic visual impact with tiny asset size',
      'Works effortlessly across modern high-DPI screens',
      'Strong brand voice without relying on stock photography',
    ],
    useCases: [
      'Creative agency hero statements and section dividers',
      'Music festivals, exhibition posters, and manifesto pages',
      'Live ticker strips and announcement bands',
    ],
    relatedSlugs: ['brutalism', 'scroll-animations', 'experimental-layouts'],
    previewNote: 'Animated CSS diagonal marquee headline bands.',
  },
  {
    slug: 'scroll-animations',
    number: '08',
    name: 'Scroll Animations',
    group: 'Motion & Animation',
    groupCode: 'Group B',
    shortDescription:
      'Progress-linked timelines orchestrating reveals, staggers, and transitions as you scroll.',
    introduction:
      'Scroll animations bind motion directly to viewport position so sections unfold intentionally—revealing grids with calibrated staggers, lighting shifts, and pinned chapter progress.',
    difficulty: 'Intermediate',
    difficultyVariant: 'blue',
    technologies: ['CSS', 'JavaScript', 'GSAP', 'React'],
    styleKeywords: ['scrolltrigger', 'reveal', 'stagger', 'timeline', 'scrub', 'story'],
    howItWorks:
      'Libraries like GSAP ScrollTrigger or IntersectionObserver watch element scroll thresholds, triggering one-shot reveals or continuously scrubbing transform and opacity along progress `0 → 1`.',
    characteristics: [
      'Staggered entrances guiding reading order naturally',
      'Scroll-scrubbed progress indicators and bar fills',
      'Proper cleanup inside React effects to prevent leaks',
      'Skipped gracefully when prefers-reduced-motion is active',
    ],
    advantages: [
      'Keeps long pages engaging without overwhelming readers',
      'Reveals dense information in digestible rhythmic steps',
      'Integrates cleanly with both CSS and WebGL scenes',
    ],
    useCases: [
      'Homepage storytelling and product walkthroughs',
      'Interactive feature timelines and progress rails',
      'Portfolio case studies and data stories',
    ],
    relatedSlugs: ['parallax-scrolling', 'kinetic-typography', 'immersive-environments'],
    previewNote: 'Animated CSS timeline bars depicting staggered scroll progress.',
  },

  // ── GROUP C: ADVANCED VISUAL ──────────────────────────────────────────────
  {
    slug: '3d-interfaces',
    number: '09',
    name: '3D Interfaces',
    group: 'Advanced Visual',
    groupCode: 'Group C',
    shortDescription:
      'Interactive real-time spatial objects with physical lighting, depth, and reflections.',
    introduction:
      '3D interfaces bring sculptural objects directly into the browser viewport using WebGL and React Three Fiber—allowing users to inspect iridescent forms, spatial depth, and pointer-driven lighting.',
    difficulty: 'Advanced',
    difficultyVariant: 'violet',
    technologies: ['Three.js', 'React', 'TypeScript', 'JavaScript'],
    styleKeywords: ['webgl', 'r3f', 'crystal', 'spatial', 'perspective', 'mesh'],
    howItWorks:
      'A WebGL canvas renders triangle meshes shaded by virtual lights and environment maps inside a `requestAnimationFrame` loop, reacting smoothly to pointer coordinates and scroll progress.',
    characteristics: [
      'Physical materials with metallic, glass, or iridescent sheen',
      'Balanced 3-point lighting and procedural reflections',
      'Smooth camera parallax and continuous idle rotation',
      'Error boundary and lightweight fallback for older GPUs',
    ],
    advantages: [
      'Creates unforgettable flagship hero experiences',
      'Lets users explore products or concepts from every angle',
      'Pairs seamlessly with crisp floating HTML typography',
    ],
    useCases: [
      'Hero centerpieces and interactive product showcases',
      'Educational visualizers and spatial navigation labs',
      'Creative portfolios and digital art installations',
    ],
    relatedSlugs: ['immersive-environments', 'shader-effects', 'particle-effects'],
    previewNote: 'Lightweight faceted SVG/CSS prism representing real-time 3D geometry.',
  },
  {
    slug: 'particle-effects',
    number: '10',
    name: 'Particle Effects',
    group: 'Advanced Visual',
    groupCode: 'Group C',
    shortDescription:
      'Drifting luminous embers, orbital stardust, and ambient energy fields for living atmospheres.',
    introduction:
      'Particle systems animate dozens to thousands of tiny glowing sprites along organic trajectories, bringing atmospheric depth, cosmic energy, and tactile sparkle to dark interfaces.',
    difficulty: 'Advanced',
    difficultyVariant: 'violet',
    technologies: ['CSS', 'JavaScript', 'Three.js', 'React'],
    styleKeywords: ['stars', 'bokeh', 'embers', 'dust', 'canvas', 'glow'],
    howItWorks:
      'Lightweight scenes animate CSS dots via GPU keyframes, while dense fields render `THREE.Points` with additive blending and soft radial dot textures directly on the GPU.',
    characteristics: [
      'Varied particle sizes, depths, hues, and opacity lifecycles',
      'Additive glow blending against obsidian backgrounds',
      'Adaptive particle counts for mobile battery efficiency',
      'Organic curved drift paths rather than mechanical lines',
    ],
    advantages: [
      'Infuses subtle life into quiet dark-mode spaces',
      'Reinforces visual depth without obstructing foreground copy',
      'Scales smoothly from a handful of embers to vast starfields',
    ],
    useCases: [
      'Ambient hero backdrops and cosmic closing CTAs',
      'Celebratory state bursts and audio visualizers',
      'Interactive canvas playgrounds and ambient wallpapers',
    ],
    relatedSlugs: ['3d-interfaces', 'shader-effects', 'immersive-environments'],
    previewNote: 'Animated radial CSS particle burst with glowing amber, violet, and cyan dots.',
  },
  {
    slug: 'shader-effects',
    number: '11',
    name: 'Shader Effects',
    group: 'Advanced Visual',
    groupCode: 'Group C',
    shortDescription:
      'Liquid chromatic waves, procedural noise fields, and custom GPU light distortions.',
    introduction:
      'Fragment and vertex shaders execute math directly on every pixel of the GPU simultaneously—unlocking fluid plasma auroras, glass refraction ripples, and organic distortions impossible with standard CSS.',
    difficulty: 'Advanced',
    difficultyVariant: 'violet',
    technologies: ['Three.js', 'JavaScript', 'TypeScript', 'CSS'],
    styleKeywords: ['glsl', 'gpu', 'liquid', 'aurora', 'distortion', 'noise', 'plasma'],
    howItWorks:
      'Small GLSL programs receive uniforms like `uTime` and `uMouse`, computing smooth sine waves or simplex noise values per pixel to morph geometry and blend iridescent gradients in real time.',
    characteristics: [
      'Per-pixel procedural color blending and wave math',
      'Effortless liquid distortions reactive to time and pointer',
      'Zero bitmap image weight—pure mathematical art',
      'Requires careful fallback handling and DPR caps',
    ],
    advantages: [
      'Unrivaled visual fluidity at high frame rates on modern GPUs',
      'Infinite resolution with zero pixelation when scaled',
      'Produces truly bespoke signature brand textures',
    ],
    useCases: [
      'Living mesh gradient backgrounds and hero portals',
      'Hover image-warp transitions and liquid buttons',
      'Interactive generative art experiments',
    ],
    relatedSlugs: ['3d-interfaces', 'particle-effects', 'immersive-environments'],
    previewNote: 'CSS/SVG chromatic aurora wave preview representing procedural GPU shaders.',
  },
  {
    slug: 'immersive-environments',
    number: '12',
    name: 'Immersive Environments',
    group: 'Advanced Visual',
    groupCode: 'Group C',
    shortDescription:
      'Full-viewport atmospheric scenes blending horizon lighting, depth fog, and spatial motion.',
    introduction:
      'Immersive environments treat the entire browser viewport as a coherent digital world—combining lighting mood, depth fog, spatial geometry, and scroll choreography into one continuous atmosphere.',
    difficulty: 'Advanced',
    difficultyVariant: 'violet',
    technologies: ['Three.js', 'GSAP', 'React', 'CSS'],
    styleKeywords: ['world', 'atmosphere', 'scene', 'cinematic', 'horizon', 'ambient'],
    howItWorks:
      'Layered lighting gradients, exponential fog, floating landmarks, and responsive camera movement merge behind unobtrusive UI overlays so every scroll feels like stepping deeper into the scene.',
    characteristics: [
      'Cohesive color grading and directional atmospheric fog',
      'Full-viewport framing that adapts across aspect ratios',
      'Balanced scrims ensuring text remains razor-readable',
      'Lazy-loaded heavy assets with crisp instant fallbacks',
    ],
    advantages: [
      'Transforms websites into memorable brand destinations',
      'Sustains emotional mood from hero straight to footer',
      'Encourages curiosity and deeper exploration',
    ],
    useCases: [
      'Interactive exhibitions, creative platforms, and launches',
      'Spatial storytelling hubs like UIverse’s own homepage',
      'Virtual showrooms and ambient portfolio rooms',
    ],
    relatedSlugs: ['3d-interfaces', 'parallax-scrolling', 'shader-effects'],
    previewNote: 'Layered SVG atmospheric horizon scene with glowing orb and ambient haze.',
  },

  // ── GROUP D: LAYOUT & STRUCTURE ───────────────────────────────────────────
  {
    slug: 'bento-grids',
    number: '13',
    name: 'Bento Grids',
    group: 'Layout & Structure',
    groupCode: 'Group D',
    shortDescription:
      'Modular asymmetrical tiles balancing rich feature snapshots with clean visual rhythm.',
    introduction:
      'Inspired by Japanese bento boxes, bento grids arrange content into crisp rectangular tiles of varied spans—turning dense product highlights into a scannable, visually rewarding mosaic.',
    difficulty: 'Beginner',
    difficultyVariant: 'success',
    technologies: ['HTML', 'CSS', 'Tailwind', 'React'],
    styleKeywords: ['grid', 'tiles', 'modular', 'mosaic', 'apple', 'cards'],
    howItWorks:
      'CSS Grid defines flexible column tracks (`grid-template-columns`), while featured cards span multiple columns or rows (`col-span-2`, `row-span-2`) and collapse naturally on mobile.',
    characteristics: [
      'Consistent outer gaps and matching rounded corners',
      'Deliberate focal hierarchy via varied tile spans',
      'Self-contained mini visuals paired with crisp micro-copy',
      'Smooth reflow from 4-column desktop to single-column phone',
    ],
    advantages: [
      'Scannable in seconds even with diverse content types',
      'Simple to extend by adding or reordering modular tiles',
      'Responsive natively through modern CSS Grid',
    ],
    useCases: [
      'Feature overview sections and specification summaries',
      'Personal portfolio hubs and quick-link boards',
      'Product marketing highlights and changelog recaps',
    ],
    relatedSlugs: ['dashboard-ui', 'responsive-ui', 'minimalism'],
    previewNote: 'Pure CSS Grid asymmetrical bento mosaic with varied accents.',
  },
  {
    slug: 'dashboard-ui',
    number: '14',
    name: 'Dashboard UI',
    group: 'Layout & Structure',
    groupCode: 'Group D',
    shortDescription:
      'High-clarity analytical workspaces pairing structured panels, KPI cues, and data rhythm.',
    introduction:
      'Dashboard UI organizes live status indicators, metrics, charts, and controls inside cohesive dark or light panels so users can monitor trends and act quickly without visual fatigue.',
    difficulty: 'Intermediate',
    difficultyVariant: 'blue',
    technologies: ['HTML', 'CSS', 'React', 'TypeScript'],
    styleKeywords: ['analytics', 'workspace', 'metrics', 'charts', 'admin', 'saas'],
    howItWorks:
      'A disciplined layout shell anchors navigation alongside a responsive grid of KPI stat cards, sparkline visualizations, and filterable data views sharing consistent spacing tokens.',
    characteristics: [
      'Clear visual distinction between primary KPIs and secondary logs',
      'Restrained semantic color cues (info, success, warning)',
      'Tabular numeric alignment for easy vertical scanning',
      'Collapsible sidebars and fluid card reflow on tablets',
    ],
    advantages: [
      'Reduces cognitive load across complex workflows',
      'Scales gracefully from quick widgets to enterprise apps',
      'Directly reusable component patterns across views',
    ],
    useCases: [
      'SaaS analytics consoles and developer monitoring tools',
      'Financial summaries, fitness trackers, and project boards',
      'Internal operations and content management hubs',
    ],
    relatedSlugs: ['bento-grids', 'responsive-ui', 'micro-interactions'],
    previewNote: 'Stylized dark-mode CSS/SVG cockpit illustrating KPI hierarchy and bar trends.',
  },
  {
    slug: 'responsive-ui',
    number: '15',
    name: 'Responsive UI',
    group: 'Layout & Structure',
    groupCode: 'Group D',
    shortDescription:
      'Fluid layouts and clamped typography adapting smoothly from phone to ultrawide display.',
    introduction:
      'Responsive UI ensures every interaction, headline, and grid feels native on every device—combining fluid spacing, CSS `clamp()` typography, flexible grids, and touch-friendly controls.',
    difficulty: 'Beginner',
    difficultyVariant: 'success',
    technologies: ['HTML', 'CSS', 'Tailwind'],
    styleKeywords: ['mobile', 'fluid', 'adaptive', 'breakpoints', 'viewport', 'grid'],
    howItWorks:
      'Mobile-first CSS rules establish clean single-column flow first, then progressively enhance layouts with responsive breakpoints (`sm`, `md`, `lg`, `xl`), container queries, and fluid `clamp()` sizing.',
    characteristics: [
      'Zero horizontal overflow at any viewport width',
      'Fluid heading and padding scales avoiding abrupt jumps',
      'Touch-friendly button targets (≥40px) on mobile',
      'Adaptive navigation collapsing into accessible drawers',
    ],
    advantages: [
      'One cohesive codebase serves every screen category',
      'Stronger accessibility, usability, and search performance',
      'Prevents brittle fixed-pixel layout breaks',
    ],
    useCases: [
      'Every modern production web app and landing page',
      'Documentation portals, e-commerce, and learning platforms',
      'Cross-device creative dashboards and portfolios',
    ],
    relatedSlugs: ['bento-grids', 'minimalism', 'experimental-layouts'],
    previewNote: 'Cascading CSS device frames showing desktop, tablet, and mobile parity.',
  },
  {
    slug: 'experimental-layouts',
    number: '16',
    name: 'Experimental Layouts',
    group: 'Layout & Structure',
    groupCode: 'Group D',
    shortDescription:
      'Rule-breaking editorial overlaps, diagonal framing, and bold artistic compositions.',
    introduction:
      'Experimental layouts intentionally step outside conventional 12-column templates—using asymmetrical framing, oversized background numerals, rotated labels, and overlapping planes for unforgettable storytelling.',
    difficulty: 'Intermediate',
    difficultyVariant: 'blue',
    technologies: ['HTML', 'CSS', 'GSAP', 'React'],
    styleKeywords: ['editorial', 'avant-garde', 'asymmetric', 'overlap', 'creative', 'art'],
    howItWorks:
      'Combines CSS Grid placement overlap, `clip-path`, vertical writing modes, and deliberate negative-margin offsets while safeguarding reading order and mobile reflow.',
    characteristics: [
      'Asymmetrical focal weights and unexpected negative space',
      'Overlapping typography, media frames, and geometric accents',
      'Vertical side rails and oversized structural numerals',
      'Thoughtful simplified stacking on compact screens',
    ],
    advantages: [
      'Instantly differentiates creative studios and flagship sites',
      'Turns scrolling into an art-directed narrative experience',
      'Showcases mastery of modern CSS layout engines',
    ],
    useCases: [
      'Digital exhibitions, creative coding portfolios, and zines',
      'Editorial storytelling features and studio showcases',
      'Concept product launches breaking away from templates',
    ],
    relatedSlugs: ['brutalism', 'kinetic-typography', 'immersive-environments'],
    previewNote: 'Asymmetrical CSS editorial composition with clipped geometry and vertical accent.',
  },
];

export function getCategoryBySlug(slug: string | undefined): ExploreCategory | undefined {
  return EXPLORE_CATEGORIES.find((cat) => cat.slug === slug);
}

export function getRelatedCategories(category: ExploreCategory): ExploreCategory[] {
  return category.relatedSlugs
    .map((slug) => EXPLORE_CATEGORIES.find((c) => c.slug === slug))
    .filter((item): item is ExploreCategory => Boolean(item));
}
