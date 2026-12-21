import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cn } from '../../utils/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'icon';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonStyleOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
}

const baseStyles = [
  'inline-flex shrink-0 items-center justify-center gap-2 font-medium tracking-wide',
  'rounded-(--radius-pill) cursor-pointer select-none whitespace-nowrap',
  'transition-all duration-200 motion-reduce:transition-none motion-reduce:transform-none',
  'active:scale-[0.98] motion-reduce:active:scale-100',
  'focus-visible:outline-none',
  'disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-45 disabled:shadow-none',
].join(' ');

const variantStyles: Record<ButtonVariant, string> = {
  primary: 'btn-primary-gradient border border-white/15 text-white',
  secondary:
    'border border-(--color-border-strong) bg-white/4 text-white backdrop-blur-md hover:border-accent-lavender/65 hover:bg-accent-purple/14 hover:shadow-(--shadow-glow-purple)',
  ghost:
    'border border-transparent bg-transparent text-(--color-text-secondary) hover:bg-white/8 hover:text-white',
  icon:
    'border border-white/14 bg-white/5 text-(--color-text-secondary) backdrop-blur-md hover:border-accent-lavender/45 hover:bg-white/10 hover:text-white',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'h-9 px-4 text-xs sm:text-sm',
  md: 'h-11 px-5 text-sm',
  lg: 'h-12 px-7 text-sm sm:text-base',
};

const iconSizeStyles: Record<ButtonSize, string> = {
  sm: 'h-9 w-9 p-0',
  md: 'h-11 w-11 p-0',
  lg: 'h-12 w-12 p-0',
};

/**
 * Shared style helper so React Router <Link> elements match Button variants cleanly
 * without nesting interactive elements.
 */
export function buttonStyles({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className,
}: ButtonStyleOptions = {}): string {
  return cn(
    baseStyles,
    variantStyles[variant],
    variant === 'icon' ? iconSizeStyles[size] : sizeStyles[size],
    fullWidth && variant !== 'icon' && 'w-full',
    className
  );
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

/**
 * Reusable UIverse button component supporting primary gradient, secondary outlined,
 * ghost, icon, and accessible disabled states.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'primary',
    size = 'md',
    fullWidth = false,
    leftIcon,
    rightIcon,
    type = 'button',
    className,
    children,
    ...props
  },
  ref
) {
  return (
    <button
      ref={ref}
      type={type}
      className={buttonStyles({ variant, size, fullWidth, className })}
      {...props}
    >
      {leftIcon && (
        <span className="inline-flex shrink-0" aria-hidden="true">
          {leftIcon}
        </span>
      )}
      {children}
      {rightIcon && (
        <span className="inline-flex shrink-0" aria-hidden="true">
          {rightIcon}
        </span>
      )}
    </button>
  );
});
