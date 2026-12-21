import { useEffect, useState } from 'react';
import {
  BookmarkPlus,
  Check,
  Edit3,
  FolderOpen,
  Link2,
  Trash2,
  X,
} from 'lucide-react';
import { Button, Card } from '../components/ui';
import { usePreferences } from '../context/PreferencesContext';
import { buildShareUrl } from '../utils/shareConfig';
import type { PlaygroundToolSlug } from './toolsMeta';

interface StudioPresetsBarProps {
  toolSlug: PlaygroundToolSlug;
  currentState: Record<string, unknown>;
  onLoadState: (data: Record<string, unknown>) => void;
}

/**
 * Reusable Save / Load / Rename / Delete / Share bar rendered beneath each
 * Playground studio so users keep and share creations with zero backend.
 */
export function StudioPresetsBar({
  toolSlug,
  currentState,
  onLoadState,
}: StudioPresetsBarProps) {
  const { savedPresets, savePreset, renamePreset, deletePreset } = usePreferences();
  const toolPresets = savedPresets.filter((p) => p.toolSlug === toolSlug);

  const [name, setName] = useState('');
  const [nameError, setNameError] = useState('');
  const [shareCopied, setShareCopied] = useState(false);
  const [shareError, setShareError] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [loadedToast, setLoadedToast] = useState<string | null>(null);

  useEffect(() => {
    if (!shareCopied && !shareError && !loadedToast) return;
    const t = window.setTimeout(() => {
      setShareCopied(false);
      setShareError(false);
      setLoadedToast(null);
    }, 2200);
    return () => window.clearTimeout(t);
  }, [shareCopied, shareError, loadedToast]);

  const handleSave = () => {
    const trimmed = name.trim();
    if (!trimmed) {
      setNameError('Enter a name for this configuration.');
      return;
    }
    savePreset(trimmed, toolSlug, currentState);
    setName('');
    setNameError('');
    setLoadedToast(`Saved “${trimmed}”`);
  };

  const handleShare = async () => {
    try {
      const url = buildShareUrl(toolSlug, currentState);
      await navigator.clipboard.writeText(url);
      setShareCopied(true);
      setShareError(false);
    } catch {
      setShareError(true);
    }
  };

  const commitRename = (id: string) => {
    if (editingName.trim()) {
      renamePreset(id, editingName.trim());
    }
    setEditingId(null);
    setEditingName('');
  };

  return (
    <Card variant="glass" padding="md" className="mt-5">
      <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-4 lg:flex-row lg:items-center">
        <div>
          <h2 className="font-display text-base font-semibold text-white">
            Saved Configurations &amp; Share
          </h2>
          <p className="text-xs text-(--color-text-muted)">
            Save locally in your browser or copy a shareable link with your current settings.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <label htmlFor={`preset-name-${toolSlug}`} className="sr-only">
                Configuration name
              </label>
              <input
                id={`preset-name-${toolSlug}`}
                type="text"
                maxLength={48}
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (nameError) setNameError('');
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSave();
                }}
                placeholder="Name your preset..."
                className="h-9 w-44 rounded-full border border-white/15 bg-white/5 px-3.5 text-xs text-white placeholder:text-(--color-text-muted) focus:border-accent-lavender focus:outline-none sm:w-52"
              />
              <Button
                size="sm"
                variant="secondary"
                onClick={handleSave}
                leftIcon={<BookmarkPlus className="h-3.5 w-3.5" />}
                className="h-9"
              >
                Save
              </Button>
            </div>
            {nameError && (
              <span className="mt-1 px-2 text-[0.68rem] text-(--color-accent-peach)">
                {nameError}
              </span>
            )}
          </div>

          <Button
            size="sm"
            variant={shareCopied ? 'secondary' : 'primary'}
            onClick={() => void handleShare()}
            leftIcon={
              shareCopied ? (
                <Check className="h-3.5 w-3.5 text-(--color-status-success)" />
              ) : (
                <Link2 className="h-3.5 w-3.5" />
              )
            }
            className="h-9"
          >
            {shareCopied ? 'Link Copied!' : shareError ? 'Copy Failed' : 'Share URL'}
          </Button>
        </div>
      </div>

      {loadedToast && (
        <div
          role="status"
          className="mt-3 rounded-lg border border-(--color-status-success)/30 bg-(--color-status-success)/10 px-3.5 py-2 font-mono text-xs text-(--color-status-success)"
        >
          {loadedToast}
        </div>
      )}

      {/* Saved list */}
      {toolPresets.length === 0 ? (
        <div className="mt-4 rounded-xl border border-dashed border-white/12 bg-white/3 px-4 py-6 text-center text-xs text-(--color-text-muted)">
          No saved configurations for this studio yet. Tweak the controls above and click{' '}
          <span className="text-white">Save</span> to keep a preset.
        </div>
      ) : (
        <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {toolPresets.map((preset) => {
            const isEditing = editingId === preset.id;
            const isConfirming = confirmDeleteId === preset.id;
            return (
              <li
                key={preset.id}
                className="flex flex-col justify-between gap-3 rounded-xl border border-white/10 bg-white/4 p-3.5"
              >
                {isEditing ? (
                  <div className="flex items-center gap-1.5">
                    <input
                      type="text"
                      maxLength={48}
                      value={editingName}
                      onChange={(e) => setEditingName(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') commitRename(preset.id);
                        if (e.key === 'Escape') setEditingId(null);
                      }}
                      aria-label="Rename configuration"
                      autoFocus
                      className="h-8 flex-1 rounded-md border border-accent-lavender/50 bg-[#05050a] px-2.5 text-xs text-white focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => commitRename(preset.id)}
                      aria-label="Save new name"
                      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md bg-accent-purple/30 text-white hover:bg-accent-purple/50"
                    >
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingId(null)}
                      aria-label="Cancel rename"
                      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md text-(--color-text-muted) hover:bg-white/10 hover:text-white"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                ) : (
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-white">
                        {preset.name}
                      </p>
                      <p className="font-mono text-[0.65rem] text-(--color-text-muted)">
                        {new Date(preset.updatedAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/8 pt-2.5">
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => {
                      onLoadState(preset.data);
                      setLoadedToast(`Loaded “${preset.name}”`);
                    }}
                    leftIcon={<FolderOpen className="h-3 w-3" />}
                    className="h-7 px-2.5 text-[0.7rem]"
                  >
                    Load
                  </Button>

                  <div className="flex items-center gap-1">
                    {isConfirming ? (
                      <>
                        <button
                          type="button"
                          onClick={() => {
                            deletePreset(preset.id);
                            setConfirmDeleteId(null);
                          }}
                          className="cursor-pointer rounded-md bg-red-500/25 px-2 py-1 font-mono text-[0.65rem] font-medium text-red-200 hover:bg-red-500/40"
                        >
                          Delete?
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="cursor-pointer rounded-md px-1.5 py-1 font-mono text-[0.65rem] text-(--color-text-muted) hover:text-white"
                        >
                          No
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          type="button"
                          aria-label={`Rename ${preset.name}`}
                          onClick={() => {
                            setEditingId(preset.id);
                            setEditingName(preset.name);
                          }}
                          className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md text-(--color-text-muted) hover:bg-white/10 hover:text-white"
                        >
                          <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          aria-label={`Delete ${preset.name}`}
                          onClick={() => setConfirmDeleteId(preset.id)}
                          className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md text-(--color-text-muted) hover:bg-red-500/20 hover:text-red-300"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </Card>
  );
}
