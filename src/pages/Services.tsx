import { useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Rocket, Bolt, ShoppingCart, Brain, Wrench, CheckCircle } from 'lucide-react';
import { SEO } from '../components/SEO';
import { Link } from 'react-router-dom';

interface ServiceItem {
  id: string;
  icon: React.ReactNode;
  title: string;
  shortDesc: string;
  capabilities: string[];
  themeColor: 'primary' | 'secondary';
}

export function Services() {
  const [flippedCardId, setFlippedCardId] = useState<string | null>(null);

  const services: ServiceItem[] = [
    {
      id: 'saas',
      icon: <Rocket size={26} />,
      title: 'SaaS Product Development',
      shortDesc: 'We build scalable, high-performance SaaS platforms from idea to launch and beyond.',
      capabilities: [
        'MVP Development',
        'Multi-tenant Architecture',
        'API Integrations',
        'Cloud Infrastructure & DevOps'
      ],
      themeColor: 'primary'
    },
    {
      id: 'ai',
      icon: <Bolt size={26} />,
      title: 'AI Automation & Intelligence',
      shortDesc: 'Unlock operational efficiency with custom GPT tools, automated CRM, and data pipelines.',
      capabilities: [
        'Custom GPT-Powered Tools',
        'Workflow Automation',
        'CRM Automation Integration',
        'AI Data Processing (OCR & Speech)'
      ],
      themeColor: 'secondary'
    },
    {
      id: 'ecommerce',
      icon: <ShoppingCart size={26} />,
      title: 'E-commerce Engineering',
      shortDesc: 'Robust e-commerce engineering tailored for growth, headless shops, and custom checkout flows.',
      capabilities: [
        'Shopify App Development',
        'Headless Commerce Solutions',
        'Checkout Optimization',
        'Payment Gateway Integrations'
      ],
      themeColor: 'primary'
    },
    {
      id: 'strategy',
      icon: <Brain size={26} />,
      title: 'Product Strategy & Growth',
      shortDesc: 'We go beyond coding—helping you validate requirements, define stacks, and scale cloud resources.',
      capabilities: [
        'Product Discovery & Validation',
        'Tech Stack Consulting',
        'Growth & Scaling Roadmap',
        'Cloud Cost Optimization'
      ],
      themeColor: 'secondary'
    },
    {
      id: 'support',
      icon: <Wrench size={26} />,
      title: 'Ongoing Support & Scaling',
      shortDesc: 'We become your long-term technology partner, maintaining and scaling systems as you grow.',
      capabilities: [
        'Dedicated Development Squads',
        'Monthly System Maintenance',
        'Real-time Performance Monitoring',
        'Infrastructure Scaling'
      ],
      themeColor: 'primary'
    }
  ];

  const handleCardClick = (id: string) => {
    // Only toggle flip state on click if it is a mobile/tablet view
    if (window.innerWidth <= 1024) {
      setFlippedCardId((prev) => (prev === id ? null : id));
    }
  };

  const handleCardKeyDown = (event: KeyboardEvent<HTMLDivElement>, id: string) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleCardClick(id);
    }
  };

  return (
    <>
      <SEO
        title="Our Technical Expertise & SaaS Services"
        description="Discover how we help businesses grow with custom SaaS engineering, CRM workflow automation, headless e-commerce, and long-term support squads."
        path="/services"
      />

      <div className="relative pt-12 md:pt-16 pb-20">
        
        {/* Glowing background highlights */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/5 dark:bg-primary/10 blur-[130px] rounded-full pointer-events-none z-0" />

        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 text-primary border border-primary/20 text-xs font-bold uppercase tracking-wider mb-6">
              Our Capabilities
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-text-base mb-4">
              Our Technical Expertise
            </h1>
            <p className="text-text-muted text-lg">
              Hover on desktop or tap on mobile to explore our capabilities and core integrations.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((s) => {
              const isFlipped = flippedCardId === s.id;
              
              return (
                <div
                  key={s.id}
                  onClick={() => handleCardClick(s.id)}
                  onKeyDown={(event) => handleCardKeyDown(event, s.id)}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isFlipped}
                  aria-label={`Toggle details for ${s.title}`}
                  className="group/flipping-card cursor-pointer [perspective:1000px] h-[420px] w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 rounded-[1.5rem]"
                >
                  <div
                    className={`flip-inner relative h-full w-full rounded-[1.5rem] border border-border-base bg-card-base shadow-sm transition-all duration-700 [transform-style:preserve-3d] ${
                      isFlipped ? 'is-flipped' : 'group-hover/flipping-card:[transform:rotateY(180deg)]'
                    }`}
                  >
                    {/* Front Face */}
                    <div className="absolute inset-0 h-full w-full rounded-[inherit] bg-card-base/95 [transform-style:preserve-3d] [backface-visibility:hidden] [transform:rotateY(0deg)]">
                      <div className="[transform:translateZ(60px)_scale(.95)] h-full w-full flex flex-col justify-between p-8">
                        
                        {/* Icon */}
                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-xl shadow-sm ${
                          s.themeColor === 'primary' 
                            ? 'bg-emerald-500/10 text-primary border border-primary/20' 
                            : 'bg-blue-500/10 text-blue-500 border border-blue-500/20'
                        }`}>
                          {s.icon}
                        </div>

                        {/* Title and Short description */}
                        <div className="my-auto space-y-3">
                          <h3 className="text-2xl font-bold text-text-base tracking-tight leading-snug">
                            {s.title}
                          </h3>
                          <p className="text-text-muted text-sm leading-relaxed">
                            {s.shortDesc}
                          </p>
                        </div>

                        {/* Bottom action indicator */}
                        <div className={`text-sm font-semibold flex items-center gap-2 ${
                          s.themeColor === 'primary' ? 'text-primary' : 'text-blue-500'
                        }`}>
                          Explore Capabilities
                          <span className="text-xs transition-transform group-hover/flipping-card:translate-x-1">→</span>
                        </div>
                      </div>
                    </div>

                    {/* Back Face */}
                    <div className="absolute inset-0 h-full w-full rounded-[inherit] bg-card-base/95 [transform-style:preserve-3d] [backface-visibility:hidden] [transform:rotateY(180deg)]">
                      <div className="[transform:translateZ(60px)_scale(.95)] h-full w-full flex flex-col justify-between p-8 text-left">
                        <div>
                          <h4 className="text-[11px] font-bold uppercase tracking-widest mb-6 text-text-muted border-b border-border-base pb-3">
                            Core Capabilities
                          </h4>
                          <ul className="space-y-3">
                            {s.capabilities.map((c, idx) => (
                              <li key={idx} className="flex items-start gap-3 text-sm text-text-muted">
                                <CheckCircle size={15} className={`mt-0.5 shrink-0 ${
                                  s.themeColor === 'primary' ? 'text-primary' : 'text-blue-500'
                                }`} />
                                <span>{c}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        <Link
                          to="/contact"
                          className="w-full bg-dark dark:bg-white text-white dark:text-dark py-3.5 rounded-xl text-sm font-semibold hover:bg-primary dark:hover:bg-primary dark:hover:text-white transition-colors text-center shadow-sm"
                        >
                          Discuss Project
                        </Link>
                      </div>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </>
  );
}
