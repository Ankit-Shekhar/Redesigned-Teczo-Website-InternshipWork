import { Link } from 'react-router-dom';

export function CTA() {
  return (
    <section className="py-12 md:py-16" aria-labelledby="home-cta-title">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="rounded-[2rem] border border-border-base bg-gradient-to-br from-card-base via-card-base to-primary/5 p-8 md:p-12 shadow-[0_20px_50px_rgba(15,23,42,0.06)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.35)]">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 text-primary border border-primary/20 text-xs font-bold uppercase tracking-wider mb-5">
              Ready to start
            </span>
            <h2 id="home-cta-title" className="text-3xl md:text-5xl font-extrabold tracking-tight text-text-base mb-4">
              Ready to build something reliable?
            </h2>
            <p className="text-text-muted text-base md:text-lg max-w-2xl mb-8 leading-relaxed">
              Let’s discuss your product, goals, and next steps. We’ll map the architecture, scope the delivery path, and move quickly.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-full bg-primary px-7 py-3.5 font-semibold text-white transition-all hover:bg-primary-dark hover:-translate-y-0.5"
              >
                Schedule a Consultation
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center justify-center rounded-full border border-border-base bg-card-base px-7 py-3.5 font-semibold text-text-base transition-colors hover:border-primary hover:text-primary"
              >
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
