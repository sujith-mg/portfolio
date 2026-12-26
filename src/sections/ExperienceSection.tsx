import { motion } from 'framer-motion';
import { SectionHeader } from '../components/SectionHeader';
import { SpotlightCard } from '../components/SpotlightCard';
import { EXPERIENCE } from '../data/portfolio';

export function ExperienceSection() {
  return (
    <section id="experience" className="py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <SectionHeader
          index="03"
          eyebrow="Internship Experience"
          title="Practical Exposure"
          description="Hands-on internships applying Python machine learning and frontend web development."
        />

        <div className="space-y-6">
          {EXPERIENCE.map((item, index) => (
            <motion.article
              key={`${item.company}-${item.role}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
            >
              <SpotlightCard className="p-6 sm:p-8">
                <div className="grid gap-6 md:grid-cols-12">
                  <div className="md:col-span-4">
                    <p className="font-mono text-xs uppercase tracking-[0.12em] text-ink-muted">
                      {item.period}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-bold tracking-[-0.02em] text-ink">
                      {item.role}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-accent">{item.company}</p>
                  </div>

                  <div className="md:col-span-8">
                    <p className="text-sm leading-relaxed text-ink-secondary">{item.summary}</p>
                    <ul className="mt-4 space-y-2.5 border-t border-line pt-4">
                      {item.highlights.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-3 text-sm leading-relaxed text-ink-secondary"
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </SpotlightCard>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
