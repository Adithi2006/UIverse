import { useEffect, useState } from 'react';
import { Clock, RotateCcw, Settings2, Sparkles, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { usePreferences, type MotionPreference } from '../../context/PreferencesContext';
import { DemoSwitch } from '../../demos/DemoControls';
import { getPlaygroundToolBySlug } from '../../playground/toolsMeta';
import { cn } from '../../utils/cn';
import { Button } from '../ui';

interface PreferencesModalProps {
  open: boolean;
  onClose: () => void;
}

const MOTION_OPTIONS: Array<{ value: MotionPreference; label: string; desc: string }> = [
  { value: 'system', label: 'System', desc: 'Follow OS setting' },
  { value: 'full', label: 'Full', desc: 'Always animate' },
  { value: 'reduced', label: 'Reduced', desc: 'Calm static UI' },
];

export function PreferencesModal({ open, onClose }: PreferencesModalProps) {
  const {
    motion: motionPref,
    ambientGlow,
    recentTools,
    savedPresets,
    setMotion,
    setAmbientGlow,
    resetPreferences,
  } = usePreferences();
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    if (!open) {
      setConfirmReset(false);
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="prefs-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/65 backdrop-blur-sm"
          />

          {/* Modal panel */}
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="surface-panel relative z-10 w-full max-w-md overflow-hidden rounded-2xl border border-accent-lavender/25"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <span className="inline-flex items-center gap-2 font-display text-base font-semibold text-white">
                <Settings2 className="h-4 w-4 text-accent-lavender" aria-hidden="true" />
                <span id="prefs-title">Preferences</span>
              </span>
              <Button
                size="sm"
                variant="icon"
                aria-label="Close preferences"
                onClick={onClose}
                className="h-8 w-8"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>

            <div className="space-y-6 p-6">
              {/* Motion preference */}
              <div>
                <p className="mb-2.5 flex items-center gap-1.5 text-xs font-medium text-(--color-text-secondary)">
                  <Sparkles className="h-3.5 w-3.5 text-accent-electric" aria-hidden="true" />
                  Motion Preference
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {MOTION_OPTIONS.map((opt) => {
                    const active = motionPref === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setMotion(opt.value)}
                        className={cn(
                          'cursor-pointer rounded-xl border p-2.5 text-left transition-all',
                          active
                            ? 'border-accent-lavender/55 bg-accent-purple/22 text-white shadow-(--shadow-glow-purple)'
                            : 'border-white/10 bg-white/4 text-(--color-text-secondary) hover:border-white/25 hover:text-white'
                        )}
                      >
                        <p className="text-xs font-semibold">{opt.label}</p>
                        <p className="mt-0.5 text-[0.65rem] opacity-75">{opt.desc}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Ambient glow */}
              <div className="rounded-xl border border-white/10 bg-white/4 p-4">
                <DemoSwitch
                  id="pref-ambient-glow"
                  label="Ambient Crystal Lighting Glow"
                  checked={ambientGlow}
                  onChange={setAmbientGlow}
                />
              </div>

              {/* Recent tools */}
              <div>
                <p className="mb-2 flex items-center gap-1.5 text-xs font-medium text-(--color-text-secondary)">
                  <Clock className="h-3.5 w-3.5 text-accent-lavender" aria-hidden="true" />
                  Recently Used Playground Tools
                </p>
                {recentTools.length === 0 ? (
                  <p className="text-xs text-(--color-text-muted)">
                    Open any studio in the Playground to track your recent tools here.
                  </p>
                ) : (
                  <div className="flex flex-wrap gap-1.5">
                    {recentTools.map((entry) => {
                      const meta = getPlaygroundToolBySlug(entry.slug);
                      if (!meta) return null;
                      return (
                        <Link
                          key={entry.slug}
                          to={`/playground/${entry.slug}`}
                          onClick={onClose}
                          className="rounded-full border border-white/12 bg-white/5 px-3 py-1 text-xs text-white transition-colors hover:border-accent-lavender/50 hover:bg-accent-purple/20"
                        >
                          {meta.shortName}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Saved presets summary & reset */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                <span className="font-mono text-xs text-(--color-text-muted)">
                  {savedPresets.length} saved preset{savedPresets.length === 1 ? '' : 's'}
                </span>

                {confirmReset ? (
                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => setConfirmReset(false)}
                      className="h-8 px-2.5 text-xs"
                    >
                      Cancel
                    </Button>
                    <Button
                      size="sm"
                      variant="primary"
                      onClick={() => {
                        resetPreferences();
                        setConfirmReset(false);
                      }}
                      className="h-8 px-3 text-xs"
                    >
                      Confirm Reset
                    </Button>
                  </div>
                ) : (
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => setConfirmReset(true)}
                    leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
                    className="h-8 px-2.5 text-xs"
                  >
                    Reset Preferences
                  </Button>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
