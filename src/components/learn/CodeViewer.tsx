import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { Check, Copy } from 'lucide-react';
import { Button } from '../ui';
import { cn } from '../../utils/cn';

export type CodeLanguage = 'html' | 'css' | 'javascript' | 'react' | 'typescript';

const LANGUAGE_LABELS: Record<CodeLanguage, string> = {
  html: 'HTML',
  css: 'CSS',
  javascript: 'JavaScript',
  react: 'React / JSX',
  typescript: 'TypeScript',
};

const JS_KEYWORDS =
  'import|export|from|default|const|let|var|function|return|if|else|for|of|in|new|true|false|null|undefined|async|await|type|interface|extends|as|readonly';

function highlightLine(line: string, language: CodeLanguage): ReactNode[] {
  const isCss = language === 'css';
  const isHtml = language === 'html';

  let pattern: RegExp;
  if (isCss) {
    pattern =
      /(\/\*.*?\*\/|@[a-z-]+|[.#][a-zA-Z0-9_-]+|"(?:\\.|[^"])*"|'(?:\\.|[^'])*'|--[a-zA-Z0-9-]+|#[0-9a-fA-F]{3,8}\b|\b\d+(?:\.\d+)?(?:px|rem|em|deg|%|s|ms|vh|vw|fr)?\b|[a-z-]+(?=\s*:))/g;
  } else if (isHtml) {
    pattern =
      /(<!--.*?-->|<\/?[a-zA-Z][a-zA-Z0-9-]*|\/?>|\b[a-zA-Z-:]+(?==)|"(?:\\.|[^"])*"|'(?:\\.|[^'])*')/g;
  } else {
    pattern = new RegExp(
      `(\\/\\/.*$|\\/\\*.*?\\*\\/|"(?:\\\\.|[^"])*"|'(?:\\\\.|[^'])*'|\`(?:\\\\.|[^\`])*\`|\\b(?:${JS_KEYWORDS})\\b|\\b\\d+(?:\\.\\d+)?\\b|<\\/?[A-Za-z][A-Za-z0-9.]*)`,
      'g'
    );
  }

  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = pattern.exec(line)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(line.slice(lastIndex, match.index));
    }

    const tok = match[0];
    let cls = 'text-[#e2e8f0]';

    if (tok.startsWith('//') || tok.startsWith('/*') || tok.startsWith('<!--')) {
      cls = 'text-[#64748b] italic';
    } else if (tok.startsWith('"') || tok.startsWith("'") || tok.startsWith('`')) {
      cls = 'text-[#86efac]';
    } else if (isCss) {
      if (tok.startsWith('@')) cls = 'text-accent-lavender';
      else if (tok.startsWith('.') || tok.startsWith('#')) {
        cls = tok.length <= 9 && /^#[0-9a-fA-F]{3,8}$/.test(tok) ? 'text-[#f6b392]' : 'text-accent-lavender';
      } else if (tok.startsWith('--')) cls = 'text-accent-electric';
      else if (/^\d/.test(tok)) cls = 'text-[#f6b392]';
      else cls = 'text-[#93c5fd]';
    } else if (isHtml) {
      if (tok.startsWith('<') || tok === '>' || tok === '/>') cls = 'text-accent-lavender';
      else cls = 'text-accent-electric';
    } else {
      if (/^\d/.test(tok)) cls = 'text-[#f6b392]';
      else if (tok.startsWith('<')) cls = 'text-accent-electric';
      else cls = 'text-accent-lavender';
    }

    nodes.push(
      <span key={keyIdx++} className={cls}>
        {tok}
      </span>
    );
    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < line.length) {
    nodes.push(line.slice(lastIndex));
  }

  return nodes.length ? nodes : [' '];
}

interface CodeViewerProps {
  code: string;
  language: CodeLanguage;
  filename?: string;
  className?: string;
}

/**
 * Reusable zero-dependency syntax-highlighted code viewer supporting HTML, CSS,
 * JavaScript, React, and TypeScript with line numbers and clipboard copy feedback.
 */
export function CodeViewer({ code, language, filename, className }: CodeViewerProps) {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  useEffect(() => {
    if (!copied && !copyError) return;
    const t = window.setTimeout(() => {
      setCopied(false);
      setCopyError(false);
    }, 1800);
    return () => window.clearTimeout(t);
  }, [copied, copyError]);

  const lines = useMemo(() => code.trimEnd().split('\n'), [code]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code.trimEnd());
      setCopied(true);
      setCopyError(false);
    } catch {
      setCopyError(true);
    }
  };

  return (
    <div
      className={cn(
        'overflow-hidden rounded-xl border border-white/12 bg-[#04050c] shadow-lg',
        className
      )}
    >
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-white/4 px-4 py-2.5">
        <div className="flex items-center gap-2.5">
          <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
          </div>
          <span className="rounded border border-accent-lavender/30 bg-accent-purple/15 px-2 py-0.5 font-mono text-[0.65rem] font-medium text-accent-lavender uppercase">
            {LANGUAGE_LABELS[language]}
          </span>
          {filename && (
            <span className="font-mono text-xs text-(--color-text-muted)">{filename}</span>
          )}
        </div>

        <Button
          size="sm"
          variant={copied ? 'secondary' : 'ghost'}
          onClick={handleCopy}
          aria-label={copied ? 'Code copied' : `Copy ${LANGUAGE_LABELS[language]} code`}
          leftIcon={
            copied ? (
              <Check className="h-3.5 w-3.5 text-(--color-status-success)" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )
          }
          className="h-7 px-2.5 text-xs"
        >
          {copied ? 'Copied!' : copyError ? 'Failed' : 'Copy'}
        </Button>
      </div>

      {/* Scrollable highlighted code body */}
      <div className="overflow-x-auto p-4 font-mono text-xs leading-6 sm:text-[0.8rem]">
        <pre className="m-0">
          <code>
            {lines.map((line, idx) => (
              <span key={idx} className="flex gap-4">
                <span
                  aria-hidden="true"
                  className="w-6 shrink-0 select-none text-right text-white/25 tabular-nums"
                >
                  {idx + 1}
                </span>
                <span className="whitespace-pre">{highlightLine(line, language)}</span>
              </span>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
}
