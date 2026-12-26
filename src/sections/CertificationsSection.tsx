import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { CERTIFICATIONS } from '../data/portfolio';

export function CertificationsSection() {
  return (
    <section id="certifications" className="py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <SectionHeader
          index="05"
          eyebrow="Certifications & Achievements"
          title="Verified Credentials"
          description="Coursework, industry job simulations, and technical assessments across AI, data, databases, and HCI."
        />

        <div className="grid gap-4 sm:grid-cols-2">
          {CERTIFICATIONS.map((cert, index) => (
            <motion.div
              key={`${cert.issuer}-${cert.title}`}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.35, delay: index * 0.03 }}
              className="flex items-start justify-between gap-4 rounded-xl border border-line bg-surface/85 p-5 backdrop-blur-sm transition-colors hover:border-accent/35"
            >
              <div className="flex items-start gap-3.5">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-accent-soft text-accent">
                  <Award className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-semibold leading-snug text-ink sm:text-[15px]">
                    {cert.title}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                    {cert.issuer}
                  </p>
                </div>
              </div>

              {cert.score ? (
                <span className="tabular-nums shrink-0 rounded-full border border-accent/30 bg-accent-soft px-3 py-1 font-mono text-xs font-medium text-accent">
                  {cert.score}
                </span>
              ) : null}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
