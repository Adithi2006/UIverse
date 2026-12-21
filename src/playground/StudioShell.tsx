import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  AlertCircle,
  Check,
  Code2,
  Copy,
  Eye,
  Play,
  RotateCcw,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { FullscreenFrame } from '../components/common/FullscreenFrame';
import { Button } from '../components/ui';
import { useOptionalPreferences } from '../context/PreferencesContext';
import { cn } from '../utils/cn';
import { decodeShareConfig, sanitizeImportedConfig } from '../utils/shareConfig';
import { StudioPresetsBar } from './StudioPresetsBar';
import type { PlaygroundToolSlug } from './toolsMeta';

interface StudioShellProps {
  title: string;
  code: string;
  codeLabel?: string;
  controls: ReactNode;
  preview: ReactNode;
  onReset: () => void;
  onReplay?: () => void;
  replayLabel?: string;
  previewClassName?: string;
  extraActions?: ReactNode;
  /** Optional Phase 8 props enabling Save/Load/Rename/Delete/Share URL + recents. */
  toolSlug?: PlaygroundToolSlug;
  currentState?: object;
  defaultState?: object;
  onLoadState?: (next: Record<string, unknown>) => void;
}

/**
 * Shared 3-column Creative Studio workspace with Fullscreen preview,
 * line-numbered live code copy, Save/Load/Rename/Delete presets, and URL sharing.
 */
