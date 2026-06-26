import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Cpu, Cloud, Code, Smartphone, Check } from 'lucide-react';
import { SEO } from '../components/SEO';
import { SpotlightCard } from '../components/ui/SpotlightCard';

export function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');

    try {
      // Simulate API mail sending request
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      setStatus('success');
      setStatusMessage('Request submitted successfully! We will contact you within 24 hours.');
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      setStatus('error');
      setStatusMessage('Something went wrong. Please email us directly at info@teczosoftwares.com.');
    }
  };

  return (
    <>
      <SEO
        title="Contact Us & Book a Consultation"
        description="Ready to scale? Fill out our project form to schedule a call, or contact Teczo Softwares via email or phone. Mysuru, Karnataka."
        path="/contact"
      />

      <div className="relative pt-12 md:pt-16 pb-20">
        <div className="container mx-auto px-6 max-w-6xl relative z-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Left side: Text & Form */}
            <div className="lg:col-span-7 space-y-8">
              <div>
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 text-primary border border-primary/20 text-xs font-bold uppercase tracking-wider mb-6">
                  Get In Touch
                </span>
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight mb-4">
                  Ready to Start Your <br />
                  <span className="text-primary">Digital Transformation?</span>
                </h1>
                <p className="text-slate-500 dark:text-slate-400 text-lg">
                  Let’s discuss how Teczo can help your business scale, automate workflows, and design clean software architectures.
                </p>
              </div>

              {/* Form card */}
              <div className="p-6 md:p-8 rounded-[2rem] border border-border-base bg-card-base shadow-sm">
                
                {status === 'success' ? (
                  <div className="py-8 text-center space-y-4">
                    <div className="w-16 h-16 bg-emerald-500/10 text-primary border border-primary/20 rounded-full flex items-center justify-center mx-auto text-2xl">
                      <Check size={28} />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Message Sent!</h3>
                    <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto">{statusMessage}</p>
                    <button
                      onClick={() => setStatus('idle')}
                      className="px-6 py-2.5 border border-border-base text-sm font-semibold rounded-full hover:bg-bg-base transition-colors mt-4"
                    >
                      Send Another Request
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-400 uppercase tracking-wide">Your Name</label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Rakesh Nair"
                          required
                          className="w-full bg-bg-base border border-border-base rounded-xl px-5 py-4 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-sm"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-400 uppercase tracking-wide">Email Address</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="rakesh@company.com"
                          required
                          className="w-full bg-bg-base border border-border-base rounded-xl px-5 py-4 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-sm"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-wide">Tell us about your project</label>
                      <textarea
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Describe your goals, tech stack preferences, and timelines..."
                        required
                        className="w-full bg-bg-base border border-border-base rounded-xl px-5 py-4 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors resize-none text-sm"
                      />
                    </div>

                    {status === 'error' && (
                      <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-xs font-semibold">
                        {statusMessage}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="bg-primary hover:bg-primary-dark text-white font-bold py-4 px-8 rounded-full transition-all shadow-md hover:shadow-lg disabled:opacity-70 w-full md:w-auto flex items-center justify-center gap-2 text-sm"
                    >
                      {status === 'submitting' ? (
                        <span>Sending Request...</span>
                      ) : (
                        <>
                          <span>Submit Request</span>
                          <Send size={14} />
                        </>
                      )}
                    </button>
                  </form>
                )}

              </div>
            </div>

            {/* Right side: Abstract Network Nodes Graphic */}
            <div className="hidden lg:flex lg:col-span-5 justify-center items-center relative h-full">
              
              <div className="relative w-[340px] h-[340px] flex items-center justify-center">
                {/* Center Core Node */}
                <div className="absolute w-24 h-24 bg-gradient-to-br from-primary to-secondary rounded-2xl shadow-[0_0_50px_rgba(16,185,129,0.3)] animate-pulse-glow z-20 flex items-center justify-center border border-white/10 text-white">
                  <Cpu size={36} className="animate-spin" style={{ animationDuration: '8s' }} />
                </div>

                {/* Sub Nodes */}
                {/* Node 1: Code */}
                <div className="absolute top-4 left-10 w-14 h-14 bg-card-base border border-border-base rounded-full flex items-center justify-center animate-floating-slow shadow-sm text-primary z-10">
                  <Code size={20} />
                </div>
                
                {/* Node 2: Cloud */}
                <div className="absolute top-10 right-4 w-16 h-16 bg-card-base border border-border-base rounded-full flex items-center justify-center animate-floating-fast shadow-sm text-secondary z-10" style={{ animationDelay: '1s' }}>
                  <Cloud size={24} />
                </div>

                {/* Node 3: Mobile */}
                <div className="absolute bottom-10 right-10 w-12 h-12 bg-card-base border border-border-base rounded-full flex items-center justify-center animate-floating-slow shadow-sm text-primary z-10" style={{ animationDelay: '2s' }}>
                  <Smartphone size={18} />
                </div>

                {/* Node 4: AI Robot */}
                <div className="absolute bottom-4 left-6 w-16 h-16 bg-card-base border border-border-base rounded-full flex items-center justify-center animate-floating-fast shadow-sm text-secondary z-10" style={{ animationDelay: '3s' }}>
                  <Cpu size={24} className="text-secondary" />
                </div>

                {/* SVGs connecting lines */}
                <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none stroke-slate-400 dark:stroke-slate-600" viewBox="0 0 340 340">
                  <line x1="170" y1="170" x2="80" y2="50" strokeWidth="2" strokeDasharray="5" />
                  <line x1="170" y1="170" x2="270" y2="80" strokeWidth="2" strokeDasharray="5" />
                  <line x1="170" y1="170" x2="270" y2="280" strokeWidth="2" strokeDasharray="5" />
                  <line x1="170" y1="170" x2="90" y2="280" strokeWidth="2" strokeDasharray="5" />
                </svg>
              </div>

            </div>

          </div>

          {/* Location details card row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24">
            <SpotlightCard className="p-6 rounded-2xl flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-primary/20 text-primary flex items-center justify-center shrink-0">
                <Mail size={20} />
              </div>
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wide block">Email Us</span>
                <a href="mailto:info@teczosoftwares.com" className="text-sm font-semibold text-slate-800 dark:text-slate-200 hover:text-primary">info@teczosoftwares.com</a>
              </div>
            </SpotlightCard>
            <SpotlightCard className="p-6 rounded-2xl flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-primary/20 text-primary flex items-center justify-center shrink-0">
                <Phone size={20} />
              </div>
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wide block">Call Us</span>
                <a href="tel:+917337692174" className="text-sm font-semibold text-slate-800 dark:text-slate-200 hover:text-primary">+91 7337692174</a>
              </div>
            </SpotlightCard>
            <SpotlightCard className="p-6 rounded-2xl flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-primary/20 text-primary flex items-center justify-center shrink-0">
                <MapPin size={20} />
              </div>
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wide block">Location</span>
                <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">Mysore, Karnataka, India</span>
              </div>
            </SpotlightCard>
          </div>

        </div>
      </div>
    </>
  );
}
