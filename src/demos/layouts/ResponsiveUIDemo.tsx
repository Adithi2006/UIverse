import { useState } from 'react';
import { Monitor, Smartphone, Tablet } from 'lucide-react';
import { cn } from '../../utils/cn';
import { DemoShell } from '../DemoControls';

type ViewportMode = 'desktop' | 'tablet' | 'mobile';

const VIEWPORTS: Record<ViewportMode, { label: string; width: string; cols: string; icon: typeof Monitor }> = {
  desktop: { label: 'Desktop', width: '100%', cols: 'grid-cols-3', icon: Monitor },
  tablet: { label: 'Tablet', width: '520px', cols: 'grid-cols-2', icon: Tablet },
  mobile: { label: 'Mobile', width: '300px', cols: 'grid-cols-1', icon: Smartphone },
};

export function ResponsiveUIDemo() {
  const [viewport, setViewport] = useState<ViewportMode>('desktop');
  const active = VIEWPORTS[viewport];

  return (
    <DemoShell
      title="Adaptive Viewport Simulator"
      subtitle="Switch between Desktop, Tablet, and Mobile frames to watch the grid and header adapt fluidly."
      onReset={() => setViewport('desktop')}
      stageClassName="flex items-start justify-center overflow-x-auto"
      stage={
        <div
          className="mx-auto w-full max-w-full rounded-xl border border-accent-lavender/30 bg-[#090c1d] p-4 shadow-2xl transition-all duration-300"
          style={{ width: active.width }}
        >
          {/* Mini simulated header */}
          <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
            <span className="font-display text-xs font-semibold tracking-widest text-white uppercase">
              UIverse
            </span>
            <div className="flex gap-1.5">
              {viewport === 'mobile' ? (
                <span className="rounded border border-white/20 px-2 py-0.5 font-mono text-[0.65rem] text-white">
                  Menu
                </span>
              ) : (
                <>
                  <span className="h-2 w-8 rounded-full bg-accent-lavender/50" />
                  <span className="h-2 w-8 rounded-full bg-white/20" />
                  <span className="h-2 w-8 rounded-full bg-white/20" />
                </>
              )}
            </div>
          </div>

          {/* Adaptive cards */}
          <div className={cn('grid gap-3 transition-all duration-300', active.cols)}>
            {[
              { name: 'Typography', note: 'Fluid clamp()' },
              { name: 'Grid Columns', note: viewport === 'desktop' ? '3 cols' : viewport === 'tablet' ? '2 cols' : '1 col' },
              { name: 'Navigation', note: viewport === 'mobile' ? 'Drawer' : 'Inline' },
            ].map((item) => (
              <div
                key={item.name}
                className="rounded-lg border border-white/10 bg-linear-to-br from-accent-purple/18 to-white/4 p-4"
              >
                <p className="font-display text-sm font-semibold text-white">{item.name}</p>
                <p className="mt-1 font-mono text-[0.68rem] text-accent-electric">{item.note}</p>
              </div>
            ))}
          </div>

          <p className="mt-4 text-center font-mono text-[0.68rem] text-(--color-text-muted)">
            Frame: {active.label} ({active.width})
          </p>
        </div>
      }
      controls={
        <>
          <div className="flex flex-col gap-2">
            <span className="text-xs font-medium text-(--color-text-secondary)">
              Target Viewport
            </span>
            <div className="flex flex-col gap-2">
              {(['desktop', 'tablet', 'mobile'] as const).map((key) => {
                const V = VIEWPORTS[key];
                const isSelected = viewport === key;
                return (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setViewport(key)}
                    className={cn(
                      'flex cursor-pointer items-center justify-between rounded-lg border px-4 py-3 text-sm font-medium transition-all',
                      isSelected
                        ? 'border-accent-lavender/50 bg-accent-purple/22 text-white shadow-(--shadow-glow-purple)'
                        : 'border-white/10 bg-white/4 text-(--color-text-secondary) hover:border-white/25 hover:text-white'
                    )}
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <V.icon className="h-4 w-4" aria-hidden="true" />
                      {V.label}
                    </span>
                    <span className="font-mono text-xs opacity-75">{V.width}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </>
      }
    />
  );
}
