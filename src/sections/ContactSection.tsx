import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Download, Github, Linkedin, Mail } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { SpotlightCard } from '../components/SpotlightCard';
import { PROFILE } from '../data/portfolio';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      name.trim() ? `Portfolio Inquiry from ${name.trim()}` : 'Portfolio Inquiry'
    );
    const body = encodeURIComponent(
      `${message.trim()}\n\n— ${name.trim() || 'Recruiter / Visitor'}${
        email.trim() ? ` (${email.trim()})` : ''
      }`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="pb-12 pt-20 md:pt-24">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <SectionHeader
          index="07"
          eyebrow="Contact"
          title="Get in Touch"
          description="Open to Software Developer, AI/ML Engineer, and Data Science fresher opportunities."
        />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="grid gap-10 lg:grid-cols-12"
        >
          <div className="space-y-4 lg:col-span-5">
            <div className="flex items-center justify-between gap-4 rounded-xl border border-line bg-surface/85 p-5 backdrop-blur-sm">
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                    Email
                  </p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-sm font-semibold text-ink hover:text-accent"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 rounded-md border border-line bg-elevated px-3 py-1.5 font-mono text-[11px] text-ink-secondary transition-colors hover:border-accent/50 hover:text-accent"
                aria-label="Copy email address"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-accent" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-xl border border-line bg-surface/85 p-5 backdrop-blur-sm transition-colors hover:border-accent/40"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent">
                  <Github className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                    GitHub
                  </p>
                  <p className="text-sm font-semibold text-ink">{PROFILE.githubLabel}</p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-ink-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-xl border border-line bg-surface/85 p-5 backdrop-blur-sm transition-colors hover:border-accent/40"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent">
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                    LinkedIn
                  </p>
                  <p className="text-sm font-semibold text-ink">{PROFILE.linkedinLabel}</p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-ink-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
            </a>
          </div>

          <SpotlightCard className="p-6 sm:p-8 lg:col-span-7">
            <form onSubmit={handleSubmit}>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-lg border border-line bg-canvas/80 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/70 focus:border-accent/60 focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-lg border border-line bg-canvas/80 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/70 focus:border-accent/60 focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about a role, internship, or collaboration..."
                  className="w-full resize-none rounded-lg border border-line bg-canvas/80 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/70 focus:border-accent/60 focus:outline-none"
                />
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-canvas transition-all hover:bg-accent-hover"
                >
                  <span>Open in Email Client</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="text-xs text-ink-muted">Sends directly to {PROFILE.email}</span>
              </div>
            </form>
          </SpotlightCard>
        </motion.div>

        <footer className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-line pt-8 text-xs text-ink-muted sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {PROFILE.name}. Built with React, Three.js, Vite &amp;
            Tailwind CSS.
          </p>
          <a
            href={PROFILE.resumePath}
            download={PROFILE.resumeFilename}
            className="inline-flex items-center gap-1.5 font-medium text-ink-secondary transition-colors hover:text-accent"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download Resume</span>
          </a>
        </footer>
      </div>
    </section>
  );
}
