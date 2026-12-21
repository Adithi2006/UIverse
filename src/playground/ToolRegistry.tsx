import { lazy, Suspense, type ComponentType } from 'react';
import type { PlaygroundToolSlug } from './toolsMeta';

const ThreeDObjectPlayground = lazy(() => import('./tools/ThreeDObjectPlayground').then((m) => ({ default: m.ThreeDObjectPlayground })));
const GlassGeneratorTool = lazy(() => import('./tools/GlassGeneratorTool').then((m) => ({ default: m.GlassGeneratorTool })));
const GradientStudioTool = lazy(() => import('./tools/GradientStudioTool').then((m) => ({ default: m.GradientStudioTool })));
const ShadowStudioTool = lazy(() => import('./tools/ShadowStudioTool').then((m) => ({ default: m.ShadowStudioTool })));
const AnimationStudioTool = lazy(() => import('./tools/AnimationStudioTool').then((m) => ({ default: m.AnimationStudioTool })));
const ButtonDesignerTool = lazy(() => import('./tools/ButtonDesignerTool').then((m) => ({ default: m.ButtonDesignerTool })));
const TypographyStudioTool = lazy(() => import('./tools/TypographyStudioTool').then((m) => ({ default: m.TypographyStudioTool })));
const BackgroundStudioTool = lazy(() => import('./tools/BackgroundStudioTool').then((m) => ({ default: m.BackgroundStudioTool })));

const TOOL_MAP: Record<PlaygroundToolSlug, ComponentType> = {
  '3d-object': ThreeDObjectPlayground,
  'glass-generator': GlassGeneratorTool,
  'gradient-studio': GradientStudioTool,
  'shadow-studio': ShadowStudioTool,
  'animation-studio': AnimationStudioTool,
  'button-designer': ButtonDesignerTool,
  'typography-studio': TypographyStudioTool,
  'background-studio': BackgroundStudioTool,
};

export function PlaygroundToolView({ slug }: { slug: PlaygroundToolSlug }) {
  const ToolComponent = TOOL_MAP[slug];

  return (
    <Suspense
      fallback={
        <div className="surface-panel flex h-96 w-full items-center justify-center rounded-(--radius-xl) text-sm text-(--color-text-secondary)">
          Loading studio workspace…
        </div>
      }
    >
      <ToolComponent />
    </Suspense>
  );
}
