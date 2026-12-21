import { useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { DemoShell, DemoSlider, DemoSwitch } from '../DemoControls';

const INITIAL = {
  depth: 100,
  pointerParallax: true,
};

export function ParallaxScrollingDemo() {
  const [depth, setDepth] = useState(INITIAL.depth);
  const [pointerParallax, setPointerParallax] = useState(INITIAL.pointerParallax);
  const [scrollPos, setScrollPos] = useState(0);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const scrollerRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const factor = reduced ? 0 : depth / 100;
  const px = pointerParallax && !reduced ? pointer.x : 0;
  const py = pointerParallax && !reduced ? pointer.y : 0;

  const handleReset = () => {
    setDepth(INITIAL.depth);
    setPointerParallax(INITIAL.pointerParallax);
    setPointer({ x: 0, y: 0 });
    if (scrollerRef.current) scrollerRef.current.scrollTop = 0;
    setScrollPos(0);
  };

  return (
    <DemoShell
      title="Multi-Plane Parallax Viewport"
      subtitle="Scroll inside the stage or glide your mouse to see depth layers shift at distinct speeds."
      onReset={handleReset}
      stageClassName="p-0 sm:p-0"
      stage={
        <div
          ref={scrollerRef}
          onScroll={(e) => {
            const el = e.currentTarget;
            const max = el.scrollHeight - el.clientHeight;
            setScrollPos(max > 0 ? el.scrollTop / max : 0);
          }}
          onPointerMove={(e) => {
            if (!pointerParallax || e.pointerType !== 'mouse') return;
            const r = e.currentTarget.getBoundingClientRect();
            setPointer({
              x: (e.clientX - r.left) / r.width - 0.5,
              y: (e.clientY - r.top) / r.height - 0.5,
            });
          }}
          onPointerLeave={() => setPointer({ x: 0, y: 0 })}
          className="relative h-96 w-full overflow-y-auto bg-linear-to-b from-[#07091d] via-[#181344] to-[#05050a]"
        >
          {/* Sticky viewport displaying layered parallax world */}
          <div className="sticky top-0 flex h-96 w-full items-center justify-center overflow-hidden">
            {/* Far glowing sun/moon */}
            <div
              aria-hidden="true"
              className="absolute right-16 top-12 h-24 w-24 rounded-full bg-linear-to-br from-[#fde68a] via-[#f6b392] to-accent-violet opacity-85 blur-[1px]"
              style={{
                transform: `translate3d(${px * 12 * factor}px, ${(scrollPos * 70 + py * 12) * factor}px, 0)`,
              }}
            />

            {/* Back ridge */}
            <div
              aria-hidden="true"
              className="absolute inset-x-[-10%] bottom-0 h-48 rounded-t-[55%] bg-[#2d2066]/85"
              style={{
                transform: `translate3d(${px * 22 * factor}px, ${(scrollPos * -35 + py * 10) * factor}px, 0)`,
              }}
            />

            {/* Floating crystal mid-plane */}
            <div
              aria-hidden="true"
              className="absolute left-[18%] top-[28%] h-20 w-20 rotate-45 rounded-xl border border-accent-lavender/45 bg-linear-to-br from-accent-violet/55 to-accent-electric/35 backdrop-blur-md"
              style={{
                transform: `translate3d(${-px * 38 * factor}px, ${(scrollPos * -95 - py * 18) * factor}px, 0) rotate(${45 + scrollPos * 50 * factor}deg)`,
              }}
            />

            {/* Foreground silhouette left */}
            <div
              aria-hidden="true"
              className="absolute -left-12 bottom-0 h-32 w-4/5 rounded-tr-[100%] bg-[#120f30]"
              style={{
                transform: `translate3d(${-px * 44 * factor}px, ${(scrollPos * -65 + py * 6) * factor}px, 0)`,
              }}
            />

            {/* Foreground silhouette right */}
            <div
              aria-hidden="true"
              className="absolute -right-12 bottom-0 h-28 w-4/5 rounded-tl-[100%] bg-[#06060f]"
              style={{
                transform: `translate3d(${px * 52 * factor}px, ${(scrollPos * -85 + py * 8) * factor}px, 0)`,
              }}
            />

            {/* Center floating typography */}
            <div
              className="relative z-10 text-center"
              style={{
                transform: `translate3d(${-px * 18 * factor}px, ${(scrollPos * -110) * factor}px, 0)`,
              }}
            >
              <p className="font-mono text-[0.7rem] tracking-[0.26em] text-accent-lavender uppercase">
                Scroll progress {Math.round(scrollPos * 100)}%
              </p>
              <h3 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
                Layered Depth
              </h3>
              <p className="mt-2 text-xs text-white/75">
                Scroll down inside this frame ↓
              </p>
            </div>
          </div>

          {/* Invisible scroll track creating scrollable travel */}
          <div className="h-130 w-full" aria-hidden="true" />
        </div>
      }
      controls={
        <>
          <DemoSlider
            id="par-depth"
            label="Depth Multiplier"
            value={depth}
            min={0}
            max={160}
            unit="%"
            onChange={setDepth}
          />
          <DemoSwitch
            id="par-pointer"
            label="Mouse Parallax Layer"
            checked={pointerParallax}
            onChange={setPointerParallax}
          />
          <div className="rounded-lg border border-white/10 bg-white/4 p-3.5 text-xs leading-relaxed text-(--color-text-secondary)">
            <p className="font-mono text-[0.68rem] tracking-widest text-accent-electric uppercase">
              Tip
            </p>
            <p className="mt-1">
              Each plane multiplies scroll progress by a different offset so distant
              objects appear further away.
            </p>
          </div>
          <div className="mt-auto font-mono text-xs text-(--color-text-muted)">
            Scroll position: <span className="text-white">{Math.round(scrollPos * 100)}%</span>
          </div>
        </>
      }
    />
  );
}
