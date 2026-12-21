import type { HTMLAttributes } from 'react';
import { cn } from '../../utils/cn';

type HeadingLevel = 'h1' | 'h2' | 'h3' | 'h4';
type HeadingScale = 'display' | 'h1' | 'h2' | 'h3' | 'h4';

interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  as?: HeadingLevel;
  size?: HeadingScale;
  gradient?: boolean;
}

const headingScaleMap: Record<HeadingScale, string> = {
  display: 'type-display',
  h1: 'type-h1',
  h2: 'type-h2',
  h3: 'type-h3',
  h4: 'type-h4',
};

export function Heading({
  as: Tag = 'h2',
  size = Tag,
  gradient = false,
  className,
  children,
  ...props
}: HeadingProps) {
  return (
    <Tag
      className={cn(
        headingScaleMap[size],
        gradient ? 'text-brand-gradient' : 'text-white',
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}

type TextVariant = 'lead' | 'body' | 'muted' | 'caption' | 'eyebrow' | 'mono';

interface TextProps extends HTMLAttributes<HTMLParagraphElement> {
  variant?: TextVariant;
}

const textVariantMap: Record<TextVariant, string> = {
  lead: 'type-lead text-(--color-text-primary)',
  body: 'type-body text-(--color-text-secondary)',
  muted: 'text-sm leading-relaxed text-(--color-text-muted)',
  caption: 'type-caption text-(--color-text-muted)',
  eyebrow: 'type-eyebrow text-accent-lavender',
  mono: 'font-mono text-xs leading-relaxed text-(--color-text-muted)',
};

export function Text({ variant = 'body', className, ...props }: TextProps) {
  return <p className={cn(textVariantMap[variant], className)} {...props} />;
}
