import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Clock, Github, Star } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { ProjectVisual } from '../components/ProjectVisual';
import { SpotlightCard } from '../components/SpotlightCard';
import { useGithubStats } from '../hooks/useGithubStats';
import { PROJECTS, type Project } from '../data/portfolio';

function ProjectCard({ project, reversed }: { project: Project; reversed: boolean }) {
  const repoStats = useGithubStats(project.githubUrl);
  const implemented = project.features.filter((f) => f.status === 'implemented');
  const planned = project.features.filter((f) => f.status === 'planned');

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <SpotlightCard className="p-6 sm:p-8 lg:p-10">
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          <div className={`flex flex-col justify-between lg:col-span-7 ${reversed ? 'lg:order-2' : ''}`}>
            <div>
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent">
                  Project {project.index}{' '}
                  <span className="text-ink-muted">· {project.category}</span>
                </span>

                {repoStats ? (
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] text-ink-secondary">
                    {repoStats.language ? (
                      <span className="rounded-full border border-line bg-canvas/70 px-2.5 py-0.5">
                        {repoStats.language}
                      </span>
                    ) : null}
                    <span className="inline-flex items-center gap-1 rounded-full border border-line bg-canvas/70 px-2.5 py-0.5">
                      <Star className="h-3 w-3 text-accent" aria-hidden="true" />
                      {repoStats.stars}
                    </span>
                    {repoStats.updatedLabel ? (
                      <span className="hidden rounded-full border border-line bg-canvas/70 px-2.5 py-0.5 sm:inline">
                        Updated {repoStats.updatedLabel}
                      </span>
                    ) : null}
                  </div>
                ) : null}
              </div>

              <h3 className="font-display text-2xl font-bold tracking-[-0.03em] text-ink sm:text-3xl">
                {project.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-accent/90">{project.subtitle}</p>
              <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
                {project.description}
              </p>

              {project.metrics ? (
                <dl className="mt-6 grid grid-cols-3 gap-4 rounded-xl border border-line bg-canvas/80 p-4">
                  {project.metrics.map((metric) => (
                    <div key={metric.label}>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted">
                        {metric.label}
                      </dt>
                      <dd className="tabular-nums mt-1 font-display text-xl font-bold tracking-[-0.02em] text-ink sm:text-2xl">
                        {metric.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : null}

              <div className="mt-6 space-y-4">
                <div>
                  <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                    Implemented Features
                  </p>
                  <ul className="space-y-2">
                    {implemented.map((item) => (
                      <li
                        key={item.text}
                        className="flex items-start gap-2.5 text-sm text-ink-secondary"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                          aria-hidden="true"
                        />
                        <span>{item.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {planned.length > 0 ? (
                  <div>
                    <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                      Planned / Roadmap
                    </p>
                    <ul className="space-y-2">
                      {planned.map((item) => (
                        <li
                          key={item.text}
                          className="flex items-start gap-2.5 text-sm text-ink-muted"
                        >
                          <Clock
                            className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted"
                            aria-hidden="true"
                          />
                          <span>{item.text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            </div>

            <div className="mt-8 border-t border-line pt-6">
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-line bg-elevated px-2.5 py-1 font-mono text-[11px] text-ink-secondary"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs font-semibold text-canvas transition-all hover:bg-accent-hover"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>View on GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                {project.note ? (
                  <p className="max-w-xs text-[11px] leading-snug text-ink-muted">{project.note}</p>
                ) : null}
              </div>
            </div>
          </div>

          <div className={`lg:col-span-5 ${reversed ? 'lg:order-1' : ''}`}>
            <ProjectVisual type={project.visualType} />
          </div>
        </div>
      </SpotlightCard>
    </motion.article>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <SectionHeader
          index="01"
          eyebrow="Featured Projects"
          title="Selected Work"
          description="Measurable AI/ML engineering and full-stack software built with clear architecture and transparent feature status."
        />

        <div className="space-y-12 md:space-y-14">
          {PROJECTS.map((project, idx) => (
            <ProjectCard key={project.id} project={project} reversed={idx % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
