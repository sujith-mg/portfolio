import { motion } from 'framer-motion';
import { SectionHeader } from '../components/SectionHeader';
import { ABOUT } from '../data/portfolio';

export function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <SectionHeader
          index="06"
          eyebrow="About Me"
          title="Background & Objective"
        />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5 }}
          className="grid gap-10 md:grid-cols-12"
        >
          <div className="md:col-span-7">
            <p className="text-base leading-relaxed text-ink sm:text-lg">{ABOUT.summary}</p>
            <div className="mt-8 rounded-xl border border-line bg-surface/85 p-6 backdrop-blur-sm">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                Career Objective
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">{ABOUT.objective}</p>
            </div>
          </div>

          <div className="md:col-span-5">
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
              Areas of Interest
            </p>
            <ul className="divide-y divide-line border-b border-t border-line">
              {ABOUT.interests.map((interest, idx) => (
                <li key={interest} className="flex items-center gap-4 py-4">
                  <span className="font-mono text-xs text-accent">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="font-display text-sm font-semibold text-ink sm:text-[15px]">
                    {interest}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
