import type { CSSProperties } from 'react';
import type { CategorySlug } from '../../data/categories';
import { cn } from '../../utils/cn';

interface CategoryPreviewProps {
  slug: CategorySlug;
  size?: 'card' | 'detail';
  className?: string;
}

/**
 * 16 distinct, lightweight CSS/SVG visual representations—one tailored to each
 * UIverse category—supporting both gallery card thumbnails and large detail banners.
 */
export function CategoryPreview({ slug, size = 'card', className }: CategoryPreviewProps) {
  const heightClass = size === 'detail' ? 'h-64 sm:h-80 lg:h-96' : 'h-44';
  const baseClass = cn(
    'relative w-full overflow-hidden rounded-lg border border-white/10 select-none',
    heightClass,
    className
  );

  switch (slug) {
    case 'glassmorphism':
      return (
        <div className={cn(baseClass, 'flex items-center justify-center bg-[#070917]')}>
          <div className="absolute -left-6 top-2 h-32 w-32 rounded-full bg-accent-violet/55 blur-2xl" />
          <div className="absolute -right-6 bottom-0 h-32 w-32 rounded-full bg-accent-electric/45 blur-2xl" />
          <div className="absolute left-1/2 top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full bg-pink-500/35 blur-xl" />
          <div className="relative w-4/6 max-w-xs rounded-xl border border-white/25 bg-white/10 p-4 shadow-2xl backdrop-blur-xl transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-105 motion-reduce:transform-none">
            <div className="flex items-center justify-between">
              <span className="h-2.5 w-2.5 rounded-full bg-accent-lavender/90" />
              <span className="h-1.5 w-10 rounded-full bg-white/30" />
            </div>
            <div className="mt-4 h-2.5 w-3/4 rounded-full bg-white/25" />
            <div className="mt-2 h-2 w-1/2 rounded-full bg-white/15" />
          </div>
        </div>
      );

    case 'neumorphism':
      return (
        <div className={cn(baseClass, 'flex items-center justify-center gap-4 bg-[#181c2c]')}>
          <div
            className="flex h-20 w-20 items-center justify-center rounded-2xl bg-[#181c2c] transition-transform duration-300 group-hover:scale-105 motion-reduce:transform-none"
            style={{
              boxShadow: '9px 9px 18px #0d0f18, -9px -9px 18px #232940',
            }}
          >
            <div
              className="h-8 w-8 rounded-full bg-[#181c2c]"
              style={{
                boxShadow: 'inset 4px 4px 8px #0d0f18, inset -4px -4px 8px #232940',
              }}
            />
          </div>
          <div
            className="flex h-12 w-24 items-center rounded-full bg-[#181c2c] p-1.5"
            style={{
              boxShadow: 'inset 5px 5px 10px #0d0f18, inset -5px -5px 10px #232940',
            }}
          >
            <div
              className="h-9 w-9 rounded-full bg-accent-violet transition-transform duration-300 group-hover:translate-x-12 motion-reduce:transform-none"
              style={{
                boxShadow: '0 0 14px rgba(139,92,246,0.55)',
              }}
            />
          </div>
        </div>
      );

    case 'brutalism':
      return (
        <div className={cn(baseClass, 'flex items-center justify-center bg-[#d9f99d]')}>
          <div
            className="flex w-4/5 max-w-64 flex-col gap-2 border-3 border-[#0a0a0a] bg-[#fef08a] p-4 transition-transform duration-200 group-hover:-translate-x-1 group-hover:-translate-y-1 motion-reduce:transform-none"
            style={{ boxShadow: '6px 6px 0 #0a0a0a' }}
          >
            <span className="inline-block w-fit border-2 border-[#0a0a0a] bg-accent-violet px-2 py-0.5 font-mono text-[0.65rem] font-bold text-white uppercase">
              RAW UI
            </span>
            <p className="font-display text-xl font-black leading-none tracking-tight text-[#0a0a0a] uppercase sm:text-2xl">
              Bold Grid
            </p>
            <div className="mt-1 h-2.5 w-full border-2 border-[#0a0a0a] bg-accent-electric" />
          </div>
        </div>
      );

    case 'minimalism':
      return (
        <div className={cn(baseClass, 'flex flex-col justify-between bg-[#f4f4f5] p-6 text-[#09090b]')}>
          <div className="flex items-center justify-between">
            <span className="h-2.5 w-2.5 rounded-full bg-[#09090b]" />
            <span className="font-mono text-[0.65rem] tracking-[0.2em] text-[#52525b] uppercase">
              04 / Less
            </span>
          </div>
          <div>
            <p className="font-display text-3xl font-medium tracking-tight sm:text-4xl">
              Quiet Form.
            </p>
            <div className="mt-3 h-px w-full bg-[#d4d4d8]" />
          </div>
        </div>
      );

    case 'parallax-scrolling':
      return (
        <div className={cn(baseClass, 'bg-linear-to-b from-[#0b1026] via-[#1c1b4b] to-[#311b5e]')}>
          <div className="absolute right-10 top-6 h-12 w-12 rounded-full bg-linear-to-br from-[#fde68a] to-[#f6b392] opacity-85 blur-[1px]" />
          <div className="absolute inset-x-0 bottom-0 h-24 rounded-t-[60%] bg-[#2d2466]/80 transition-transform duration-700 group-hover:-translate-y-2 motion-reduce:transform-none" />
          <div className="absolute -left-6 bottom-0 h-20 w-4/5 rounded-tr-[100%] bg-[#191540] transition-transform duration-500 group-hover:translate-x-2 motion-reduce:transform-none" />
          <div className="absolute -right-6 bottom-0 h-16 w-4/5 rounded-tl-[100%] bg-[#070713] transition-transform duration-500 group-hover:-translate-x-3 motion-reduce:transform-none" />
        </div>
      );

    case 'micro-interactions':
      return (
        <div className={cn(baseClass, 'flex items-center justify-center gap-4 bg-[#070917]')}>
          <div className="relative flex h-14 w-28 items-center rounded-full border border-accent-lavender/35 bg-accent-purple/20 p-1.5">
            <span className="h-11 w-11 rounded-full bg-linear-to-br from-accent-lavender to-accent-electric shadow-[0_0_20px_rgba(139,92,246,0.7)] transition-transform duration-300 group-hover:translate-x-14 motion-reduce:transform-none" />
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-(--color-status-success)/40 bg-(--color-status-success)/15 text-(--color-status-success) transition-transform duration-300 group-hover:scale-110 motion-reduce:transform-none">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
        </div>
      );

    case 'kinetic-typography':
      return (
        <div className={cn(baseClass, 'flex flex-col justify-center gap-1 bg-[#0a0618]')}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(168,85,247,0.35),transparent_65%)]" />
          <p className="-rotate-3 whitespace-nowrap font-display text-3xl font-bold tracking-tight text-white/95 transition-transform duration-500 group-hover:translate-x-4 motion-reduce:transform-none sm:text-4xl">
            MOVE · FLOW · TYPE · MOVE
          </p>
          <p className="-rotate-3 whitespace-nowrap font-display text-3xl font-bold tracking-tight text-brand-gradient transition-transform duration-500 group-hover:-translate-x-4 motion-reduce:transform-none sm:text-4xl">
            KINETIC · RHYTHM · PULSE
          </p>
        </div>
      );

    case 'scroll-animations':
      return (
        <div className={cn(baseClass, 'flex items-end justify-center gap-3 bg-[#060918] p-6')}>
          {[32, 52, 74, 96, 62, 84].map((pct, idx) => (
            <div
              key={idx}
              className="w-6 rounded-t-md bg-linear-to-t from-accent-indigo/60 via-accent-violet to-accent-electric transition-transform duration-500 origin-bottom group-hover:scale-y-110 motion-reduce:transform-none sm:w-8"
              style={{
                height: `${pct}%`,
                transitionDelay: `${idx * 40}ms`,
              }}
            />
          ))}
        </div>
      );

    case '3d-interfaces':
      return (
        <div className={cn(baseClass, 'flex items-center justify-center bg-[#04040c]')}>
          <div className="absolute h-36 w-36 rounded-full bg-accent-violet/28 blur-2xl" />
          <svg
            viewBox="0 0 180 180"
            fill="none"
            aria-hidden="true"
            className="anim-crystal-hero relative h-36 w-36 sm:h-40 sm:w-40"
          >
            <polygon points="108,16 32,96 90,112" fill="rgba(147,197,253,0.72)" stroke="#e0f2fe" strokeWidth="1.2" />
            <polygon points="108,16 150,92 90,112" fill="rgba(246,179,146,0.55)" stroke="#ffdec9" strokeWidth="1.2" />
            <polygon points="32,96 86,166 90,112" fill="rgba(139,92,246,0.68)" stroke="#ddd6fe" strokeWidth="1.2" />
            <polygon points="150,92 86,166 90,112" fill="rgba(49,16,92,0.86)" stroke="#f6b392" strokeWidth="1.2" />
          </svg>
        </div>
      );

    case 'particle-effects': {
      const embers = [
        { l: '14%', t: '30%', s: 6, c: '#c4b5fd', d: '0s' },
        { l: '28%', t: '66%', s: 5, c: '#38bdf8', d: '-1s' },
        { l: '42%', t: '24%', s: 8, c: '#f6b392', d: '-2s' },
        { l: '54%', t: '52%', s: 10, c: '#a855f7', d: '-0.6s' },
        { l: '66%', t: '28%', s: 6, c: '#7dd3fc', d: '-1.8s' },
        { l: '78%', t: '64%', s: 7, c: '#fb923c', d: '-2.6s' },
        { l: '86%', t: '38%', s: 5, c: '#f8fafc', d: '-3s' },
        { l: '20%', t: '80%', s: 4, c: '#818cf8', d: '-1.4s' },
        { l: '62%', t: '80%', s: 5, c: '#f472b6', d: '-2.2s' },
      ];
      return (
        <div className={cn(baseClass, 'bg-[#030309]')}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(124,58,237,0.34),transparent_66%)]" />
          {embers.map((e, i) => (
            <span
              key={i}
              aria-hidden="true"
              className="anim-particle absolute rounded-full"
              style={
                {
                  left: e.l,
                  top: e.t,
                  width: `${e.s}px`,
                  height: `${e.s}px`,
                  backgroundColor: e.c,
                  boxShadow: `0 0 ${e.s * 3}px ${e.c}`,
                  '--dx': `${i % 2 === 0 ? 18 : -18}px`,
                  '--dy': `${i % 3 === 0 ? -24 : 20}px`,
                  '--duration': `${6 + (i % 4)}s`,
                  '--delay': e.d,
                } as CSSProperties
              }
            />
          ))}
        </div>
      );
    }

    case 'shader-effects':
      return (
        <div
          className={cn(baseClass, 'bg-[#050512]')}
          style={{
            backgroundImage: [
              'radial-gradient(60% 80% at 20% 25%, rgba(168,85,247,0.85) 0%, transparent 65%)',
              'radial-gradient(65% 75% at 80% 30%, rgba(56,189,248,0.82) 0%, transparent 62%)',
              'radial-gradient(60% 70% at 50% 85%, rgba(236,72,153,0.72) 0%, transparent 65%)',
              'radial-gradient(45% 55% at 75% 80%, rgba(246,179,146,0.68) 0%, transparent 60%)',
            ].join(','),
          }}
        >
          <svg
            viewBox="0 0 320 180"
            preserveAspectRatio="none"
            className="h-full w-full opacity-45 mix-blend-screen"
            aria-hidden="true"
          >
            <path d="M0,90 Q80,20 160,90 T320,90" fill="none" stroke="#fff" strokeWidth="1.5" />
            <path d="M0,112 Q80,42 160,112 T320,112" fill="none" stroke="#c4b5fd" strokeWidth="1.2" />
            <path d="M0,68 Q80,138 160,68 T320,68" fill="none" stroke="#7dd3fc" strokeWidth="1.2" />
          </svg>
        </div>
      );

    case 'immersive-environments':
      return (
        <div
          className={cn(
            baseClass,
            'bg-linear-to-b from-[#07051a] via-[#21134a] to-[#040308]'
          )}
        >
          <div className="anim-halo absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full bg-linear-to-br from-accent-lavender via-accent-purple to-accent-electric opacity-75 blur-md" />
          <div className="absolute left-1/2 top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/40 bg-linear-to-br from-white/40 to-accent-violet/30 backdrop-blur-sm" />
          <div className="absolute inset-x-0 bottom-0 h-14 bg-linear-to-t from-[#030308] via-[#0d0a24]/90 to-transparent" />
          <div className="crystal-grid-mist absolute inset-x-0 bottom-0 h-20 opacity-80" />
        </div>
      );

    case 'bento-grids':
      return (
        <div className={cn(baseClass, 'grid grid-cols-3 grid-rows-2 gap-2 bg-[#070917] p-3.5')}>
          <div className="col-span-2 rounded-lg border border-accent-lavender/25 bg-linear-to-br from-accent-violet/45 to-accent-indigo/25" />
          <div className="row-span-2 rounded-lg border border-accent-electric/30 bg-linear-to-b from-accent-electric/35 to-[#0e1329]" />
          <div className="rounded-lg border border-white/12 bg-white/8" />
          <div className="rounded-lg border border-(--color-accent-peach)/35 bg-(--color-accent-peach)/22" />
        </div>
      );

    case 'dashboard-ui':
      return (
        <div className={cn(baseClass, 'flex flex-col gap-2.5 bg-[#070a18] p-3.5')}>
          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-md border border-white/10 bg-white/5 p-2">
              <div className="h-1.5 w-8 rounded-full bg-white/25" />
              <div className="mt-2 h-3 w-12 rounded-sm bg-accent-violet/65" />
            </div>
            <div className="rounded-md border border-white/10 bg-white/5 p-2">
              <div className="h-1.5 w-8 rounded-full bg-white/25" />
              <div className="mt-2 h-3 w-10 rounded-sm bg-accent-electric/65" />
            </div>
            <div className="rounded-md border border-white/10 bg-white/5 p-2">
              <div className="h-1.5 w-8 rounded-full bg-white/25" />
              <div className="mt-2 h-3 w-11 rounded-sm bg-(--color-status-success)/65" />
            </div>
          </div>
          <div className="flex flex-1 items-end gap-1.5 rounded-md border border-white/10 bg-white/4 p-2.5">
            {[40, 62, 52, 78, 68, 92, 74, 86].map((h, idx) => (
              <span
                key={idx}
                className="flex-1 rounded-t-sm bg-linear-to-t from-accent-blue/50 to-accent-lavender/85"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
      );

    case 'responsive-ui':
      return (
        <div className={cn(baseClass, 'flex items-end justify-center gap-2.5 bg-[#070917] p-4')}>
          {/* Desktop */}
          <div className="h-24 w-36 rounded-t-lg border border-white/20 bg-white/6 p-2">
            <div className="h-2 w-full rounded-sm bg-accent-violet/45" />
            <div className="mt-2 grid grid-cols-3 gap-1.5">
              <span className="h-12 rounded-sm bg-white/12" />
              <span className="h-12 rounded-sm bg-white/12" />
              <span className="h-12 rounded-sm bg-white/12" />
            </div>
          </div>
          {/* Tablet */}
          <div className="h-20 w-16 rounded-t-lg border border-accent-electric/35 bg-accent-electric/12 p-1.5">
            <div className="h-2 w-full rounded-sm bg-accent-electric/45" />
            <div className="mt-1.5 grid grid-cols-2 gap-1">
              <span className="h-10 rounded-sm bg-white/16" />
              <span className="h-10 rounded-sm bg-white/16" />
            </div>
          </div>
          {/* Mobile */}
          <div className="h-16 w-10 rounded-t-lg border border-accent-lavender/45 bg-accent-purple/18 p-1">
            <div className="h-1.5 w-full rounded-sm bg-accent-lavender/60" />
            <div className="mt-1.5 h-9 rounded-sm bg-white/18" />
          </div>
        </div>
      );

    case 'experimental-layouts':
      return (
        <div className={cn(baseClass, 'bg-[#09061a]')}>
          <div
            className="absolute inset-0 bg-linear-to-br from-accent-violet/50 via-transparent to-accent-electric/40"
            style={{ clipPath: 'polygon(0 0, 66% 0, 42% 100%, 0% 100%)' }}
          />
          <span className="absolute right-4 top-2 font-display text-7xl font-bold leading-none text-white/14 sm:text-8xl">
            16
          </span>
          <div className="absolute bottom-4 left-5 rotate-[-4deg] rounded-sm border border-(--color-accent-peach)/65 bg-[#05050a]/80 px-3 py-1.5 font-mono text-xs tracking-widest text-(--color-accent-peach) uppercase">
            Off-Grid Editorial
          </div>
        </div>
      );
  }
}
