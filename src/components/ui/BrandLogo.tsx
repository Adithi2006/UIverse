import { cn } from '../../utils/cn';

interface BrandLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  /** Hide the wordmark when rendering only the geometric prism emblem. */
  iconOnly?: boolean;
}

const sizeMap = {
  sm: { icon: 'h-6 w-6', text: 'text-sm tracking-[0.14em]' },
  md: { icon: 'h-7 w-7', text: 'text-base tracking-[0.14em]' },
  lg: { icon: 'h-9 w-9', text: 'text-xl tracking-[0.12em]' },
} as const;

/**
 * UIverse geometric crystal prism emblem + wordmark (inline SVG, zero external assets).
 */
export function BrandLogo({ className, size = 'md', iconOnly = false }: BrandLogoProps) {
  const styles = sizeMap[size];

  return (
    <span className={cn('inline-flex items-center gap-2.5 select-none', className)}>
      <svg
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className={cn(styles.icon, 'shrink-0 drop-shadow-[0_0_12px_rgba(139,92,246,0.5)]')}
      >
        <defs>
          <linearGradient id="uiverseMarkA" x1="4" y1="2" x2="28" y2="30" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#c4b5fd" />
            <stop offset="48%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
          <linearGradient id="uiverseMarkB" x1="16" y1="2" x2="28" y2="20" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#f8fafc" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.7" />
          </linearGradient>
        </defs>
        <polygon points="16,2 28,15 16,30 4,15" fill="url(#uiverseMarkA)" />
        <polygon points="16,2 28,15 16,17" fill="url(#uiverseMarkB)" opacity="0.82" />
        <polygon points="16,2 4,15 16,17" fill="rgba(255,255,255,0.28)" />
        <polyline
          points="4,15 16,17 28,15"
          stroke="rgba(255,255,255,0.65)"
          strokeWidth="0.9"
          strokeLinejoin="round"
        />
        <line x1="16" y1="2" x2="16" y2="30" stroke="rgba(255,255,255,0.42)" strokeWidth="0.8" />
      </svg>

      {!iconOnly && (
        <span className={cn('font-display font-semibold text-white uppercase', styles.text)}>
          UI<span className="text-brand-gradient">verse</span>
        </span>
      )}
    </span>
  );
}
