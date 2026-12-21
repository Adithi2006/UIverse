import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Info,
  Loader2,
  Search,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { cn } from '../../utils/cn';
import { Button } from '../ui';

/* ── 1. Form Elements Demo ─────────────────────────────────────────────── */
export function FormElementsPreview() {
  const [text, setText] = useState('Alex Rivera');
  const [search, setSearch] = useState('');
  const [checked, setChecked] = useState(true);
  const [radio, setRadio] = useState<'violet' | 'blue' | 'lavender'>('violet');
  const [toggle, setToggle] = useState(true);
  const [select, setSelect] = useState('glassmorphism');

  return (
    <div className="grid w-full max-w-3xl grid-cols-1 gap-5 md:grid-cols-2">
      {/* Text input */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="lib-text" className="text-xs font-medium text-(--color-text-secondary)">
          Text Input
        </label>
        <input
          id="lib-text"
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter your name..."
          className="h-10 rounded-lg border border-white/15 bg-white/5 px-3.5 text-sm text-white placeholder:text-(--color-text-muted) focus:border-accent-lavender focus:outline-none"
        />
      </div>

      {/* Search input */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="lib-search" className="text-xs font-medium text-(--color-text-secondary)">
          Search Input
        </label>
        <div className="relative flex items-center">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3 h-4 w-4 text-(--color-text-muted)"
          />
          <input
            id="lib-search"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search components..."
            className="h-10 w-full rounded-lg border border-white/15 bg-white/5 pr-9 pl-9 text-sm text-white placeholder:text-(--color-text-muted) focus:border-accent-lavender focus:outline-none"
          />
          {search && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setSearch('')}
              className="absolute right-2.5 cursor-pointer rounded p-0.5 text-(--color-text-muted) hover:text-white"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Select dropdown */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="lib-select" className="text-xs font-medium text-(--color-text-secondary)">
          Select Dropdown
        </label>
        <select
          id="lib-select"
          value={select}
          onChange={(e) => setSelect(e.target.value)}
          className="h-10 cursor-pointer rounded-lg border border-white/15 bg-[#0a0e1f] px-3 text-sm text-white focus:border-accent-lavender focus:outline-none"
        >
          <option value="glassmorphism">Glassmorphism</option>
          <option value="neumorphism">Neumorphism</option>
          <option value="brutalism">Brutalism</option>
          <option value="minimalism">Minimalism</option>
        </select>
      </div>

      {/* Checkbox + Toggle */}
      <div className="flex flex-col justify-center gap-3 rounded-lg border border-white/10 bg-white/4 p-3.5">
        <label className="flex cursor-pointer items-center gap-2.5 text-xs text-white">
          <input
            type="checkbox"
            checked={checked}
            onChange={(e) => setChecked(e.target.checked)}
            className="h-4 w-4 cursor-pointer rounded accent-violet-500"
          />
          <span>Enable smooth transitions</span>
        </label>

        <div className="flex items-center justify-between">
          <span className="text-xs text-(--color-text-secondary)">Ambient glow mode</span>
          <button
            type="button"
            role="switch"
            aria-checked={toggle}
            aria-label="Toggle ambient glow mode"
            onClick={() => setToggle((t) => !t)}
            className={cn(
              'relative inline-flex h-6 w-11 cursor-pointer items-center rounded-full border transition-colors',
              toggle
                ? 'border-accent-lavender/60 bg-accent-purple/60'
                : 'border-white/15 bg-white/10'
            )}
          >
            <span
              className={cn(
                'inline-block h-4 w-4 rounded-full bg-white transition-transform',
                toggle ? 'translate-x-6' : 'translate-x-1'
              )}
            />
          </button>
        </div>
      </div>

      {/* Radio buttons */}
      <fieldset className="flex flex-wrap items-center gap-4 md:col-span-2">
        <legend className="mb-2 text-xs font-medium text-(--color-text-secondary)">
          Radio Accent Picker
        </legend>
        {(['violet', 'blue', 'lavender'] as const).map((option) => (
          <label
            key={option}
            className="flex cursor-pointer items-center gap-2 rounded-full border border-white/12 bg-white/4 px-3.5 py-1.5 text-xs text-white capitalize"
          >
            <input
              type="radio"
              name="lib-accent"
              value={option}
              checked={radio === option}
              onChange={() => setRadio(option)}
              className="cursor-pointer accent-violet-500"
            />
            {option}
          </label>
        ))}
      </fieldset>
    </div>
  );
}

/* ── 2. Navigation Demo ────────────────────────────────────────────────── */
export function NavigationPreview() {
  const [navTab, setNavTab] = useState('Overview');
  const [page, setPage] = useState(2);

  return (
    <div className="flex w-full max-w-2xl flex-col gap-6">
      {/* Mini Glass Navbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/12 bg-white/5 px-4 py-3 backdrop-blur-md">
        <span className="font-display text-sm font-semibold tracking-wider text-white uppercase">
          UI<span className="text-brand-gradient">verse</span>
        </span>
        <div className="flex flex-wrap gap-1">
          {['Overview', 'Demos', 'Code', 'Docs'].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setNavTab(tab)}
              className={cn(
                'cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-all',
                navTab === tab
                  ? 'bg-accent-purple/25 text-white ring-1 ring-accent-lavender/40'
                  : 'text-(--color-text-secondary) hover:text-white'
              )}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Breadcrumb */}
      <nav aria-label="Sample breadcrumb" className="rounded-lg border border-white/10 bg-white/4 px-4 py-2.5">
        <ol className="flex flex-wrap items-center gap-2 font-mono text-xs text-(--color-text-muted)">
          <li>Home</li>
          <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
          <li>Components</li>
          <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
          <li className="text-accent-lavender">{navTab}</li>
        </ol>
      </nav>

      {/* Pagination */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Button
          size="sm"
          variant="icon"
          aria-label="Previous page"
          disabled={page === 1}
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          className="h-9 w-9"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </Button>
        {[1, 2, 3, 4, 5].map((num) => (
          <button
            key={num}
            type="button"
            aria-current={page === num ? 'page' : undefined}
            onClick={() => setPage(num)}
            className={cn(
              'inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border font-mono text-xs transition-all',
              page === num
                ? 'border-accent-lavender/50 bg-accent-purple/28 text-white shadow-(--shadow-glow-purple)'
                : 'border-white/12 bg-white/4 text-(--color-text-secondary) hover:border-white/25 hover:text-white'
            )}
          >
            {num}
          </button>
        ))}
        <Button
          size="sm"
          variant="icon"
          aria-label="Next page"
          disabled={page === 5}
          onClick={() => setPage((p) => Math.min(5, p + 1))}
          className="h-9 w-9"
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}

/* ── 3. Interactive Components Demo ────────────────────────────────────── */
export function InteractiveWidgetsPreview() {
  const [modalOpen, setModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'design' | 'motion' | 'code'>('design');
  const [openAcc, setOpenAcc] = useState<number | null>(0);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selectedAction, setSelectedAction] = useState('Choose action');
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setModalOpen(false);
        setDropdownOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const accordionItems = [
    { q: 'Are these components free to reuse?', a: 'Yes—everything in UIverse uses free open-source technologies with zero paid services.' },
    { q: 'Do they support reduced motion?', a: 'All motion transitions check `prefers-reduced-motion` and honor user Preferences.' },
  ];

  return (
    <div className="flex w-full max-w-3xl flex-col gap-6">
      {/* Row: Modal trigger, Tooltip, Dropdown */}
      <div className="flex flex-wrap items-center justify-center gap-4">
        <Button variant="primary" size="sm" onClick={() => setModalOpen(true)}>
          Open Dialog
        </Button>

        {/* Tooltip (hover & focus) */}
        <div className="group relative">
          <Button variant="secondary" size="sm">
            Hover for Tooltip
          </Button>
          <span
            role="tooltip"
            className="pointer-events-none absolute left-1/2 bottom-full z-20 mb-2 -translate-x-1/2 rounded-lg border border-accent-lavender/35 bg-[#0b0e1e] px-3 py-1.5 text-xs whitespace-nowrap text-white opacity-0 shadow-xl transition-opacity duration-150 group-focus-within:opacity-100 group-hover:opacity-100"
          >
            Accessible on hover &amp; focus
          </span>
        </div>

        {/* Dropdown menu */}
        <div ref={dropdownRef} className="relative">
          <Button
            variant="ghost"
            size="sm"
            aria-expanded={dropdownOpen}
            onClick={() => setDropdownOpen((d) => !d)}
            rightIcon={<ChevronDown className={cn('h-3.5 w-3.5 transition-transform', dropdownOpen && 'rotate-180')} />}
            className="border border-white/12"
          >
            {selectedAction}
          </Button>
          {dropdownOpen && (
            <ul
              role="menu"
              className="anim-panel-in absolute right-0 z-20 mt-2 w-44 rounded-xl border border-white/14 bg-[#0b0e1e] p-1.5 shadow-2xl"
            >
              {['Duplicate Card', 'Copy CSS Tokens', 'Export Preview'].map((item) => (
                <li key={item}>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setSelectedAction(item);
                      setDropdownOpen(false);
                    }}
                    className="w-full cursor-pointer rounded-lg px-3 py-2 text-left text-xs text-(--color-text-secondary) hover:bg-accent-purple/22 hover:text-white"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="rounded-xl border border-white/10 bg-white/4 p-4">
        <div role="tablist" className="flex gap-1.5 border-b border-white/10 pb-3">
          {(['design', 'motion', 'code'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={activeTab === tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                'cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium capitalize transition-colors',
                activeTab === tab
                  ? 'bg-accent-purple/25 text-white ring-1 ring-accent-lavender/40'
                  : 'text-(--color-text-secondary) hover:text-white'
              )}
            >
              {tab}
            </button>
          ))}
        </div>
        <p className="mt-3 text-xs leading-relaxed text-(--color-text-secondary) sm:text-sm">
          {activeTab === 'design' && 'Balanced glass elevation, obsidian surfaces, and electric-violet accents.'}
          {activeTab === 'motion' && 'GPU-friendly transform/opacity curves obeying prefers-reduced-motion.'}
          {activeTab === 'code' && 'Clean typed React + TypeScript components ready to copy and customize.'}
        </p>
      </div>

      {/* Accordion */}
      <div className="divide-y divide-white/10 overflow-hidden rounded-xl border border-white/10 bg-white/4">
        {accordionItems.map((item, idx) => {
          const isOpen = openAcc === idx;
          return (
            <div key={item.q}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenAcc(isOpen ? null : idx)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 px-4 py-3.5 text-left text-sm font-medium text-white hover:bg-white/4"
              >
                <span>{item.q}</span>
                <ChevronDown
                  aria-hidden="true"
                  className={cn('h-4 w-4 shrink-0 text-accent-lavender transition-transform', isOpen && 'rotate-180')}
                />
              </button>
              {isOpen && (
                <p className="px-4 pb-4 text-xs leading-relaxed text-(--color-text-secondary) sm:text-sm">
                  {item.a}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {/* Animated Modal Dialog */}
      <AnimatePresence>
        {modalOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="sample-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setModalOpen(false)}
              className="absolute inset-0 bg-black/65 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              className="surface-panel relative z-10 w-full max-w-md rounded-2xl border border-accent-lavender/30 p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 id="sample-modal-title" className="font-display text-lg font-semibold text-white">
                    Sample Glass Dialog
                  </h3>
                  <p className="mt-1.5 text-sm text-(--color-text-secondary)">
                    Press Escape, click outside, or use the button below to dismiss smoothly.
                  </p>
                </div>
                <button
                  type="button"
                  aria-label="Close dialog"
                  onClick={() => setModalOpen(false)}
                  className="cursor-pointer rounded-md p-1 text-(--color-text-muted) hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <div className="mt-6 flex justify-end gap-2">
                <Button size="sm" variant="ghost" onClick={() => setModalOpen(false)}>
                  Cancel
                </Button>
                <Button size="sm" variant="primary" onClick={() => setModalOpen(false)}>
                  Got It
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ── 4. Feedback Components Demo ───────────────────────────────────────── */
export function FeedbackPreview() {
  const [progress, setProgress] = useState(64);
  const [toast, setToast] = useState<{ kind: 'success' | 'info' | 'warning'; text: string } | null>(null);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(t);
  }, [toast]);

  return (
    <div className="flex w-full max-w-2xl flex-col gap-6">
      {/* Loading indicators */}
      <div className="flex flex-wrap items-center justify-center gap-6 rounded-xl border border-white/10 bg-white/4 p-5">
        <span className="inline-flex items-center gap-2 text-xs text-white">
          <Loader2 className="h-4 w-4 animate-spin text-accent-electric" aria-hidden="true" />
          Loading scene…
        </span>

        <span className="flex items-center gap-1.5" aria-label="Processing">
          <span className="h-2 w-2 animate-bounce rounded-full bg-accent-lavender [animation-delay:-0.2s]" />
          <span className="h-2 w-2 animate-bounce rounded-full bg-accent-violet [animation-delay:-0.1s]" />
          <span className="h-2 w-2 animate-bounce rounded-full bg-accent-electric" />
        </span>

        <div className="flex w-36 flex-col gap-2" aria-hidden="true">
          <div className="h-2.5 w-full animate-pulse rounded-full bg-white/14" />
          <div className="h-2.5 w-2/3 animate-pulse rounded-full bg-white/10" />
        </div>
      </div>

      {/* Progress Bar */}
      <div className="space-y-3 rounded-xl border border-white/10 bg-white/4 p-5">
        <div className="flex items-center justify-between text-xs">
          <span className="font-medium text-white">Build Progress</span>
          <span className="font-mono text-accent-electric tabular-nums">{progress}%</span>
        </div>
        <div
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
          className="h-2.5 w-full overflow-hidden rounded-full bg-white/10"
        >
          <div
            className="h-full rounded-full bg-linear-to-r from-accent-violet via-accent-indigo to-accent-electric transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex gap-2">
          {[25, 50, 75, 100].map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setProgress(v)}
              className="cursor-pointer rounded-full border border-white/12 bg-white/5 px-2.5 py-0.5 font-mono text-[0.68rem] text-(--color-text-secondary) hover:border-accent-lavender/45 hover:text-white"
            >
              {v}%
            </button>
          ))}
        </div>
      </div>

      {/* Toast triggers */}
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <Button
          size="sm"
          variant="secondary"
          onClick={() => setToast({ kind: 'success', text: 'Design tokens saved locally.' })}
        >
          Success Toast
        </Button>
        <Button
          size="sm"
          variant="secondary"
          onClick={() => setToast({ kind: 'info', text: 'New shader guide available in Learn.' })}
        >
          Info Toast
        </Button>
        <Button
          size="sm"
          variant="secondary"
          onClick={() => setToast({ kind: 'warning', text: 'WebGL fallback mode enabled.' })}
        >
          Warning Toast
        </Button>
      </div>

      {/* Live Toast banner */}
      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className={cn(
              'mx-auto flex w-full max-w-md items-center justify-between gap-3 rounded-xl border px-4 py-3 text-xs font-medium shadow-xl backdrop-blur-md',
              toast.kind === 'success' && 'border-(--color-status-success)/35 bg-(--color-status-success)/12 text-(--color-status-success)',
              toast.kind === 'info' && 'border-accent-electric/35 bg-accent-electric/12 text-accent-electric',
              toast.kind === 'warning' && 'border-(--color-accent-peach)/35 bg-(--color-accent-peach)/12 text-(--color-accent-peach)'
            )}
          >
            <span className="inline-flex items-center gap-2">
              {toast.kind === 'success' && <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />}
              {toast.kind === 'info' && <Info className="h-4 w-4 shrink-0" aria-hidden="true" />}
              {toast.kind === 'warning' && <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />}
              {toast.text}
            </span>
            <button
              type="button"
              aria-label="Dismiss toast"
              onClick={() => setToast(null)}
              className="cursor-pointer rounded p-0.5 hover:bg-white/10"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
