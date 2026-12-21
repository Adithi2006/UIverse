import { useState } from 'react';
import { Activity, Layers, Users } from 'lucide-react';
import { cn } from '../../utils/cn';
import { DemoSegmented, DemoShell, DemoSwitch } from '../DemoControls';

type RangeKey = '7d' | '30d' | '90d';

const DATASETS: Record<RangeKey, { views: string; avg: string; active: string; bars: number[] }> = {
  '7d': { views: '14.2k', avg: '3m 48s', active: '612', bars: [42, 65, 54, 82, 74, 91, 68] },
  '30d': { views: '58.9k', avg: '4m 12s', active: '1,420', bars: [55, 60, 74, 68, 86, 94, 79] },
  '90d': { views: '164k', avg: '4m 36s', active: '3,840', bars: [38, 52, 64, 72, 85, 92, 98] },
};

const LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export function DashboardUIDemo() {
  const [range, setRange] = useState<RangeKey>('30d');
  const [compact, setCompact] = useState(false);
  const [selectedBar, setSelectedBar] = useState<number | null>(5);

  const data = DATASETS[range];

  const handleReset = () => {
    setRange('30d');
    setCompact(false);
    setSelectedBar(5);
  };

  return (
    <DemoShell
      title="Analytics Workspace Preview"
      subtitle="Switch reporting timeframes, toggle card density, and hover or click bars to inspect values."
      onReset={handleReset}
      stage={
        <div className={cn('flex h-full flex-col', compact ? 'gap-3' : 'gap-5')}>
          {/* KPI strip */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              { icon: Activity, label: 'Demo Views', value: data.views, accent: 'text-accent-lavender' },
              { icon: Layers, label: 'Avg Session', value: data.avg, accent: 'text-accent-electric' },
              { icon: Users, label: 'Learners', value: data.active, accent: 'text-(--color-status-success)' },
            ].map((kpi) => (
              <div
                key={kpi.label}
                className={cn(
                  'rounded-xl border border-white/10 bg-white/4',
                  compact ? 'p-3' : 'p-4'
                )}
              >
                <div className="flex items-center justify-between text-xs text-(--color-text-muted)">
                  <span>{kpi.label}</span>
                  <kpi.icon className={cn('h-4 w-4', kpi.accent)} aria-hidden="true" />
                </div>
                <p className="mt-2 font-display text-2xl font-bold text-white tabular-nums">
                  {kpi.value}
                </p>
              </div>
            ))}
          </div>

          {/* Interactive bar chart */}
          <div
            className={cn(
              'flex flex-1 flex-col justify-between rounded-xl border border-white/10 bg-white/4',
              compact ? 'p-3.5' : 'p-5'
            )}
          >
            <div className="mb-4 flex items-center justify-between gap-2 text-xs">
              <span className="font-medium text-white">Engagement Trend ({range.toUpperCase()})</span>
              <span className="font-mono text-accent-electric tabular-nums">
                {selectedBar !== null
                  ? `${LABELS[selectedBar]}: ${data.bars[selectedBar]}%`
                  : 'Select a bar'}
              </span>
            </div>

            <div className="flex h-40 items-end gap-2 sm:gap-3">
              {data.bars.map((val, idx) => {
                const isSelected = selectedBar === idx;
                return (
                  <button
                    key={LABELS[idx]}
                    type="button"
                    aria-label={`${LABELS[idx]} engagement ${val}%`}
                    onClick={() => setSelectedBar(idx)}
                    onMouseEnter={() => setSelectedBar(idx)}
                    className="group flex h-full flex-1 cursor-pointer flex-col items-center justify-end gap-2"
                  >
                    <div
                      className={cn(
                        'w-full rounded-t-md bg-linear-to-t transition-all duration-300',
                        isSelected
                          ? 'from-accent-violet to-accent-electric shadow-[0_0_20px_rgba(139,92,246,0.55)]'
                          : 'from-accent-indigo/40 to-accent-violet/55 group-hover:from-accent-violet/70 group-hover:to-accent-electric/80'
                      )}
                      style={{ height: `${val}%` }}
                    />
                    <span
                      className={cn(
                        'font-mono text-[0.65rem]',
                        isSelected ? 'text-white' : 'text-(--color-text-muted)'
                      )}
                    >
                      {LABELS[idx]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <p className="font-mono text-[0.66rem] text-(--color-text-muted)">
            Illustrative sample metrics for layout demonstration only.
          </p>
        </div>
      }
      controls={
        <>
          <DemoSegmented
            label="Timeframe"
            value={range}
            onChange={setRange}
            options={[
              { value: '7d', label: '7D' },
              { value: '30d', label: '30D' },
              { value: '90d', label: '90D' },
            ]}
          />
          <DemoSwitch
            id="dash-compact"
            label="Compact Density"
            checked={compact}
            onChange={setCompact}
          />
        </>
      }
    />
  );
}
