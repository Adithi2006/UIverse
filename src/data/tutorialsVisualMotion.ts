import type { CodeExampleItem } from '../components/learn/CodeExampleBlock';
import type { CategorySlug } from './categories';

export interface TutorialContent {
  readTime: string;
  featured?: boolean;
  summary: string;
  whatIsIt: string;
  steps: Array<{ title: string; detail: string }>;
  examples: CodeExampleItem[];
  commonMistakes: string[];
}

export const TUTORIALS_PART_A: Partial<Record<CategorySlug, TutorialContent>> = {
  glassmorphism: {
    readTime: '6 min read',
    featured: true,
    summary: 'Master frosted translucent surfaces, specular borders, and accessible contrast over vivid dark backdrops.',
    whatIsIt:
      'Glassmorphism mimics semi-transparent frosted glass floating above colorful gradients or imagery. Instead of solid fills, it uses blur and soft edge highlights to separate UI layers naturally.',
    steps: [
      { title: 'Layer a colorful backdrop first', detail: 'Glass looks flat on solid colors. Place soft violet, blue, or warm radial gradients behind your panel.' },
      { title: 'Apply semi-transparent fill', detail: 'Use `rgba()` with low alpha (0.08–0.22) so underlying shapes bleed gently through.' },
      { title: 'Add backdrop blur', detail: 'Pair `-webkit-backdrop-filter` and `backdrop-filter: blur(18px)` for crisp frosted diffusion.' },
      { title: 'Define edges with a 1px highlight', detail: 'A subtle translucent white border simulates catching light along the glass rim.' },
      { title: 'Verify text contrast', detail: 'Always keep foreground copy bright and readable regardless of which gradient passes behind it.' },
    ],
    examples: [
      {
        heading: 'Core Frosted Glass Card CSS',
        purpose: 'Creates a reusable frosted panel that floats cleanly over gradients and moving orbs.',
        language: 'css',
        filename: 'glass-card.css',
        code: `.glass-card {
  background: rgba(255, 255, 255, 0.12);
  -webkit-backdrop-filter: blur(18px) saturate(140%);
  backdrop-filter: blur(18px) saturate(140%);
  border: 1px solid rgba(255, 255, 255, 0.22);
  border-radius: 20px;
  box-shadow: 0 24px 56px -16px rgba(0, 0, 0, 0.65);
  color: #f8fafc;
}`,
        keyPoints: [
          { term: 'backdrop-filter', detail: 'Blurs and saturates pixels directly behind the element.' },
          { term: '-webkit-backdrop-filter', detail: 'Ensures consistent frosted rendering in Safari.' },
          { term: 'border: 1px solid ...', detail: 'Creates the crisp specular edge characteristic of glass.' },
        ],
        expectedOutput: 'A translucent rounded card that smoothly softens any glowing gradient behind it while keeping white text sharp.',
      },
      {
        heading: 'Reusable React Glass Surface',
        purpose: 'Wraps any content inside a typed, configurable frosted container.',
        language: 'react',
        filename: 'GlassPanel.tsx',
        code: `interface GlassPanelProps {
  blur?: number;
  children: React.ReactNode;
}

export function GlassPanel({ blur = 18, children }: GlassPanelProps) {
  return (
    <div
      className="rounded-2xl border border-white/20 bg-white/10 p-6 shadow-2xl"
      style={{
        WebkitBackdropFilter: \`blur(\${blur}px)\`,
        backdropFilter: \`blur(\${blur}px)\`,
      }}
    >
      {children}
    </div>
  );
}`,
        keyPoints: [
          { term: 'blur = 18', detail: 'Provides a sensible default frosted strength.' },
          { term: 'bg-white/10', detail: 'Sets 10% white transparency using Tailwind v4 opacity syntax.' },
        ],
        expectedOutput: 'A flexible React component whose blur intensity can be adjusted dynamically via props.',
      },
    ],
    commonMistakes: [
      'Stacking glassmorphism over a flat black background where blur is invisible.',
      'Making text too dim when bright glowing shapes sit directly behind it.',
      'Applying excessive blur radii to dozens of scrolling cards, hurting mobile frame rates.',
    ],
  },

  neumorphism: {
    readTime: '5 min read',
    summary: 'Sculpt soft extruded buttons and inset wells using opposing directional shadows.',
    whatIsIt:
      'Neumorphism (Soft UI) gives elements a physical, embossed look—as if pressed directly out of or into the background surface itself using gentle opposing shadows.',
    steps: [
      { title: 'Match foreground and background color', detail: 'Both the parent canvas and card must share the exact same matte hex color.' },
      { title: 'Create a lighter and darker tint', detail: 'Derive one slightly brighter shadow color (top-left) and one darker shade (bottom-right).' },
      { title: 'Pair dual opposing box shadows', detail: 'Positive offsets cast the dark shadow; negative offsets cast the light highlight.' },
      { title: 'Switch to inset for pressed states', detail: 'Prefix both shadows with `inset` when buttons are active or toggled down.' },
    ],
    examples: [
      {
        heading: 'Raised vs. Pressed Soft UI Button',
        purpose: 'Demonstrates how flipping shadows to `inset` gives immediate tactile physical depth.',
        language: 'css',
        filename: 'soft-ui.css',
        code: `:root {
  --surface: #1b2033;
  --light: #272f4b;
  --dark: #0e111d;
}

.soft-button {
  background: var(--surface);
  border-radius: 18px;
  box-shadow: 9px 9px 18px var(--dark), -9px -9px 18px var(--light);
  transition: box-shadow 180ms ease;
}

.soft-button[aria-pressed="true"] {
  box-shadow: inset 6px 6px 12px var(--dark), inset -6px -6px 12px var(--light);
}`,
        keyPoints: [
          { term: 'box-shadow (dual)', detail: 'Simulates soft light coming from the top-left corner.' },
          { term: 'inset', detail: 'Reverses depth so the control appears physically recessed.' },
        ],
        expectedOutput: 'A pillowy raised button that visibly depresses into the matte background when activated.',
      },
    ],
    commonMistakes: [
      'Low contrast between controls and the background, hurting accessibility for low-vision users.',
      'Forgetting clear focus rings or accent color cues for active toggled states.',
      'Using neumorphism on long text-heavy lists instead of compact controls.',
    ],
  },

  brutalism: {
    readTime: '4 min read',
    summary: 'Break away from soft UI with thick outlines, flat bold colors, and snappy offset shadows.',
    whatIsIt:
      'Neo-brutalism celebrates unapologetic clarity: solid borders, zero-blur offset drop shadows, saturated flat fills, and heavy display typography that feels tactile and memorable.',
    steps: [
      { title: 'Pick high-contrast flat colors', detail: 'Skip gradients and soft blurs—pair vivid accents like acid lime or yellow with stark `#0a0a0a` ink.' },
      { title: 'Draw crisp thick borders', detail: 'Use `2px–4px solid #0a0a0a` outlines to anchor every container.' },
      { title: 'Add a hard zero-blur shadow', detail: 'Set `box-shadow: 6px 6px 0 #0a0a0a` with `0` blur radius.' },
      { title: 'Animate press along the shadow vector', detail: 'On `:active`, translate by `4px, 4px` and shrink the shadow to feel like a mechanical stamp.' },
    ],
    examples: [
      {
        heading: 'Neo-Brutalist Press Button',
        purpose: 'Replicates a punchy mechanical click by moving the button into its hard shadow.',
        language: 'css',
        filename: 'brutal-btn.css',
        code: `.brutal-btn {
  background: #fef08a;
  color: #0a0a0a;
  font-weight: 800;
  text-transform: uppercase;
  padding: 12px 22px;
  border: 3px solid #0a0a0a;
  box-shadow: 6px 6px 0 #0a0a0a;
  transition: transform 100ms ease, box-shadow 100ms ease;
}

.brutal-btn:active {
  transform: translate(4px, 4px);
  box-shadow: 2px 2px 0 #0a0a0a;
}`,
        keyPoints: [
          { term: '0 blur radius', detail: 'Creates the crisp comic-poster hard edge shadow.' },
          { term: 'translate(4px, 4px)', detail: 'Physically snaps the button down onto its shadow.' },
        ],
        expectedOutput: 'A bold yellow outlined button that snaps satisfyingly downward when pressed.',
      },
    ],
    commonMistakes: [
      'Sacrificing readability by placing low-contrast neon text on bright backgrounds.',
      'Mixing soft glassy shadows with hard neo-brutalist outlines in the same card.',
    ],
  },

  minimalism: {
    readTime: '4 min read',
    summary: 'Use whitespace, disciplined typographic scale, and hairline dividers for effortless clarity.',
    whatIsIt:
      'Minimalism removes decorative clutter until only essential hierarchy, alignment, and breathing room remain—letting typography and content carry the entire visual impact.',
    steps: [
      { title: 'Establish a strict type scale', detail: 'Contrast generous headings against quiet small labels to build instant order.' },
      { title: 'Give content generous padding', detail: 'Use consistent multiples of `8px` (`16px`, `32px`, `64px`) to rhythmically separate blocks.' },
      { title: 'Limit your color palette', detail: 'Rely on neutrals plus at most one intentional accent color for primary actions.' },
      { title: 'Replace boxes with hairline rules', detail: 'Thin `1px` dividers keep interfaces open and breathable.' },
    ],
    examples: [
      {
        heading: 'Clean Editorial Header Structure',
        purpose: 'Pairs crisp semantic HTML with fluid `clamp()` sizing and generous negative space.',
        language: 'html',
        filename: 'minimal-hero.html',
        code: `<article class="minimal-card">
  <span class="eyebrow">Issue 04</span>
  <hr class="hairline" />
  <h1>Clarity begins where decoration ends.</h1>
  <p>Restraint and balanced rhythm keep every message effortless to read.</p>
</article>`,
        keyPoints: [
          { term: '<article>', detail: 'Semantic container communicating self-contained editorial copy.' },
          { term: 'hr.hairline', detail: 'Subtle horizontal divider replacing heavy card borders.' },
        ],
        expectedOutput: 'An airy editorial layout where the headline dominates cleanly without boxes or clutter.',
      },
    ],
    commonMistakes: [
      'Confusing minimalism with blankness by removing necessary labels or visual affordances.',
      'Using ultra-thin gray text that fails WCAG contrast guidelines.',
    ],
  },

  'parallax-scrolling': {
    readTime: '7 min read',
    featured: true,
    summary: 'Shift background, midground, and foreground planes at different velocities using GPU transforms.',
    whatIsIt:
      'Parallax scrolling creates an illusion of depth by moving distant layers more slowly than close layers as the user scrolls or glides the mouse.',
    steps: [
      { title: 'Separate content into depth layers', detail: 'Group backdrop glow, distant ridge, floating accent, and foreground copy independently.' },
      { title: 'Compute normalized progress (0 → 1)', detail: 'Track scroll offset divided by total scrollable travel.' },
      { title: 'Multiply progress by layer depth', detail: 'Small multipliers (0.1–0.2) feel distant; larger ones (0.5–0.9) feel close.' },
      { title: 'Use `translate3d()` only', detail: 'Animating transform keeps motion on the GPU compositor for smooth 60fps.' },
      { title: 'Respect reduced motion', detail: 'Disable parallax offsets when `prefers-reduced-motion: reduce` matches.' },
    ],
    examples: [
      {
        heading: 'Smooth Scroll Progress Hook',
        purpose: 'Tracks vertical scroll ratio inside a container without triggering heavy layout reflows.',
        language: 'javascript',
        filename: 'parallax.js',
        code: `const container = document.querySelector('.parallax-stage');
const layers = document.querySelectorAll('[data-depth]');

container.addEventListener('scroll', () => {
  const max = container.scrollHeight - container.clientHeight;
  const progress = max > 0 ? container.scrollTop / max : 0;

  layers.forEach((layer) => {
    const depth = Number(layer.dataset.depth || 0);
    const offsetY = -progress * depth * 120;
    layer.style.transform = \`translate3d(0, \${offsetY.toFixed(1)}px, 0)\`;
  });
}, { passive: true });`,
        keyPoints: [
          { term: 'passive: true', detail: 'Allows the browser to scroll smoothly without waiting on JS.' },
          { term: 'translate3d()', detail: 'Promotes layer movement to GPU compositing.' },
          { term: 'data-depth', detail: 'Declaratively controls each plane’s relative speed.' },
        ],
        expectedOutput: 'Each plane glides upward at its own pace as you scroll, producing realistic layered depth.',
      },
    ],
    commonMistakes: [
      'Animating `top` or `margin-top` instead of `transform`, causing jerky frame drops.',
      'Extreme depth multipliers that make users feel dizzy or hide readable text.',
    ],
  },

  'micro-interactions': {
    readTime: '6 min read',
    summary: 'Design snappy 120–300ms hover, toggle, copy, and loading feedback loops that delight users.',
    whatIsIt:
      'Micro-interactions are compact, purposeful responses to user input—like a heart pulse, toggle slide, loading spinner, or clipboard confirmation—that make interfaces feel attentive.',
    steps: [
      { title: 'Identify the trigger', detail: 'Every micro-interaction starts with an event: click, hover, focus, or toggle.' },
      { title: 'Keep timing crisp', detail: 'Aim for 120–260ms so feedback feels responsive rather than sluggish.' },
      { title: 'Use spring or ease-out curves', detail: 'A gentle overshoot cubic-bezier gives toggles satisfying physical bounce.' },
      { title: 'Communicate state accessibly', detail: 'Update `aria-pressed`, `aria-checked`, or `disabled` alongside visual animation.' },
    ],
    examples: [
      {
        heading: 'Copy-to-Clipboard Confirmation Button',
        purpose: 'Gives instant confirmation feedback and automatically resets after 1.8 seconds.',
        language: 'typescript',
        filename: 'useCopyFeedback.ts',
        code: `import { useEffect, useState } from 'react';

export function useCopyFeedback(delay = 1800) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = window.setTimeout(() => setCopied(false), delay);
    return () => window.clearTimeout(id);
  }, [copied, delay]);

  async function copy(text: string) {
    await navigator.clipboard.writeText(text);
    setCopied(true);
  }

  return { copied, copy };
}`,
        keyPoints: [
          { term: 'clearTimeout', detail: 'Cleans up pending timers if the component unmounts early.' },
          { term: 'navigator.clipboard', detail: 'Modern async browser API for copying text cleanly.' },
        ],
        expectedOutput: 'Buttons flip immediately from "Copy" to "Copied!" and reset cleanly after 1.8s.',
      },
    ],
    commonMistakes: [
      'Animating everything continuously even when the user is not interacting.',
      'Forgetting to disable submit buttons during async loading states.',
    ],
  },

  'kinetic-typography': {
    readTime: '6 min read',
    summary: 'Turn headlines into living focal points using masked slide reveals, waves, and seamless marquees.',
    whatIsIt:
      'Kinetic typography treats text itself as motion artwork—choreographing letters, words, and repeating marquee strips to establish mood and tempo without heavy media.',
    steps: [
      { title: 'Split copy into letters or lines', detail: 'Wrap characters in inline-block spans so transforms apply per glyph.' },
      { title: 'Mask the overflow boundary', detail: 'Put `overflow: hidden` on each outer wrapper for crisp cinematic slide-ups.' },
      { title: 'Stagger animation delays', detail: 'Multiply glyph index by `0.04s` for smooth wave rhythm.' },
      { title: 'Duplicate marquee tracks', detail: 'Repeat content twice and translate `-50%` for an invisible seamless loop.' },
    ],
    examples: [
      {
        heading: 'Seamless Infinite CSS Marquee',
        purpose: 'Loops kinetic display copy smoothly with zero JavaScript animation frames.',
        language: 'css',
        filename: 'marquee.css',
        code: `.marquee-track {
  display: flex;
  width: max-content;
  gap: 2rem;
  animation: scroll-marquee 14s linear infinite;
}

@keyframes scroll-marquee {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
}`,
        keyPoints: [
          { term: 'width: max-content', detail: 'Prevents text from wrapping onto a second line.' },
          { term: 'translateX(-50%)', detail: 'Loops seamlessly when children are duplicated back-to-back.' },
        ],
        expectedOutput: 'Text glides continuously horizontally across the screen with zero jump at loop reset.',
      },
    ],
    commonMistakes: [
      'Making body copy move continuously—reserve kinetic motion for display headings.',
      'Not preserving non-breaking spaces (`\\u00A0`) between words when splitting strings into spans.',
    ],
  },

  'scroll-animations': {
    readTime: '7 min read',
    summary: 'Choreograph section entrances, staggered card reveals, and scrubbed progress timelines.',
    whatIsIt:
      'Scroll animations synchronize UI motion with viewport position—revealing sections purposefully as readers move down the page using GSAP ScrollTrigger or IntersectionObserver.',
    steps: [
      { title: 'Choose reveal triggers intentionally', detail: 'Trigger reveals around `top 85%` so content appears just as the eye reaches it.' },
      { title: 'Use `once: true` for reading flow', detail: 'Avoid making paragraphs disappear every time someone scrolls back up.' },
      { title: 'Cleanup inside React effects', detail: 'Always wrap GSAP timelines in `gsap.context()` and call `ctx.revert()` on unmount.' },
      { title: 'Honor reduced motion', detail: 'Leave elements at `opacity: 1` immediately when reduced motion is enabled.' },
    ],
    examples: [
      {
        heading: 'Clean GSAP ScrollTrigger Setup in React',
        purpose: 'Staggers cards cleanly into view once scrolled into the viewport with automatic cleanup.',
        language: 'react',
        filename: 'ScrollReveal.tsx',
        code: `import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function ScrollReveal({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.from(el, {
        y: 28,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 86%', once: true },
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return <div ref={ref}>{children}</div>;
}`,
        keyPoints: [
          { term: 'gsap.context()', detail: 'Scopes selectors and tracks all triggers for safe unmount cleanup.' },
          { term: 'once: true', detail: 'Ensures cards stay visible once revealed.' },
        ],
        expectedOutput: 'Wrapped content glides upward and fades in smoothly the first time it enters view.',
      },
    ],
    commonMistakes: [
      'Forgetting `ctx.revert()` in React Strict Mode, causing duplicated ScrollTriggers.',
      'Leaving elements permanently stuck at `opacity: 0` when scroll triggers fail to fire.',
    ],
  },
};
