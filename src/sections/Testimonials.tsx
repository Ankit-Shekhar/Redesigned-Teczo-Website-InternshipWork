import { motion } from 'framer-motion';

const testimonials = [
  {
    name: 'Rakesh Nair',
    role: 'Founder, FleetOps Logistics',
    quote: 'Teczo understood our requirements clearly and delivered a clean, scalable solution. Communication stayed consistent throughout the project.',
  },
  {
    name: 'Priya Sharma',
    role: 'Operations Manager, EduBridge Solutions',
    quote: 'Their team built a system tailored to our workflow and significantly reduced manual work. Post-launch support has been strong.',
  },
  {
    name: 'Arvind Subramanian',
    role: 'CTO, FinEdge Technologies',
    quote: 'They suggested improvements that made the platform more efficient. The final product was stable, fast, and user-friendly.',
  },
  {
    name: 'Sneha Kulkarni',
    role: 'Co-Founder, HealthKartify',
    quote: 'Teczo delivered exactly what we needed. Flexible requirements handling and great value without compromising quality.',
  },
];

export function Testimonials() {
  const marqueeItems = [...testimonials, ...testimonials];

  return (
    <section className="py-12 md:py-16" aria-labelledby="home-testimonials-title">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-8 md:mb-10">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 text-primary border border-primary/20 text-xs font-bold uppercase tracking-wider mb-5">
            Testimonials
          </span>
          <h2 id="home-testimonials-title" className="text-3xl md:text-5xl font-extrabold tracking-tight text-text-base mb-4">
            What our clients say.
          </h2>
          <p className="text-text-muted text-base md:text-lg">
            Real feedback from teams that needed practical execution, not just promises.
          </p>
        </div>

        <div className="marquee-wrapper" aria-label="Client testimonials marquee">
          <motion.div
            className="marquee-content"
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
          >
            {marqueeItems.map((item, index) => (
              <article key={`${item.name}-${index}`} className="testimonial-card">
                <p className="text-text-base text-base leading-relaxed mb-6">“{item.quote}”</p>
                <div>
                  <h3 className="font-bold text-text-base">{item.name}</h3>
                  <p className="text-sm text-text-muted">{item.role}</p>
                </div>
              </article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
