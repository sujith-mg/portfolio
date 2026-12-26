import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Copy,
  Download,
  Eye,
  Github,
  Linkedin,
  Search,
  X,
} from 'lucide-react';
import { NAV_LINKS, PROFILE, PROJECTS } from '../data/portfolio';

interface CommandAction {
  id: string;
  label: string;
  group: string;
  hint?: string;
  icon: typeof ArrowRight;
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onOpenResume: () => void;
}

export function CommandPalette({ open, onClose, onOpenResume }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const actions = useMemo<CommandAction[]>(() => {
    const navItems: CommandAction[] = [
      {
        id: 'nav-top',
        label: 'Go to Hero',
        group: 'Navigation',
        hint: '#top',
        icon: ArrowRight,
        run: () => {
          document.getElementById('top')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      ...NAV_LINKS.map((link) => ({
        id: `nav-${link.label.toLowerCase()}`,
        label: `Go to ${link.label}`,
        group: 'Navigation',
        hint: link.href,
        icon: ArrowRight,
        run: () => {
          const el = document.querySelector(link.href);
          el?.scrollIntoView({ behavior: 'smooth' });
        },
      })),
    ];

    const quickItems: CommandAction[] = [
      {
        id: 'action-preview-resume',
        label: 'Preview Resume PDF',
        group: 'Actions',
        hint: 'Modal',
        icon: Eye,
        run: () => onOpenResume(),
      },
      {
        id: 'action-download-resume',
        label: 'Download Resume PDF',
        group: 'Actions',
        hint: PROFILE.resumeFilename,
        icon: Download,
        run: () => {
          const a = document.createElement('a');
          a.href = PROFILE.resumePath;
          a.download = PROFILE.resumeFilename;
          a.click();
        },
      },
      {
        id: 'action-copy-email',
        label: `Copy Email (${PROFILE.email})`,
        group: 'Actions',
        icon: Copy,
        run: () => {
          void navigator.clipboard?.writeText(PROFILE.email);
        },
      },
      {
        id: 'link-github',
        label: 'Open GitHub Profile',
        group: 'Links',
        hint: PROFILE.githubLabel,
        icon: Github,
        run: () => window.open(PROFILE.githubUrl, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'link-linkedin',
        label: 'Open LinkedIn Profile',
        group: 'Links',
        hint: PROFILE.linkedinLabel,
        icon: Linkedin,
        run: () => window.open(PROFILE.linkedinUrl, '_blank', 'noopener,noreferrer'),
      },
      ...PROJECTS.map((project) => ({
        id: `repo-${project.id}`,
        label: `Open ${project.title} on GitHub`,
        group: 'Repositories',
        icon: Github,
        run: () => window.open(project.githubUrl, '_blank', 'noopener,noreferrer'),
      })),
    ];

    return [...navItems, ...quickItems];
  }, [onOpenResume]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) => a.label.toLowerCase().includes(q) || a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  const execute = (action: CommandAction | undefined) => {
    if (!action) return;
    onClose();
    window.setTimeout(() => action.run(), 40);
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-[110] flex items-start justify-center bg-canvas/75 px-4 pt-[12vh] backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -6 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-line bg-elevated shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-line px-4 py-3.5">
              <Search className="h-4 w-4 text-accent" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') {
                    onClose();
                  } else if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    setActiveIndex((prev) => (prev + 1) % Math.max(filtered.length, 1));
                  } else if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    setActiveIndex(
                      (prev) => (prev - 1 + Math.max(filtered.length, 1)) % Math.max(filtered.length, 1)
                    );
                  } else if (e.key === 'Enter') {
                    e.preventDefault();
                    execute(filtered[activeIndex]);
                  }
                }}
                placeholder="Jump to a section, preview resume, open GitHub..."
                className="w-full bg-transparent text-sm text-ink placeholder:text-ink-muted focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="rounded-md p-1 text-ink-muted transition-colors hover:bg-white/5 hover:text-ink"
                aria-label="Close command palette"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="px-3 py-8 text-center font-mono text-xs text-ink-muted">
                  No matching commands.
                </p>
              ) : (
                filtered.map((action, idx) => {
                  const Icon = action.icon;
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={action.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => execute(action)}
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                        active ? 'bg-accent/15 text-ink' : 'text-ink-secondary hover:bg-white/5'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <Icon
                          className={`h-4 w-4 ${active ? 'text-accent' : 'text-ink-muted'}`}
                          aria-hidden="true"
                        />
                        <span>{action.label}</span>
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-muted">
                        {action.hint ?? action.group}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-line bg-canvas/50 px-4 py-2 font-mono text-[10px] text-ink-muted">
              <span>↑↓ Navigate · ↵ Select</span>
              <span>ESC to close</span>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
