import { motion } from 'framer-motion';

const metrics = [
  { value: '100+', label: 'Projects Delivered' },
  { value: '99%', label: 'Client Retention' },
  { value: '5+', label: 'Countries Served' },
];

export function Achievements() {
  return (
    <section className="py-12 md:py-16" aria-labelledby="home-achievements-title">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="relative overflow-hidden rounded-[2rem] border border-border-base bg-card-base/95 shadow-[0_20px_50px_rgba(15,23,42,0.06)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.35)] p-8 md:p-10">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" aria-hidden="true" />

          <div className="mb-8 md:mb-10 text-center max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 text-primary border border-primary/20 text-xs font-bold uppercase tracking-wider mb-5">
              Impact
            </span>
            <h2 id="home-achievements-title" className="text-3xl md:text-5xl font-extrabold tracking-tight text-text-base mb-4">
              Measurable outcomes that build trust.
            </h2>
            <p className="text-text-muted text-base md:text-lg">
              We focus on delivery quality, retention, and long-term operational reliability.
            </p>
          </div>

          <div className="relative mb-10" aria-hidden="true">
            <svg viewBox="0 0 1200 220" className="w-full h-[120px] md:h-[160px] opacity-80">
              <defs>
                <linearGradient id="curveGlow" x1="0" x2="1" y1="0" y2="0">
                  <stop offset="0%" stopColor="rgba(16,185,129,0.15)" />
                  <stop offset="50%" stopColor="rgba(16,185,129,0.55)" />
                  <stop offset="100%" stopColor="rgba(37,99,235,0.25)" />
                </linearGradient>
              </defs>
              <path d="M40 160C220 32 360 32 540 160C675 252 825 252 960 150C1035 94 1100 84 1160 100" fill="none" stroke="url(#curveGlow)" strokeWidth="4" strokeLinecap="round" />
              <path d="M40 160C220 32 360 32 540 160C675 252 825 252 960 150C1035 94 1100 84 1160 100" fill="none" stroke="rgba(15,23,42,0.06)" strokeWidth="16" strokeLinecap="round" />
            </svg>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
            }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6"
          >
            {metrics.map((metric) => (
              <motion.div
                key={metric.label}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
                className="rounded-[1.5rem] border border-border-base bg-bg-base/70 p-6 md:p-8 text-center"
              >
                <div className="text-4xl md:text-5xl font-extrabold tracking-tight text-text-base mb-2">{metric.value}</div>
                <div className="text-sm md:text-base font-semibold tracking-wide uppercase text-text-muted">{metric.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
