import { motion } from 'framer-motion';
import { Target, Award, ShieldCheck, HeartHandshake } from 'lucide-react';
import { SEO } from '../components/SEO';
import { SpotlightCard } from '../components/ui/SpotlightCard';

export function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring' as const, damping: 15 },
    },
  };

  const coreValues = [
    {
      icon: <Target className="text-primary" size={28} />,
      title: 'Obsessed with Execution',
      desc: 'Ideas are easy. We focus 100% on execution—delivering clean code and production-ready architecture that works.',
    },
    {
      icon: <Award className="text-secondary" size={28} />,
      title: 'Start-Up DNA',
      desc: 'We are built for builders. We understand the need for fast iterations, market validation, and pivot flexibility.',
    },
    {
      icon: <ShieldCheck className="text-primary" size={28} />,
      title: 'Uncompromised Quality',
      desc: 'Rigorous testing and strict architectural standards ensure your SaaS runs smooth under heavy workload conditions.',
    },
    {
      icon: <HeartHandshake className="text-secondary" size={28} />,
      title: 'Long-Term Partnership',
      desc: 'We do not drop projects. We support startups as their dedicated outsourced CTO or long-term tech expansion partners.',
    },
  ];

  return (
    <>
      <SEO
        title="About Our Tech Execution Company"
        description="Learn how Teczo Softwares helps founders and SaaS companies build scalable digital products, secure cloud infrastructure, and robust automated platforms."
        path="/about"
      />

      <div className="relative pt-12 md:pt-16 pb-20">
        <div className="container mx-auto px-6 max-w-6xl relative z-10">
          
          {/* Main header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 text-primary border border-primary/20 text-xs font-bold uppercase tracking-wider mb-6">
              About Us
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-text-base leading-tight">
              We are Mysuru's focused <span className="text-primary">tech execution</span> company.
            </h1>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
          >
            {/* Left Content Column */}
            <motion.div variants={itemVariants} className="lg:col-span-7 space-y-6 text-lg text-text-muted">
              <p className="font-semibold text-text-base text-xl leading-relaxed">
                Teczo Softwares is not just another development agency chasing random contracts. We are built for founders who want high-performance execution.
              </p>
              <p className="leading-relaxed">
                We work with startups, founders, and growing businesses that need more than just coding monkeys. We act as strategic partners—designing system architectures that are fast, cost-effective, and engineered to support thousands of concurrent users.
              </p>
              <p className="leading-relaxed">
                From headless e-commerce web applications to CRM automation scripts and custom AI solutions, our workflow is simple: understand the core problem, draft the target architecture, build it quickly, and guarantee it works reliably in production.
              </p>
            </motion.div>

            {/* Right Cards Column */}
            <motion.div variants={itemVariants} className="lg:col-span-5 space-y-6">
              
              {/* Card 1: Quote */}
              <div className="p-8 rounded-[1.5rem] bg-card-base/95 border border-border-base relative overflow-hidden group shadow-[0_10px_30px_rgba(15,23,42,0.06)]">
                <div className="absolute -top-4 -right-4 opacity-5 pointer-events-none text-primary">
                  <svg width="150" height="150" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M11 11V19H3V11H6.5C6.5 8 5 6.5 3 6.5V3C7 3 11 6 11 11ZM21 11V19H13V11H16.5C16.5 8 15 6.5 13 6.5V3C7 3 11 6 11 11Z" />
                  </svg>
                </div>
                <h3 className="text-lg md:text-xl font-bold text-text-base mb-6 italic leading-relaxed relative z-10 pr-2">
                  "We don't overpromise. We don't disappear mid-project. And we don't ship half-baked products."
                </h3>
                <div className="w-12 h-1 bg-primary rounded-full relative z-10" />
              </div>

              {/* Card 2: Mission */}
              <SpotlightCard className="p-8 rounded-[1.5rem]">
                <div className="w-12 h-12 rounded-[1rem] bg-emerald-500/10 text-primary flex items-center justify-center text-xl mb-6 shadow-sm">
                  ⚡
                </div>
                <h3 className="text-xl font-bold text-text-base tracking-tight mb-2">
                  At Teczo, execution is everything.
                </h3>
                <p className="text-text-muted text-sm leading-relaxed">
                  Ideas are inexpensive. The differentiator is execution—building software that stands up under stress and supports real business goals.
                </p>
              </SpotlightCard>

            </motion.div>
          </motion.div>

          {/* Philosophy Grid */}
          <div className="mt-24">
            <h2 className="text-3xl font-extrabold text-text-base tracking-tight text-center mb-16">
              Our Core Principles
            </h2>
            
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              {coreValues.map((v, index) => (
                <motion.div key={index} variants={itemVariants}>
                  <SpotlightCard className="p-8 rounded-[1.5rem] h-full flex gap-6 items-start">
                    <div className="p-3 rounded-xl bg-card-base border border-card-border shadow-sm shrink-0">
                      {v.icon}
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-xl font-bold text-text-base tracking-tight">{v.title}</h3>
                      <p className="text-text-muted text-sm leading-relaxed">{v.desc}</p>
                    </div>
                  </SpotlightCard>
                </motion.div>
              ))}
            </motion.div>
          </div>

        </div>
      </div>
    </>
  );
}
