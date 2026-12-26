import { motion } from 'framer-motion';
import { ArrowDownRight, Download, Eye, Github, Linkedin } from 'lucide-react';
import { TiltProfileCard } from '../components/TiltProfileCard';
import { PROFILE } from '../data/portfolio';

interface HeroSectionProps {
  onOpenResume: () => void;
}

export function HeroSection({ onOpenResume }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="mx-auto max-w-6xl px-6 pb-20 pt-10 sm:px-8 md:pb-28 md:pt-16"
    >
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent-soft px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-accent"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            {PROFILE.eyebrow}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="bg-gradient-to-b from-white via-ink to-ink-secondary bg-clip-text font-display text-5xl font-extrabold tracking-[-0.04em] text-transparent sm:text-6xl md:text-7xl"
          >
            {PROFILE.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 font-display text-lg font-medium tracking-[-0.015em] text-accent sm:text-xl"
          >
            {PROFILE.title}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-xl text-base leading-relaxed text-ink-secondary"
          >
            {PROFILE.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-canvas transition-all hover:bg-accent-hover hover:shadow-[0_0_26px_rgba(56,189,248,0.35)]"
            >
              <span>View Projects</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={PROFILE.resumePath}
              download={PROFILE.resumeFilename}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-surface/80 px-5 py-3 text-sm font-medium text-ink backdrop-blur-sm transition-colors hover:border-accent/50 hover:text-accent"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-1.5 rounded-full border border-line bg-transparent px-4 py-3 text-sm font-medium text-ink-secondary transition-colors hover:border-white/25 hover:text-ink"
            >
              <Eye className="h-4 w-4" aria-hidden="true" />
              <span>Preview</span>
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 flex flex-wrap items-center gap-6"
          >
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-ink-secondary transition-colors hover:text-accent"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-ink-secondary transition-colors hover:text-accent"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-line pt-6"
          >
            {PROFILE.heroStats.map((stat) => (
              <div key={stat.label}>
                <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                  {stat.label}
                </dt>
                <dd className="tabular-nums mt-1 font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <TiltProfileCard
            src={PROFILE.portraitPath}
            alt="Portrait of Sujith M, Software Developer and AI/ML Engineer"
            locationLabel="Erode, IN"
            statusLabel="Open to Work"
          />
        </motion.div>
      </div>
    </section>
  );
}
