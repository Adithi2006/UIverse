import { Sparkles } from 'lucide-react';
import { Card } from '../ui';
import { CodeViewer, type CodeLanguage } from './CodeViewer';

export interface CodeExampleItem {
  heading: string;
  purpose: string;
  language: CodeLanguage;
  filename?: string;
  code: string;
  keyPoints: Array<{ term: string; detail: string }>;
  expectedOutput: string;
}

/**
 * Structured learning block pairing a clear heading, purpose explanation,
 * syntax-highlighted code viewer, property/function breakdown, and expected output.
 */
export function CodeExampleBlock({ example }: { example: CodeExampleItem }) {
  return (
    <Card variant="glass" padding="md" className="space-y-5">
      <div>
        <h3 className="font-display text-lg font-semibold text-white sm:text-xl">
          {example.heading}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-(--color-text-secondary)">
          {example.purpose}
        </p>
      </div>

      <CodeViewer
        code={example.code}
        language={example.language}
        filename={example.filename}
      />

      <div className="grid grid-cols-1 gap-4 pt-1 md:grid-cols-12">
        <div className="rounded-lg border border-white/10 bg-white/4 p-4 md:col-span-7">
          <p className="font-mono text-[0.68rem] tracking-widest text-accent-electric uppercase">
            Key Properties &amp; Concepts
          </p>
          <ul className="mt-2.5 space-y-2">
            {example.keyPoints.map((kp) => (
              <li key={kp.term} className="text-xs leading-relaxed text-(--color-text-secondary) sm:text-sm">
                <code className="mr-1.5 rounded bg-white/8 px-1.5 py-0.5 font-mono text-[0.72rem] text-accent-lavender">
                  {kp.term}
                </code>
                {kp.detail}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-lg border border-accent-lavender/20 bg-accent-purple/10 p-4 md:col-span-5">
          <p className="inline-flex items-center gap-1.5 font-mono text-[0.68rem] tracking-widest text-accent-lavender uppercase">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Expected Output
          </p>
          <p className="mt-2.5 text-xs leading-relaxed text-white/90 sm:text-sm">
            {example.expectedOutput}
          </p>
        </div>
      </div>
    </Card>
  );
}
