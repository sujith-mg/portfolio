import { useRef, useState, type MouseEvent } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface TiltProfileCardProps {
  src: string;
  alt: string;
  locationLabel: string;
  statusLabel: string;
}

export function TiltProfileCard({ src, alt, locationLabel, statusLabel }: TiltProfileCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const smoothX = useSpring(mouseX, { stiffness: 220, damping: 24, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 220, damping: 24, mass: 0.5 });

  const rotateX = useTransform(smoothY, [0, 1], [7, -7]);
  const rotateY = useTransform(smoothX, [0, 1], [-8, 8]);

  const glareX = useTransform(smoothX, [0, 1], ['0%', '100%']);
  const glareY = useTransform(smoothY, [0, 1], ['0%', '100%']);
  const glareBackground = useMotionTemplate`radial-gradient(circle at ${glareX} ${glareY}, rgba(56, 189, 248, 0.24), rgba(129, 140, 248, 0.08) 38%, transparent 72%)`;

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleLeave = () => {
    setHovered(false);
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <div style={{ perspective: 1100 }} className="relative mx-auto max-w-sm lg:ml-auto lg:mr-0 lg:max-w-none">
      <div
        className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-accent/18 via-transparent to-accent-cool/18 opacity-75 blur-2xl"
        aria-hidden="true"
      />

      <motion.div
        ref={cardRef}
        onMouseEnter={() => setHovered(true)}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="relative rounded-2xl border border-white/15 bg-elevated/75 p-2 shadow-[0_30px_80px_rgba(0,0,0,0.68)] backdrop-blur-md will-change-transform"
      >
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#0B1628]">
          <img
            src={src}
            alt={alt}
            className="h-full w-full origin-top scale-[1.08] object-cover object-top"
            loading="eager"
            decoding="async"
          />

          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-canvas/90 via-canvas/35 to-transparent"
            aria-hidden="true"
          />

          <motion.div
            aria-hidden="true"
            style={{ background: glareBackground, opacity: hovered ? 1 : 0 }}
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          />

          <div
            style={{ transform: 'translateZ(24px)' }}
            className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-lg border border-accent/25 bg-canvas/80 px-3.5 py-2.5 backdrop-blur-md"
          >
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-65" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink">
                {statusLabel}
              </span>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-secondary">
              {locationLabel}
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
