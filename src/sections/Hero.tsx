import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring' as const, damping: 15, stiffness: 90 },
    },
  };

  return (
    <section className="relative overflow-hidden min-h-[90vh]" aria-labelledby="home-hero-title">
      <div className="absolute inset-0 pointer-events-none z-0 flex justify-center items-center">
        <div className="absolute w-[600px] h-[400px] bg-primary/5 dark:bg-primary/10 blur-[130px] rounded-full" />
        <div className="absolute w-[400px] h-[400px] bg-secondary/5 dark:bg-secondary/10 blur-[100px] rounded-full translate-x-20 -translate-y-10" />
        <div
          className="absolute inset-0 opacity-[0.25] dark:opacity-[0.4]"
          style={{
            backgroundImage: `
              linear-gradient(var(--border-base) 1px, transparent 1px),
              linear-gradient(90deg, var(--border-base) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
            maskImage: 'radial-gradient(ellipse 70% 70% at 50% 50%, black 30%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 70% 70% at 50% 50%, black 30%, transparent 100%)',
          }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10 max-w-5xl text-center pt-10 md:pt-16 pb-20">
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="flex flex-col items-center justify-center">
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border-base bg-card-base/85 backdrop-blur-md text-text-muted font-medium text-xs tracking-wide uppercase mb-8 shadow-sm"
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Enterprise Grade Software
          </motion.div>

          <motion.h1
            id="home-hero-title"
            variants={itemVariants}
            className="text-4xl md:text-6xl lg:text-[4.5rem] font-extrabold mb-6 tracking-tight leading-[1.1] text-text-base max-w-4xl mx-auto"
          >
            We build and scale SaaS products{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-emerald-500 to-emerald-700 dark:from-white dark:via-emerald-300 dark:to-primary">
              — from idea to launch.
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-text-muted mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            Custom software, AI automation, and integrations that help your business grow faster. Mysuru's tech execution partners.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col items-center w-full">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
              <Link
                to="/contact"
                className="group relative px-8 py-4 bg-primary text-white rounded-full font-semibold transition-all hover:bg-primary-dark shadow-[0_8px_20px_rgba(16,185,129,0.25)] hover:shadow-[0_8px_30px_rgba(16,185,129,0.45)] hover:-translate-y-0.5 text-base w-full sm:w-auto overflow-hidden flex justify-center items-center gap-2"
              >
                <span>Schedule a Consultation</span>
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                to="/services"
                className="px-8 py-4 bg-card-base/90 backdrop-blur-sm text-text-base rounded-full font-semibold transition-all hover:bg-card-base border border-border-base shadow-sm hover:shadow-md text-base w-full sm:w-auto text-center"
              >
                Explore Our Work
              </Link>
            </div>

            <p className="text-xs text-text-muted font-medium tracking-wide mt-8">
              Let’s discuss your product, goals, and next steps.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
