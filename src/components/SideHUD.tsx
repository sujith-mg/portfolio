import { useEffect, useState } from 'react';

const SECTIONS = [
  { id: 'top', code: '00', label: 'Hero' },
  { id: 'projects', code: '01', label: 'Projects' },
  { id: 'skills', code: '02', label: 'Skills' },
  { id: 'experience', code: '03', label: 'Experience' },
  { id: 'education', code: '04', label: 'Education' },
  { id: 'certifications', code: '05', label: 'Certs' },
  { id: 'about', code: '06', label: 'About' },
  { id: 'contact', code: '07', label: 'Contact' },
];

export function SideHUD() {
  const [activeId, setActiveId] = useState('top');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-30% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <aside
      aria-label="Section index"
      className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 xl:flex"
    >
      {SECTIONS.map((sec) => {
        const active = activeId === sec.id;
        return (
          <a
            key={sec.id}
            href={`#${sec.id}`}
            title={sec.label}
            className="group flex items-center justify-end gap-2 font-mono text-[10px] uppercase tracking-[0.14em]"
          >
            <span className="pointer-events-none translate-x-1 rounded bg-canvas/85 px-1.5 py-0.5 text-accent opacity-0 backdrop-blur-sm transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100">
              {sec.label}
            </span>
            <span
              className={`h-px transition-all duration-200 ${
                active ? 'w-6 bg-accent' : 'w-2.5 bg-white/25 group-hover:w-4 group-hover:bg-white/60'
              }`}
              aria-hidden="true"
            />
            <span className={active ? 'text-accent' : 'text-ink-muted/70'}>{sec.code}</span>
          </a>
        );
      })}
    </aside>
  );
}
