import { ArrowLeft, ChevronRight } from 'lucide-react';
import { Link, NavLink, useParams } from 'react-router-dom';
import { Badge, buttonStyles, Card, Heading, Text } from '../components/ui';
import { PlaygroundToolView } from '../playground/ToolRegistry';
import { getPlaygroundToolBySlug, PLAYGROUND_TOOL_LIST } from '../playground/toolsMeta';
import { cn } from '../utils/cn';

/**
 * Dynamic studio route (`/playground/:toolId`) featuring a top studio tab bar
 * inspired by the reference editor so users can switch seamlessly across all 8 tools.
 */
export function PlaygroundToolPage() {
  const { toolId } = useParams<{ toolId: string }>();
  const tool = getPlaygroundToolBySlug(toolId);

  if (!tool) {
    return (
      <div className="mx-auto flex w-full max-w-xl flex-1 items-center justify-center px-(--space-container-x) py-20">
        <Card variant="glass" padding="lg" className="w-full text-center">
          <div className="flex justify-center">
            <Badge variant="violet" className="font-mono">
              Tool Not Found
            </Badge>
          </div>
          <Heading as="h1" size="h2" className="mt-5">
            Unknown Playground Tool
          </Heading>
          <Text variant="body" className="mt-3 text-sm">
            No creative tool matches <span className="font-mono text-white">“{toolId}”</span>.
          </Text>
          <div className="mt-8 flex justify-center">
            <Link to="/playground" className={buttonStyles({ variant: 'primary', size: 'md' })}>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Playground</span>
            </Link>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="w-full py-8 sm:py-12">
      <div className="mx-auto w-full max-w-(--container-wide) px-(--space-container-x)">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-2 font-mono text-xs text-(--color-text-muted)">
            <li>
              <Link to="/" className="transition-colors hover:text-white">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5" />
            </li>
            <li>
              <Link to="/playground" className="transition-colors hover:text-white">
                Playground
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5" />
            </li>
            <li aria-current="page" className="text-accent-lavender">
              {tool.name}
            </li>
          </ol>
        </nav>

        {/* Top Studio Switcher Tabs (reference Image 2 style) */}
        <nav
          aria-label="Switch playground studio"
          className="surface-panel mb-8 flex gap-1.5 overflow-x-auto rounded-(--radius-pill) p-1.5"
        >
          {PLAYGROUND_TOOL_LIST.map((item) => (
            <NavLink
              key={item.slug}
              to={`/playground/${item.slug}`}
              className={({ isActive }) =>
                cn(
                  'shrink-0 rounded-(--radius-pill) px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-all duration-150',
                  isActive
                    ? 'bg-accent-purple/28 text-white shadow-(--shadow-glow-purple) ring-1 ring-accent-lavender/45'
                    : 'text-(--color-text-secondary) hover:bg-white/6 hover:text-white'
                )
              }
            >
              {item.shortName}
            </NavLink>
          ))}
        </nav>

        {/* Tool Header */}
        <header className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2.5">
              <Badge variant="lavender">{tool.tag}</Badge>
              <span className="font-mono text-xs text-(--color-text-muted)">
                Studio {tool.number} / 08
              </span>
            </div>
            <Heading as="h1" size="h1" gradient className="mt-3">
              {tool.name}
            </Heading>
            <Text variant="body" className="mt-2 max-w-2xl">
              {tool.description}
            </Text>
          </div>

          <Link
            to="/playground"
            className={buttonStyles({ variant: 'ghost', size: 'sm' })}
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>All Tools</span>
          </Link>
        </header>

        {/* Shared 3-Column Live Studio */}
        <PlaygroundToolView slug={tool.slug} />
      </div>
    </div>
  );
}
