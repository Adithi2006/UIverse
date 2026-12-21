import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../../utils/cn';

export type CardVariant = 'standard' | 'glass' | 'gradient' | 'interactive' | 'feature';
export type CardPadding = 'none' | 'sm' | 'md' | 'lg';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  padding?: CardPadding;
}

const cardVariants: Record<CardVariant, string> = {
  standard:
    'border border-(--color-border-subtle) bg-(--color-bg-surface)/85 shadow-(--shadow-card)',
  glass: 'surface-panel',
  gradient:
    'card-gradient-surface border border-accent-lavender/22',
  interactive:
    'surface-panel transition-all duration-300 hover:-translate-y-1 hover:border-accent-lavender/45 hover:shadow-(--shadow-card-hover) motion-reduce:transition-none motion-reduce:hover:translate-y-0',
  feature:
    'card-gradient-surface relative overflow-hidden border border-accent-lavender/24 transition-all duration-300 hover:-translate-y-1 hover:border-accent-lavender/50 hover:shadow-(--shadow-card-hover) motion-reduce:transition-none motion-reduce:hover:translate-y-0',
};

const paddingStyles: Record<CardPadding, string> = {
  none: 'p-0',
  sm: 'p-5',
  md: 'p-6 sm:p-7',
  lg: 'p-8 sm:p-10',
};

/**
 * Reusable UIverse card component supporting standard, glassmorphism,
 * gradient, interactive hover, and feature presentations.
 */
export function Card({
  variant = 'standard',
  padding = 'md',
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        'rounded-(--radius-xl)',
        cardVariants[variant],
        paddingStyles[padding],
        className
      )}
      {...props}
    >
      {variant === 'feature' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 top-0 h-px bg-linear-to-r from-transparent via-accent-lavender/55 to-transparent"
        />
      )}
      {children}
    </div>
  );
}

export function CardHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('mb-4 flex flex-col gap-2', className)} {...props} />;
}

export function CardIcon({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'mb-1 inline-flex h-11 w-11 items-center justify-center rounded-md border border-accent-lavender/25 bg-accent-purple/14 text-accent-lavender shadow-(--shadow-glow-purple)',
        className
      )}
    >
      {children}
    </div>
  );
}

export function CardTitle({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn('type-h4 font-display tracking-tight text-white', className)}
      {...props}
    />
  );
}

export function CardDescription({
  className,
  ...props
}: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn('text-sm leading-relaxed text-(--color-text-secondary)', className)}
      {...props}
    />
  );
}

export function CardContent({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('text-sm text-(--color-text-secondary)', className)} {...props} />;
}

export function CardFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'mt-6 flex flex-wrap items-center gap-3 border-t border-white/8 pt-4',
        className
      )}
      {...props}
    />
  );
}