export function StudioShell({
  title,
  code,
  codeLabel = 'Generated CSS',
  controls,
  preview,
  onReset,
  onReplay,
  replayLabel = 'Replay',
  previewClassName,
  extraActions,
  toolSlug,
  currentState,
  defaultState,
  onLoadState,
}: StudioShellProps) {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const [importNotice, setImportNotice] = useState<{ kind: 'ok' | 'error'; text: string } | null>(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const prefs = useOptionalPreferences();
  const importedTokenRef = useRef<string | null>(null);

  // Record recently used tool once when opening studio
  useEffect(() => {
    if (toolSlug && prefs?.recordRecentTool) {
      prefs.recordRecentTool(toolSlug);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [toolSlug]);

  // Decode and validate incoming share URL (?cfg=...)
  useEffect(() => {
    const token = searchParams.get('cfg');
    if (!token || !toolSlug || !onLoadState || !defaultState) return;
    if (importedTokenRef.current === token) return;
    importedTokenRef.current = token;

    const decoded = decodeShareConfig<Record<string, unknown>>(token, toolSlug);
    if (decoded.ok) {
      const sanitized = sanitizeImportedConfig(defaultState, decoded.data);
      onLoadState(sanitized as Record<string, unknown>);
      setImportNotice({ kind: 'ok', text: 'Shared configuration loaded successfully!' });
    } else {
      setImportNotice({ kind: 'error', text: decoded.error });
    }

    const next = new URLSearchParams(searchParams);
    next.delete('cfg');
    setSearchParams(next, { replace: true });
  }, [searchParams, setSearchParams, toolSlug, onLoadState, defaultState]);

  useEffect(() => {
    if (!copied && !copyError) return;
    const t = window.setTimeout(() => {
      setCopied(false);
      setCopyError(false);
    }, 1800);
    return () => window.clearTimeout(t);
  }, [copied, copyError]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setCopyError(false);
    } catch {
      setCopyError(true);
    }
  };

  const lines = code.split('\n');

  return (
    <div>
      {importNotice && (
        <div
          role={importNotice.kind === 'error' ? 'alert' : 'status'}
          className={cn(
            'mb-4 flex items-center justify-between gap-3 rounded-xl border px-4 py-2.5 text-xs',
            importNotice.kind === 'ok'
              ? 'border-(--color-status-success)/35 bg-(--color-status-success)/10 text-(--color-status-success)'
              : 'border-(--color-accent-peach)/35 bg-(--color-accent-peach)/10 text-(--color-accent-peach)'
          )}
        >
          <span className="inline-flex items-center gap-2">
            {importNotice.kind === 'ok' ? (
              <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            {importNotice.text}
          </span>
          <button
            type="button"
            aria-label="Dismiss notification"
            onClick={() => setImportNotice(null)}
            className="cursor-pointer rounded p-1 hover:bg-white/10"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        {/* LEFT: Controls Panel */}
        <section
          aria-label={`${title} settings`}
          className="surface-panel flex flex-col rounded-(--radius-xl) xl:col-span-3"
        >
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
            <span className="inline-flex items-center gap-2 font-display text-sm font-semibold text-accent-electric">
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
              Settings
            </span>
            <Button
              size="sm"
              variant="ghost"
              onClick={onReset}
              leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
              className="h-8 px-2.5 text-xs"
            >
              Reset
            </Button>
          </div>
          <div className="flex flex-1 flex-col gap-5 p-5">{controls}</div>
        </section>

        {/* CENTER: Live Visual Preview (with FullscreenFrame) */}
        <section
          aria-label={`${title} live preview`}
          className="surface-panel flex flex-col overflow-hidden rounded-(--radius-xl) xl:col-span-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-5 py-3.5">
            <span className="inline-flex items-center gap-2 font-display text-sm font-semibold text-accent-lavender">
              <Eye className="h-4 w-4" aria-hidden="true" />
              Live Preview
            </span>
            <div className="flex items-center gap-2">
              {extraActions}
              {onReplay && (
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={onReplay}
                  leftIcon={<Play className="h-3.5 w-3.5" />}
                  className="h-8 px-3 text-xs"
                >
                  {replayLabel}
                </Button>
              )}
            </div>
          </div>
          <div className="relative flex min-h-88 flex-1 flex-col bg-[#04050c] sm:min-h-104">
            <FullscreenFrame title={title}>
              <div
                className={cn(
                  'relative flex h-full min-h-88 flex-1 items-center justify-center overflow-hidden p-6 sm:min-h-104',
                  previewClassName
                )}
              >
                {preview}
              </div>
            </FullscreenFrame>
          </div>
        </section>

        {/* RIGHT: Generated Code Panel */}
        <section
          aria-label={`${title} generated code`}
          className="surface-panel flex flex-col overflow-hidden rounded-(--radius-xl) xl:col-span-4"
        >
          <div className="flex items-center justify-between gap-2 border-b border-white/10 px-5 py-3.5">
            <span className="inline-flex items-center gap-2 font-display text-sm font-semibold text-(--color-status-success)">
              <Code2 className="h-4 w-4" aria-hidden="true" />
              {codeLabel}
            </span>
            <Button
              size="sm"
              variant={copied ? 'secondary' : 'primary'}
              onClick={handleCopy}
              leftIcon={
                copied ? (
                  <Check className="h-3.5 w-3.5 text-(--color-status-success)" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )
              }
              className="h-8 px-3 text-xs"
            >
              {copied ? 'Copied!' : copyError ? 'Copy failed' : 'Copy Code'}
            </Button>
          </div>

          <div className="flex-1 overflow-auto bg-[#04050b] p-4 font-mono text-xs leading-6 text-(--color-text-secondary)">
            <pre className="m-0">
              <code>
                {lines.map((line, idx) => (
                  <span key={idx} className="flex gap-4">
                    <span
                      aria-hidden="true"
                      className="w-5 shrink-0 select-none text-right text-white/25"
                    >
                      {idx + 1}
                    </span>
                    <span className="whitespace-pre text-[#e2e8f0]">{line || ' '}</span>
                  </span>
                ))}
              </code>
            </pre>
          </div>

          <div className="border-t border-white/8 bg-white/3 px-5 py-2.5 font-mono text-[0.68rem] text-(--color-text-muted)">
            Updates live · Settings saved locally in browser
          </div>
        </section>
      </div>

      {/* Phase 8: Save, Load, Rename, Delete & Share URL Bar */}
      {toolSlug && currentState && onLoadState && (
        <StudioPresetsBar
          toolSlug={toolSlug}
          currentState={currentState as Record<string, unknown>}
          onLoadState={(data) => {
            if (defaultState) {
              onLoadState(sanitizeImportedConfig(defaultState, data) as Record<string, unknown>);
            } else {
              onLoadState(data);
            }
          }}
        />
      )}
    </div>
  );
}

export function StudioColorField({
  id,
  label,
  value,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-xs font-medium text-(--color-text-secondary)">
        {label}
      </label>
      <div className="flex items-center gap-2.5 rounded-lg border border-white/12 bg-white/5 px-2.5 py-1.5">
        <input
          id={id}
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-7 w-9 shrink-0 cursor-pointer rounded border-0 bg-transparent p-0"
        />
        <span className="font-mono text-xs text-white uppercase">{value}</span>
      </div>
    </div>
  );
}

export function StudioSelectField<T extends string>({
  id,
  label,
  value,
  options,
  onChange,
}: {
  id: string;
  label: string;
  value: T;
  options: Array<{ value: T; label: string }>;
  onChange: (value: T) => void;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-xs font-medium text-(--color-text-secondary)">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
        className="w-full cursor-pointer rounded-lg border border-white/15 bg-[#0a0e1f] px-3 py-2 text-xs text-white focus:border-accent-lavender focus:outline-none"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export function StudioTextField({
  id,
  label,
  value,
  maxLength = 60,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  maxLength?: number;
  onChange: (value: string) => void;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-xs font-medium text-(--color-text-secondary)">
        {label}
      </label>
      <input
        id={id}
        type="text"
        maxLength={maxLength}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs text-white placeholder:text-(--color-text-muted) focus:border-accent-lavender focus:outline-none"
      />
    </div>
  );
}
