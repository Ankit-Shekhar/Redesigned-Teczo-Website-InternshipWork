import { ArrowUpRight, Star } from 'lucide-react';
import { SEO } from '../components/SEO';
import { SpotlightCard } from '../components/ui/SpotlightCard';


interface Testimonial {
  name: string;
  role: string;
  company: string;
  initial: string;
  color: string;
  text: string;
}

export function Impact() {
  const stats = [
    { value: '100+', label: 'Projects Delivered' },
    { value: '99%', label: 'Client Retention' },
    { value: '5+', label: 'Countries Served' },
  ];

  const testimonials: Testimonial[] = [
    {
      name: 'Rakesh Nair',
      role: 'Founder',
      company: 'FleetOps Logistics',
      initial: 'R',
      color: 'bg-emerald-500/10 text-primary',
      text: '"We approached Teczo for a custom web application, and the turnaround time was surprisingly fast. Their team understood our requirements clearly and delivered a clean, scalable solution. Communication was consistent throughout."',
    },
    {
      name: 'Priya Sharma',
      role: 'Operations Manager',
      company: 'EduBridge Solutions',
      initial: 'P',
      color: 'bg-blue-500/10 text-blue-500',
      text: '"Before working with Teczo, we struggled with managing our internal processes digitally. Their team built a system tailored to our workflow, and it has significantly reduced manual work. The support even after delivery has been impressive."',
    },
    {
      name: 'Arvind Subramanian',
      role: 'CTO',
      company: 'FinEdge Technologies',
      initial: 'A',
      color: 'bg-slate-500/10 text-slate-500',
      text: '"Teczo’s technical expertise stood out from day one. They didn’t just develop what we asked—they suggested improvements that made the platform more efficient. The final product was stable, fast, and user-friendly."',
    },
    {
      name: 'Nikhil Verma',
      role: 'Director',
      company: 'Verma Retail Pvt Ltd',
      initial: 'N',
      color: 'bg-emerald-500/10 text-primary',
      text: '"What we liked most about Teczo is their long-term approach. They are not just a one-time service provider but a reliable tech partner. Even after project completion, they are responsive and proactive."',
    },
    {
      name: 'Sneha Kulkarni',
      role: 'Co-Founder',
      company: 'HealthKartify',
      initial: 'S',
      color: 'bg-blue-500/10 text-blue-500',
      text: '"As a growing business, we needed a cost-effective yet professional solution. Teczo delivered exactly that. Their team was flexible with our requirements and provided great value without compromising quality."',
    },
  ];

  // Double testimonials array to create infinite scrolling marquee loop
  const marqueeItems = [...testimonials, ...testimonials];

  const featuredWorks = [
    {
      title: 'FleetOps Logistics Engine',
      category: 'SaaS Platform',
      desc: 'A complete fleet tracking and routing engine. Integrates real-time geofencing APIs, automated dispatching, and live dashboard metrics.',
      tags: ['React', 'Node.js', 'Google Maps API', 'AWS'],
    },
    {
      title: 'EduBridge Portal',
      category: 'LMS Platform',
      desc: 'Custom learning management software built for internal staff training. Automates curriculum allocation, video parsing, and completion rewards.',
      tags: ['TypeScript', 'Tailwind', 'PostgreSQL', 'Docker'],
    },
    {
      title: 'FinEdge Integration Suite',
      category: 'Banking API',
      desc: 'Secure transactional pipeline linking bank API ledgers with corporate accounting. Fully compliant logging, encryption, and status warnings.',
      tags: ['Express', 'NextJS', 'Redis', 'OAuth2'],
    },
    {
      title: 'Smart Tools Pro & Breakify',
      category: 'Mobile Apps',
      desc: 'Android and iOS utility applications downloaded by thousands. Includes smart unit conversions, workspace breaks, and routine alerts.',
      tags: ['React Native', 'SQLite', 'App Store Publish'],
    },
  ];

  return (
    <>
      <SEO
        title="Our Impact, Achievements, and Reviews"
        description="See the results we deliver. Discover our 100+ completed projects, read verified client testimonials, and review our SaaS case studies."
        path="/impact"
      />

      <div className="relative pt-12 md:pt-16 pb-20">
        
        {/* Achievements stats header */}
        <div className="container mx-auto px-6 max-w-7xl relative z-10 text-center mb-16">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 text-primary border border-primary/20 text-xs font-bold uppercase tracking-wider mb-6">
            Our Achievements
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-10 tracking-tight">
            Don't take our word for it.
          </h1>

          {/* Curved Stats Arc Container */}
          <div className="w-full max-w-5xl mx-auto relative h-[360px] md:h-[320px] rounded-2xl overflow-hidden border border-border-base bg-card-base/30 backdrop-blur-sm shadow-sm py-10">
            
            {/* SVG Background Curve */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none opacity-20 dark:opacity-40"
              preserveAspectRatio="none"
              viewBox="0 0 1000 320"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <radialGradient id="bowlGlow" cx="50%" cy="100%" r="70%">
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0.3" />
                  <stop offset="70%" stopColor="#1e40af" stopOpacity="0.05" />
                  <stop offset="100%" stopColor="#0b0f19" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="curveFade" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#cbd5e1" stopOpacity="0" />
                  <stop offset="15%" stopColor="#10b981" stopOpacity="0.8" />
                  <stop offset="85%" stopColor="#10b981" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#cbd5e1" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M 0 200 Q 500 310 1000 200 L 1000 320 L 0 320 Z" fill="url(#bowlGlow)" />
              <path d="M -20 120 Q 500 290 1020 120" stroke="url(#curveFade)" strokeWidth="2.5" fill="none" />
              <path d="M -20 160 Q 500 300 1020 160" stroke="url(#curveFade)" strokeWidth="1.5" strokeDasharray="6" fill="none" />
            </svg>

            {/* Stats list */}
            <div className="absolute inset-0 flex flex-col sm:flex-row justify-between items-center sm:items-end pb-12 px-6 sm:px-16 md:px-24 gap-6 sm:gap-0">
              {stats.map((s, idx) => (
                <div key={idx} className="text-center">
                  <span className="text-5xl md:text-6xl font-extrabold text-slate-900 dark:text-white block mb-1">
                    {s.value}
                  </span>
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                    {s.label}
                  </span>
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* Featured Case Studies / Works */}
        <div className="container mx-auto px-6 max-w-6xl mt-24 mb-32">
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight text-center mb-16">
            Featured Products Built
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredWorks.map((w, idx) => (
              <SpotlightCard key={idx} className="p-8 rounded-[1.5rem] flex flex-col justify-between h-full group">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-primary uppercase tracking-widest">{w.category}</span>
                    <ArrowUpRight size={18} className="text-slate-400 group-hover:text-primary transition-colors group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight leading-snug">
                    {w.title}
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                    {w.desc}
                  </p>
                </div>
                
                {/* Tech tags */}
                <div className="flex flex-wrap gap-2 mt-6">
                  {w.tags.map((t) => (
                    <span key={t} className="px-2.5 py-1 rounded-md bg-bg-base border border-border-base text-xs font-medium text-slate-600 dark:text-slate-400">
                      {t}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>

        {/* Testimonials Marquee */}
        <div className="relative bg-card-base/40 border-y border-border-base py-24 overflow-hidden">
          <div className="container mx-auto px-6 text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              What Our Clients Say
            </h2>
          </div>

          <div className="marquee-wrapper">
            <div className="marquee-content">
              {marqueeItems.map((t, idx) => (
                <div key={idx} className="testimonial-card">
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl ${t.color}`}>
                      {t.initial}
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white leading-tight">{t.name}</p>
                      <p className="text-xs text-slate-400 font-medium">{t.role}, {t.company}</p>
                    </div>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed italic">
                    {t.text}
                  </p>
                  
                  {/* Visual Star Rating */}
                  <div className="flex gap-0.5 mt-4 text-amber-500">
                    {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </>
  );
}
