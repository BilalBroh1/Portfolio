import { motion } from "framer-motion";
import { EASE } from "./Reveal.jsx";

/**
 * Self-contained placeholder artwork for project cards, drawn entirely with
 * divs so no image assets are needed. Replace with real screenshots later by
 * swapping this component for an <img> inside Work.jsx.
 */

function Bar({ height, delay }) {
  return (
    <motion.div
      className="w-full rounded-t-sm bg-ink/70"
      style={{ height, transformOrigin: "bottom" }}
      initial={{ scaleY: 0 }}
      whileInView={{ scaleY: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay, ease: EASE }}
    />
  );
}

function DashboardMockup() {
  const bars = [38, 62, 46, 78, 55, 90, 70];
  return (
    <div className="flex h-full gap-3 p-5">
      <div className="hidden w-10 shrink-0 flex-col items-center gap-2 rounded-lg bg-ink/5 py-3 sm:flex">
        <div className="h-5 w-5 rounded-full bg-ink/80" />
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-2.5 w-2.5 rounded-sm bg-ink/20" />
        ))}
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <div className="flex items-center justify-between">
          <div className="h-2.5 w-24 rounded-full bg-ink/25" />
          <div className="h-5 w-14 rounded-full bg-ink/10" />
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="rounded-lg bg-ink/5 p-2.5">
              <div className="mb-1.5 h-1.5 w-8 rounded-full bg-ink/20" />
              <div className="h-2.5 w-12 rounded-full bg-ink/40" />
            </div>
          ))}
        </div>
        <div className="flex flex-1 items-end gap-2 rounded-lg bg-ink/5 p-3">
          {bars.map((h, i) => (
            <Bar key={i} height={`${h}%`} delay={0.15 + i * 0.07} />
          ))}
        </div>
      </div>
    </div>
  );
}

function MobileMockup() {
  return (
    <div className="flex h-full items-center justify-center p-4">
      <div className="flex h-full max-h-56 w-32 flex-col gap-2 rounded-2xl border border-ink/15 bg-white/70 p-3 shadow-sm">
        <div className="mx-auto h-1 w-8 rounded-full bg-ink/20" />
        <div className="mt-1 h-2.5 w-16 rounded-full bg-ink/35" />
        {[70, 45, 85].map((w, i) => (
          <motion.div
            key={i}
            className="flex items-center gap-2 rounded-lg bg-ink/5 p-2"
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.2 + i * 0.12, ease: EASE }}
          >
            <div className="h-4 w-4 shrink-0 rounded-full bg-ink/60" />
            <div className="h-1.5 rounded-full bg-ink/25" style={{ width: `${w}%` }} />
          </motion.div>
        ))}
        <div className="mt-auto h-6 rounded-full bg-ink/80" />
      </div>
    </div>
  );
}

function EditorMockup() {
  const lines = [80, 55, 92, 40, 68, 75, 30];
  return (
    <div className="flex h-full flex-col gap-2 p-5">
      <div className="flex gap-1.5">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="h-2.5 w-2.5 rounded-full bg-ink/25" />
        ))}
      </div>
      <div className="flex flex-1 flex-col justify-center gap-2.5 rounded-lg bg-ink/5 p-4">
        {lines.map((w, i) => (
          <motion.div
            key={i}
            className={`h-2 rounded-full ${i % 3 === 0 ? "bg-ink/50" : "bg-ink/20"}`}
            style={{ width: `${w}%`, transformOrigin: "left" }}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 + i * 0.08, ease: EASE }}
          />
        ))}
      </div>
    </div>
  );
}

function ChartMockup() {
  return (
    <div className="flex h-full flex-col gap-3 p-5">
      <div className="h-2.5 w-28 rounded-full bg-ink/25" />
      <div className="relative flex-1 overflow-hidden rounded-lg bg-ink/5">
        <svg viewBox="0 0 200 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          <motion.path
            d="M0,80 C30,70 45,40 70,45 C95,50 110,20 140,25 C165,29 180,15 200,10"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            className="text-ink/60"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, delay: 0.2, ease: "easeInOut" }}
          />
        </svg>
      </div>
    </div>
  );
}

const variants = {
  dashboard: DashboardMockup,
  mobile: MobileMockup,
  editor: EditorMockup,
  chart: ChartMockup,
};

export default function Mockup({ variant = "dashboard" }) {
  const Variant = variants[variant] ?? DashboardMockup;
  return <Variant />;
}
