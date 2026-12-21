import { useState, type ReactNode } from 'react';
import { Code2, Eye } from 'lucide-react';
import { CodeViewer, type CodeLanguage } from '../learn/CodeViewer';
import { Button, Card } from '../ui';

interface ComponentShowcaseCardProps {
  title: string;
  description: string;
  preview: ReactNode;
  code: string;
  language?: CodeLanguage;
  filename?: string;
}

/**
 * Reusable showcase card displaying a live interactive preview alongside a
 * toggleable syntax-highlighted code snippet with copy feedback.
 */
export function ComponentShowcaseCard({
  title,
  description,
  preview,
  code,
  language = 'react',
  filename,
}: ComponentShowcaseCardProps) {
  const [showCode, setShowCode] = useState(false);

  return (
    <Card variant="glass" padding="none" className="overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-white/4 px-5 py-4 sm:px-6">
        <div>
          <h3 className="font-display text-base font-semibold text-white sm:text-lg">
            {title}
          </h3>
          <p className="mt-0.5 text-xs text-(--color-text-secondary) sm:text-sm">
            {description}
          </p>
        </div>

        <Button
          size="sm"
          variant={showCode ? 'primary' : 'secondary'}
          onClick={() => setShowCode((s) => !s)}
          aria-expanded={showCode}
          leftIcon={showCode ? <Eye className="h-3.5 w-3.5" /> : <Code2 className="h-3.5 w-3.5" />}
          className="h-8 px-3 text-xs"
        >
          {showCode ? 'Hide Code' : 'View Code'}
        </Button>
      </div>

      {/* Live Preview Stage */}
      <div className="flex min-h-40 flex-wrap items-center justify-center gap-4 bg-[#04050c]/80 p-6 sm:p-8">
        {preview}
      </div>

      {/* Toggleable Code Viewer */}
      {showCode && (
        <div className="border-t border-white/10 p-4 sm:p-5">
          <CodeViewer code={code} language={language} filename={filename} />
        </div>
      )}
    </Card>
  );
}
