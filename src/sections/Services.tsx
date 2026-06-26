import { Link } from 'react-router-dom';
import { Code, Cpu, Database, LayoutTemplate, Shield, Zap } from 'lucide-react';
import { SpotlightCard } from '../components/ui/SpotlightCard';

export function Services() {
  const dashboardFeatures = [
    { icon: <Cpu className="text-primary" size={24} />, title: 'Core Automation', desc: 'Custom workflows and automated CRM processing.' },
    { icon: <Database className="text-secondary" size={24} />, title: 'Scalable Databases', desc: 'Secure, multi-tenant databases built to handle growth.' },
    { icon: <Shield className="text-primary" size={24} />, title: 'Enterprise Grade', desc: 'Top-tier architecture and strict security controls.' },
  ];

  return (
    <section className="py-12 md:py-16" aria-labelledby="home-services-title">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 text-primary border border-primary/20 text-xs font-bold uppercase tracking-wider mb-5">
            Our Capabilities
          </span>
          <h2 id="home-services-title" className="text-3xl md:text-5xl font-extrabold tracking-tight text-text-base mb-4">
            Our Technical Expertise
          </h2>
          <p className="text-text-muted text-base md:text-lg">
            A focused delivery model across product engineering, automation, and scalable web platforms.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 relative border border-border-base bg-card-base/95 rounded-[2rem] shadow-[0_20px_50px_rgba(15,23,42,0.06)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.35)] overflow-hidden p-6 md:p-10">
            <div className="flex justify-between items-center pb-6 border-b border-border-base mb-8">
              <div className="flex gap-2" aria-hidden="true">
                <span className="w-3 h-3 rounded-full bg-red-400 block" />
                <span className="w-3 h-3 rounded-full bg-amber-400 block" />
                <span className="w-3 h-3 rounded-full bg-emerald-400 block" />
              </div>
              <div className="px-4 py-1.5 rounded-full bg-bg-base text-xs font-semibold text-text-muted border border-border-base">
                pipeline.teczo.dev
              </div>
              <div className="w-8 h-8 rounded-lg bg-bg-base border border-border-base flex items-center justify-center">
                <Zap size={14} className="text-primary animate-pulse" />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-left">
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-primary border border-primary/20 text-xs font-semibold uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  Built to scale
                </div>
                <h3 className="text-2xl md:text-3xl font-extrabold text-text-base leading-tight">
                  Engineering standards that keep you ahead.
                </h3>
                <p className="text-text-muted text-base leading-relaxed">
                  We write high-performance React frameworks, set up secure multi-tenant SaaS structures on the cloud, and implement AI automation pipelines that eliminate manual operations.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-primary flex items-center justify-center"><Code size={16} /></div>
                    <span className="text-sm font-semibold text-text-base">Clean React TS Stacks</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-primary flex items-center justify-center"><LayoutTemplate size={16} /></div>
                    <span className="text-sm font-semibold text-text-base">Headless Architecture</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-4" aria-label="Capability highlights">
                {dashboardFeatures.map((feature, index) => (
                  <SpotlightCard key={index} className="p-5 rounded-2xl border border-border-base bg-bg-base/60 focus-within:ring-2 focus-within:ring-primary/30">
                    <div className="flex items-start gap-4">
                      <div className="p-2.5 rounded-xl bg-card-base border border-card-border shadow-sm" aria-hidden="true">
                        {feature.icon}
                      </div>
                      <div>
                        <h4 className="font-bold text-text-base text-sm mb-1">{feature.title}</h4>
                        <p className="text-xs text-text-muted leading-normal">{feature.desc}</p>
                      </div>
                    </div>
                  </SpotlightCard>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4 justify-between">
            <SpotlightCard className="p-6 md:p-7 rounded-[1.5rem] border border-border-base bg-card-base/95 shadow-sm">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-primary border border-primary/20 text-xs font-semibold uppercase tracking-wider mb-5">
                SaaS Products
              </div>
              <h3 className="text-xl font-bold text-text-base mb-2">Product systems that ship fast and scale cleanly.</h3>
              <p className="text-sm text-text-muted leading-relaxed">
                Modern React delivery with API-first architecture, performance-minded design, and a maintainable component structure.
              </p>
            </SpotlightCard>

            <SpotlightCard className="p-6 md:p-7 rounded-[1.5rem] border border-border-base bg-card-base/95 shadow-sm">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-600 border border-blue-500/20 text-xs font-semibold uppercase tracking-wider mb-5">
                AI Automation
              </div>
              <h3 className="text-xl font-bold text-text-base mb-2">Operational gains through repeatable automation.</h3>
              <p className="text-sm text-text-muted leading-relaxed">
                CRM workflows, AI-assisted data processing, and integrations that remove repetitive work from your team.
              </p>
            </SpotlightCard>

            <Link
              to="/services"
              className="inline-flex items-center justify-center rounded-full border border-border-base bg-card-base px-6 py-3 text-sm font-semibold text-text-base transition-colors hover:border-primary hover:text-primary"
            >
              View full service breakdown
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
