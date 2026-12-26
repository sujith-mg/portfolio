import { motion } from 'framer-motion';
import { SectionHeader } from '../components/SectionHeader';
import { EDUCATION } from '../data/portfolio';

export function EducationSection() {
  return (
    <section id="education" className="py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <SectionHeader
          index="04"
          eyebrow="Education"
          title="Academic Background"
        />

        <div className="divide-y divide-line border-b border-t border-line">
          {EDUCATION.map((edu, index) => (
            <motion.div
              key={`${edu.institution}-${edu.degree}`}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="grid gap-4 py-7 sm:grid-cols-12 sm:items-center"
            >
              <div className="sm:col-span-3">
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-ink-muted">
                  {edu.period}
                </p>
              </div>
              <div className="sm:col-span-7">
                <h3 className="font-display text-lg font-bold tracking-[-0.02em] text-ink">
                  {edu.degree}
                </h3>
                <p className="mt-1 text-sm text-ink-secondary">
                  {edu.institution}
                  {edu.location ? `, ${edu.location}` : ''}
                </p>
              </div>
              <div className="sm:col-span-2 sm:text-right">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                  {edu.scoreLabel}
                </p>
                <p className="tabular-nums mt-0.5 font-display text-2xl font-bold tracking-[-0.02em] text-accent">
                  {edu.scoreValue}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
