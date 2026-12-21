import { useEffect, useState } from 'react';
import { Check, Copy, Heart, Loader2, Sparkles } from 'lucide-react';
import { Button } from '../../components/ui';
import { cn } from '../../utils/cn';
import { DemoShell, DemoSwitch } from '../DemoControls';

export function MicroInteractionsDemo() {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(128);
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [glowPulse, setGlowPulse] = useState(true);

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(false), 1800);
    return () => window.clearTimeout(t);
  }, [copied]);

  useEffect(() => {
    if (!loading) return;
    const t = window.setTimeout(() => setLoading(false), 1600);
    return () => window.clearTimeout(t);
  }, [loading]);

  const handleReset = () => {
    setLiked(false);
    setLikeCount(128);
    setCopied(false);
    setLoading(false);
    setNotifications(true);
    setGlowPulse(true);
  };

  return (
    <DemoShell
      title="Tactile Feedback Playground"
      subtitle="Interact with every control below to feel hover elevation, springs, loading states, and confirmations."
      onReset={handleReset}
      stage={
        <div className="grid h-full grid-cols-1 gap-4 sm:grid-cols-2">
          {/* Like pulse card */}
          <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-white/10 bg-white/4 p-6">
            <span className="font-mono text-[0.68rem] tracking-widest text-(--color-text-muted) uppercase">
              Interactive Icon
            </span>
            <button
              type="button"
              aria-pressed={liked}
              aria-label={liked ? 'Remove like' : 'Like component'}
              onClick={() => {
                setLiked((prev) => {
                  const next = !prev;
                  setLikeCount((c) => (next ? c + 1 : c - 1));
                  return next;
                });
              }}
              className={cn(
                'inline-flex h-16 w-16 cursor-pointer items-center justify-center rounded-full border transition-all duration-200 active:scale-90',
                liked
                  ? 'border-pink-400/50 bg-pink-500/20 text-pink-400 shadow-[0_0_28px_rgba(244,114,182,0.5)] scale-105'
                  : 'border-white/15 bg-white/6 text-(--color-text-secondary) hover:border-pink-400/35 hover:text-white'
              )}
            >
              <Heart
                className={cn('h-7 w-7 transition-transform duration-200', liked && 'scale-110 fill-current')}
                aria-hidden="true"
              />
            </button>
            <span className="font-mono text-xs text-white tabular-nums">
              {likeCount} likes
            </span>
          </div>

          {/* Copy state confirmation */}
          <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-white/10 bg-white/4 p-6">
            <span className="font-mono text-[0.68rem] tracking-widest text-(--color-text-muted) uppercase">
              Click Confirmation
            </span>
            <Button
              variant={copied ? 'secondary' : 'primary'}
              size="md"
              onClick={() => setCopied(true)}
              leftIcon={
                copied ? (
                  <Check className="h-4 w-4 text-(--color-status-success)" />
                ) : (
                  <Copy className="h-4 w-4" />
                )
              }
            >
              {copied ? 'Copied!' : 'Copy Snippet'}
            </Button>
            <span className="text-xs text-(--color-text-muted)">
              {copied ? 'Auto-resets in 1.8s' : 'Click to trigger confirmation'}
            </span>
          </div>

          {/* Loading state feedback */}
          <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-white/10 bg-white/4 p-6">
            <span className="font-mono text-[0.68rem] tracking-widest text-(--color-text-muted) uppercase">
              Async Loading State
            </span>
            <Button
              variant="secondary"
              size="md"
              disabled={loading}
              onClick={() => setLoading(true)}
              leftIcon={
                loading ? (
                  <Loader2 className="h-4 w-4 animate-spin text-accent-electric" />
                ) : (
                  <Sparkles className="h-4 w-4 text-accent-lavender" />
                )
              }
            >
              {loading ? 'Processing...' : 'Run Action'}
            </Button>
            <span className="text-xs text-(--color-text-muted)">
              Prevents double-clicks while busy
            </span>
          </div>

          {/* Toggle switch card */}
          <div className="flex flex-col items-center justify-center gap-4 rounded-xl border border-white/10 bg-white/4 p-6">
            <span className="font-mono text-[0.68rem] tracking-widest text-(--color-text-muted) uppercase">
              Spring Toggle Switch
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={notifications}
              aria-label="Toggle live notifications"
              onClick={() => setNotifications((n) => !n)}
              className={cn(
                'relative inline-flex h-10 w-20 cursor-pointer items-center rounded-full border p-1 transition-all duration-200',
                notifications
                  ? cn(
                      'border-accent-lavender/60 bg-accent-purple/55',
                      glowPulse && 'shadow-[0_0_24px_rgba(139,92,246,0.6)]'
                    )
                  : 'border-white/18 bg-white/10'
              )}
            >
              <span
                className={cn(
                  'h-7 w-7 rounded-full bg-white shadow-md transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]',
                  notifications ? 'translate-x-10' : 'translate-x-0'
                )}
              />
            </button>
            <span className="font-mono text-xs text-white">
              Status: {notifications ? 'Enabled' : 'Muted'}
            </span>
          </div>
        </div>
      }
      controls={
        <>
          <DemoSwitch
            id="mi-glow"
            label="Active Toggle Glow"
            checked={glowPulse}
            onChange={setGlowPulse}
          />
          <DemoSwitch
            id="mi-notif"
            label="Notifications Switch"
            checked={notifications}
            onChange={setNotifications}
          />
          <div className="rounded-lg border border-white/10 bg-white/4 p-3.5 text-xs leading-relaxed text-(--color-text-secondary)">
            <p className="font-mono text-[0.68rem] tracking-widest text-accent-electric uppercase">
              Why 120–300ms?
            </p>
            <p className="mt-1">
              Short feedback loops feel instant and responsive while giving the eye clear
              confirmation of every state change.
            </p>
          </div>
        </>
      }
    />
  );
}
