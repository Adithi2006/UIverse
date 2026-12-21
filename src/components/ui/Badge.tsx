import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../../utils/cn';

export type BadgeVariant = 'default' | 'violet' | 'blue' | 'lavender' | 'success';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  icon?: ReactNode;
}

const badgeVariants: Record<BadgeVariant, string> = {
  default: 'border-white/14 bg-white/6 text-(--color-text-secondary)',
  violet: 'border-accent-violet/35 bg-accent-violet/12 text-accent-lavender',
  blue: 'border-accent-electric/35 bg-accent-electric/10 text-accent-electric',
  lavender: 'border-accent-lavender/35 bg-accent-lavender/10 text-accent-lavender',
  success: 'border-(--color-status-success)/30 bg-(--color-status-success)/10 text-(--color-status-success)',
};

/**
 * Reusable pill badge for status labels, route tags, and category markers.
 */
export function Badge({
  variant = 'default',
  icon,
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-(--radius-pill) border px-3.5 py-1 text-xs font-medium tracking-wide whitespace-nowrap',
        badgeVariants[variant],
        className
      )}
      {...props}
    >
      {icon && <span className="inline-flex shrink-0" aria-hidden="true">{icon}</span>}
      <span>{children}</span>
    </span>
  );
}
