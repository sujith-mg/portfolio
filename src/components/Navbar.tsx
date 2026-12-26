import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Download, Menu, Search, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolio';

interface NavbarProps {
  onOpenCommand: () => void;
}

export function Navbar({ onOpenCommand }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-line bg-canvas/85 backdrop-blur-md'
          : 'border-b border-transparent bg-canvas/60 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 sm:px-8">
        <a
          href="#top"
          className="inline-flex items-center gap-2 font-display text-sm font-bold uppercase tracking-[0.14em] text-ink transition-opacity hover:opacity-80"
        >
          <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
          <span>{PROFILE.name}</span>
        </a>

        <nav className="hidden items-center gap-5 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium text-ink-secondary transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenCommand}
            className="hidden items-center gap-2 rounded-full border border-line bg-surface/80 px-3 py-1.5 font-mono text-[11px] text-ink-secondary transition-colors hover:border-accent/45 hover:text-ink md:inline-flex"
            aria-label="Open command palette (Ctrl+K)"
          >
            <Search className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
            <span>⌘K</span>
          </button>

          <a
            href={PROFILE.resumePath}
            download={PROFILE.resumeFilename}
            className="hidden items-center gap-1.5 rounded-full border border-accent/40 bg-accent-soft px-4 py-1.5 text-xs font-medium text-accent transition-all hover:border-accent hover:bg-accent hover:text-canvas sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line bg-surface/70 text-ink lg:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <motion.div
        style={{ scaleX }}
        className="h-[2px] origin-left bg-gradient-to-r from-accent/40 via-accent to-accent-cool/80"
        aria-hidden="true"
      />

      {mobileOpen ? (
        <nav
          className="border-t border-line bg-canvas/95 px-6 py-4 backdrop-blur-md lg:hidden"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-1 text-sm font-medium text-ink-secondary transition-colors hover:text-ink"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenCommand();
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-4 py-2 font-mono text-xs text-ink-secondary"
              >
                <Search className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Quick Jump</span>
              </button>
              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFilename}
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-xs font-semibold text-canvas"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
