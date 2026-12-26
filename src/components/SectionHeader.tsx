import { motion } from 'framer-motion';

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeader({ index, eyebrow, title, description }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="mb-12 border-t border-line pt-6 md:mb-14"
    >
      <div className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
        <span className="text-accent">{index}</span>
        <span className="h-px w-8 bg-accent/45" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl">
          {title}
        </h2>
        {description ? (
          <p className="max-w-md text-sm leading-relaxed text-ink-secondary">{description}</p>
        ) : null}
      </div>
    </motion.div>
  );
}
