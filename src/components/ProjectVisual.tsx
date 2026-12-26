import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Activity, CheckCircle2, Clock, Flame, Layers, QrCode, ScanLine, Utensils } from 'lucide-react';

interface ProjectVisualProps {
  type: 'neurovision' | 'campusbite';
}

const NEURO_STAGES = [
  { id: 'input', code: '01', label: 'MRI Input', icon: ScanLine },
  { id: 'classify', code: '02', label: 'Classify', icon: Layers },
  { id: 'segment', code: '03', label: 'U-Net', icon: Activity },
  { id: 'gradcam', code: '04', label: 'Grad-CAM', icon: Flame },
] as const;

type NeuroStageId = (typeof NEURO_STAGES)[number]['id'];

const CLASS_SCORES = [
  { label: 'Glioma Tumor', score: 96.31, highlight: true },
  { label: 'Meningioma', score: 2.14, highlight: false },
  { label: 'Pituitary Tumor', score: 1.09, highlight: false },
  { label: 'Healthy Brain', score: 0.46, highlight: false },
];

export function ProjectVisual({ type }: ProjectVisualProps) {
  const [stage, setStage] = useState<NeuroStageId>('classify');
  const [cbFilter, setCbFilter] = useState<'all' | 'implemented' | 'planned'>('all');

  if (type === 'neurovision') {
    return (
      <div className="editorial-grid relative flex h-full min-h-[330px] flex-col justify-between overflow-hidden rounded-xl border border-line bg-canvas/85 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
            Interactive Pipeline
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent-soft px-2.5 py-1 font-mono text-[10px] font-medium text-accent">
            <Activity className="h-3 w-3" aria-hidden="true" />
            Streamlit Demo
          </span>
        </div>

        {/* Stage Tabs */}
        <div className="mt-4 grid grid-cols-4 gap-1.5 rounded-lg border border-line bg-elevated/80 p-1">
          {NEURO_STAGES.map((s) => {
            const active = stage === s.id;
            const Icon = s.icon;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setStage(s.id)}
                className={`flex flex-col items-center gap-1 rounded-md px-1.5 py-2 font-mono text-[10px] transition-all ${
                  active
                    ? 'bg-accent/15 text-accent ring-1 ring-accent/40'
                    : 'text-ink-muted hover:bg-white/5 hover:text-ink-secondary'
                }`}
                aria-pressed={active}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="truncate">{s.label}</span>
              </button>
            );
          })}
        </div>

        {/* Stage Content */}
        <div className="my-4 min-h-[168px] flex-1 rounded-lg border border-line bg-elevated/70 p-4">
          <AnimatePresence mode="wait">
            {stage === 'input' ? (
              <motion.div
                key="input"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="flex h-full flex-col justify-between gap-3"
              >
                <div className="flex items-center justify-between">
                  <p className="font-display text-sm font-semibold text-ink">
                    Stage 01 · Brain MRI Preprocessing
                  </p>
                  <span className="font-mono text-[10px] text-accent">224×224 RGB</span>
                </div>
                <div className="flex items-center justify-center rounded-lg border border-dashed border-accent/25 bg-canvas/70 py-6">
                  <div className="relative h-20 w-20 rounded-full border-2 border-slate-500/40 bg-slate-900 shadow-inner">
                    <div className="absolute inset-3 rounded-full border border-slate-400/25 bg-slate-800/70" />
                    <div className="absolute left-7 top-6 h-5 w-4 rounded-full bg-slate-400/45 blur-[1px]" />
                  </div>
                </div>
                <p className="font-mono text-[10px] text-ink-muted">
                  Resize · Normalize tensor · Denoise via OpenCV
                </p>
              </motion.div>
            ) : null}

            {stage === 'classify' ? (
              <motion.div
                key="classify"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="flex h-full flex-col justify-between gap-3"
              >
                <div className="flex items-center justify-between">
                  <p className="font-display text-sm font-semibold text-ink">
                    Stage 02 · EfficientNet-B0 Output
                  </p>
                  <span className="font-mono text-[10px] text-accent">96.31% Acc.</span>
                </div>
                <div className="space-y-2.5">
                  {CLASS_SCORES.map((row) => (
                    <div key={row.label}>
                      <div className="mb-1 flex items-center justify-between font-mono text-[10px]">
                        <span className={row.highlight ? 'text-ink' : 'text-ink-muted'}>
                          {row.label}
                        </span>
                        <span className={row.highlight ? 'text-accent' : 'text-ink-muted'}>
                          {row.score.toFixed(2)}%
                        </span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                        <div
                          className={`h-full rounded-full ${
                            row.highlight ? 'bg-accent' : 'bg-slate-600'
                          }`}
                          style={{ width: `${Math.max(row.score, 2)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <p className="font-mono text-[10px] text-ink-muted">
                  Illustrative class-confidence view · Academic demo
                </p>
              </motion.div>
            ) : null}

            {stage === 'segment' ? (
              <motion.div
                key="segment"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="flex h-full flex-col justify-between gap-3"
              >
                <div className="flex items-center justify-between">
                  <p className="font-display text-sm font-semibold text-ink">
                    Stage 03 · U-Net Tumor Mask
                  </p>
                  <span className="font-mono text-[10px] text-accent">Dice 0.8213</span>
                </div>
                <div className="flex items-center justify-center rounded-lg border border-accent/25 bg-canvas/80 py-6">
                  <div className="relative h-20 w-20 rounded-full border-2 border-slate-500/35 bg-slate-950">
                    <div className="absolute left-6 top-5 h-7 w-6 rounded-full border-2 border-accent bg-accent/35 shadow-[0_0_16px_rgba(56,189,248,0.45)]" />
                  </div>
                </div>
                <p className="font-mono text-[10px] text-ink-muted">
                  Binary mask localization · IoU 0.7315
                </p>
              </motion.div>
            ) : null}

            {stage === 'gradcam' ? (
              <motion.div
                key="gradcam"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="flex h-full flex-col justify-between gap-3"
              >
                <div className="flex items-center justify-between">
                  <p className="font-display text-sm font-semibold text-ink">
                    Stage 04 · Grad-CAM Attribution
                  </p>
                  <span className="font-mono text-[10px] text-accent">Explainable AI</span>
                </div>
                <div className="flex items-center justify-center rounded-lg border border-accent-cool/30 bg-canvas/80 py-6">
                  <div className="relative h-20 w-20 overflow-hidden rounded-full border-2 border-slate-500/35 bg-slate-950">
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          'radial-gradient(circle at 46% 42%, rgba(248,113,113,0.85) 0%, rgba(250,204,21,0.55) 26%, rgba(56,189,248,0.28) 52%, transparent 78%)',
                      }}
                    />
                  </div>
                </div>
                <p className="font-mono text-[10px] text-ink-muted">
                  Highlights spatial regions driving model prediction
                </p>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
          <span>Click stages to inspect</span>
          <span>4-Class MRI</span>
        </div>
      </div>
    );
  }

  const cards = [
    {
      title: 'Pre-Ordering',
      desc: 'Browse menu & place timed orders',
      status: 'implemented' as const,
      icon: CheckCircle2,
    },
    {
      title: 'QR Verification',
      desc: 'Fast pickup validation at counter',
      status: 'implemented' as const,
      icon: QrCode,
    },
    {
      title: 'Tracking & Inventory',
      desc: 'Order status & stock control',
      status: 'implemented' as const,
      icon: CheckCircle2,
    },
    {
      title: 'Payments & Analytics',
      desc: 'Gateway integration & feedback charts',
      status: 'planned' as const,
      icon: Clock,
    },
  ].filter((c) => (cbFilter === 'all' ? true : c.status === cbFilter));

  return (
    <div className="editorial-grid relative flex h-full min-h-[330px] flex-col justify-between overflow-hidden rounded-xl border border-line bg-canvas/85 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
          System Workflow
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent-soft px-2.5 py-1 font-mono text-[10px] font-medium text-accent">
          <Utensils className="h-3 w-3" aria-hidden="true" />
          Canteen Ops
        </span>
      </div>

      {/* Filter pills */}
      <div className="mt-4 flex gap-1.5 rounded-lg border border-line bg-elevated/80 p-1">
        {(['all', 'implemented', 'planned'] as const).map((tab) => {
          const active = cbFilter === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setCbFilter(tab)}
              className={`flex-1 rounded-md px-2 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] transition-all ${
                active
                  ? 'bg-accent/15 text-accent ring-1 ring-accent/40'
                  : 'text-ink-muted hover:bg-white/5 hover:text-ink-secondary'
              }`}
              aria-pressed={active}
            >
              {tab}
            </button>
          );
        })}
      </div>

      <div className="my-4 grid flex-1 grid-cols-1 content-start gap-3 sm:grid-cols-2">
        {cards.map((card) => {
          const Icon = card.icon;
          const isPlanned = card.status === 'planned';
          return (
            <div
              key={card.title}
              className={`rounded-lg border p-4 transition-colors ${
                isPlanned
                  ? 'border-dashed border-white/15 bg-surface/60'
                  : 'border-line bg-elevated/90 hover:border-accent/35'
              }`}
            >
              <div className="mb-2 flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted">
                  {isPlanned ? 'Planned' : 'Implemented'}
                </span>
                <Icon
                  className={`h-3.5 w-3.5 ${isPlanned ? 'text-ink-muted' : 'text-accent'}`}
                  aria-hidden="true"
                />
              </div>
              <p
                className={`font-display text-sm font-semibold ${
                  isPlanned ? 'text-ink-secondary' : 'text-ink'
                }`}
              >
                {card.title}
              </p>
              <p className={`mt-1 text-xs ${isPlanned ? 'text-ink-muted' : 'text-ink-secondary'}`}>
                {card.desc}
              </p>
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-between border-t border-line pt-3.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
        <span>Student Portal</span>
        <span>Kitchen Queue</span>
      </div>
    </div>
  );
}
