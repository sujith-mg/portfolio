import { useState } from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, Code2, Network, ScanEye } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { SKILL_GROUPS } from '../data/portfolio';

interface ToolMeta {
  logo?: string;
  invert?: boolean;
  lightChip?: boolean;
  fallbackIcon?: typeof Code2;
}

const TOOL_LOGOS: Record<string, ToolMeta> = {
  Python: {
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg',
  },
  Java: {
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg',
    lightChip: true,
  },
  C: {
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/c/c-original.svg',
  },
  'Machine Learning': {
    fallbackIcon: BrainCircuit,
  },
  'Deep Learning': {
    fallbackIcon: Network,
  },
  CNN: {
    fallbackIcon: ScanEye,
  },
  PyTorch: {
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pytorch/pytorch-original.svg',
  },
  OpenCV: {
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/opencv/opencv-original.svg',
  },
  HTML: {
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg',
  },
  CSS: {
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg',
  },
  JavaScript: {
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg',
  },
  Streamlit: {
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/streamlit/streamlit-original.svg',
  },
  MySQL: {
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg',
    lightChip: true,
  },
  PostgreSQL: {
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg',
  },
  Git: {
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg',
  },
  GitHub: {
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg',
    invert: true,
  },
  'VS Code': {
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg',
  },
};

function SkillBadge({ skill }: { skill: string }) {
  const [imgFailed, setImgFailed] = useState(false);
  const meta = TOOL_LOGOS[skill];
  const FallbackIcon = meta?.fallbackIcon ?? Code2;

  return (
    <span className="group inline-flex items-center gap-2.5 rounded-xl border border-line bg-surface/85 px-3.5 py-2 text-sm font-medium text-ink backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/45 hover:bg-elevated hover:text-accent hover:shadow-[0_6px_20px_rgba(56,189,248,0.12)]">
      <span
        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md p-1 ring-1 ${
          meta?.lightChip ? 'bg-slate-100/95 ring-white/40' : 'bg-canvas/80 ring-white/10'
        }`}
      >
        {meta?.logo && !imgFailed ? (
          <img
            src={meta.logo}
            alt={`${skill} logo`}
            width={18}
            height={18}
            loading="lazy"
            decoding="async"
            onError={() => setImgFailed(true)}
            className={`h-4 w-4 object-contain ${meta.invert ? 'brightness-0 invert' : ''}`}
          />
        ) : (
          <FallbackIcon className="h-4 w-4 text-accent" aria-hidden="true" />
        )}
      </span>
      <span>{skill}</span>
    </span>
  );
}

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <SectionHeader
          index="02"
          eyebrow="Technical Skills"
          title="Core Stack"
          description="Languages, machine learning frameworks, web technologies, databases, and developer tooling."
        />

        <div className="divide-y divide-line border-b border-t border-line">
          {SKILL_GROUPS.map((group, index) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.4, delay: index * 0.04 }}
              className="grid gap-4 py-6 sm:grid-cols-12 sm:items-center"
            >
              <div className="sm:col-span-3">
                <h3 className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent">
                  {group.category}
                </h3>
              </div>
              <div className="flex flex-wrap gap-3 sm:col-span-9">
                {group.items.map((skill) => (
                  <SkillBadge key={skill} skill={skill} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
