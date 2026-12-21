import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { Maximize2, Minimize2 } from 'lucide-react';
import { cn } from '../../utils/cn';
import { Button } from '../ui';

interface FullscreenFrameProps {
  title: string;
  children: ReactNode;
  className?: string;
  /** Optional slot placed beside the fullscreen button in normal mode. */
  toolbarStart?: ReactNode;
}

/**
 * Wraps any interactive demo or playground preview in an immersive fullscreen
 * experience using the browser Fullscreen API when supported, with a smooth
 * CSS viewport-fixed fallback (Escape always exits).
 */
export function FullscreenFrame({
  title,
  children,
  className,
}: FullscreenFrameProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [usingNative, setUsingNative] = useState(false);

  const exitFullscreen = useCallback(async () => {
    if (document.fullscreenElement) {
      try {
        await document.exitFullscreen();
      } catch {
        // Fallback cleanup below
      }
    }
    setUsingNative(false);
    setIsFullscreen(false);
  }, []);

  const enterFullscreen = useCallback(async () => {
    const el = containerRef.current;
    if (el && typeof el.requestFullscreen === 'function') {
      try {
        await el.requestFullscreen();
        setUsingNative(true);
        setIsFullscreen(true);
        return;
      } catch {
        // Fall through to CSS fullscreen overlay
      }
    }
    setUsingNative(false);
    setIsFullscreen(true);
  }, []);

  useEffect(() => {
    const handleNativeChange = () => {
      const active = document.fullscreenElement === containerRef.current;
      if (!active && usingNative) {
        setUsingNative(false);
        setIsFullscreen(false);
      }
    };
    document.addEventListener('fullscreenchange', handleNativeChange);
    return () => document.removeEventListener('fullscreenchange', handleNativeChange);
  }, [usingNative]);

  useEffect(() => {
    if (!isFullscreen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        void exitFullscreen();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isFullscreen, exitFullscreen]);

  return (
    <div
      ref={containerRef}
      className={cn(
        'relative flex flex-col',
        isFullscreen && !usingNative
          ? 'fixed inset-0 z-50 bg-[#030308] p-4 sm:p-6'
          : 'h-full w-full',
        isFullscreen && usingNative && 'h-screen w-screen bg-[#030308] p-4 sm:p-6',
        className
      )}
    >
      {/* Floating fullscreen toggle / exit control */}
      <div
        className={cn(
          'z-20 flex items-center gap-2',
          isFullscreen
            ? 'fixed right-5 top-5 sm:right-7 sm:top-7'
            : 'absolute right-3 top-3'
        )}
      >
        {isFullscreen && (
          <span className="hidden rounded-full border border-white/15 bg-[#05050a]/80 px-3 py-1.5 font-mono text-[0.68rem] text-(--color-text-secondary) backdrop-blur-md sm:inline-flex">
            {title} · Press Esc to exit
          </span>
        )}
        <Button
          size="sm"
          variant={isFullscreen ? 'primary' : 'icon'}
          onClick={() => void (isFullscreen ? exitFullscreen() : enterFullscreen())}
          aria-label={isFullscreen ? `Exit fullscreen for ${title}` : `Enter fullscreen for ${title}`}
          leftIcon={isFullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : undefined}
          className={cn(
            isFullscreen ? 'h-9 px-4' : 'h-8 w-8 bg-[#05050a]/65 backdrop-blur-md'
          )}
        >
          {isFullscreen ? 'Exit' : <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />}
        </Button>
      </div>

      <div className={cn('relative flex flex-1 flex-col', isFullscreen && 'h-full w-full overflow-auto rounded-2xl border border-white/12 bg-[#04050c]')}>
        {children}
      </div>
    </div>
  );
}
