import { SEO } from '../components/SEO';
import { Mail, MapPin } from 'lucide-react';
import { SpotlightCard } from '../components/ui/SpotlightCard';

export function Privacy() {
  const sections = [
    {
      num: '01',
      title: 'Information We Collect',
      text: 'We may collect personal information such as your name, email address, phone number, company information, and technical information including IP addresses, browser types, and device configurations. We gather this data directly through forms you submit or via background cookies as you navigate our platform.'
    },
    {
      num: '02',
      title: 'How We Use Your Information',
      text: 'We utilize collected information to maintain our service portals, contact you regarding project requests, analyze system usage patterns, run automated marketing queries, and comply with safety and regulatory standards. Our main purpose is to optimize the digital product delivery cycle.'
    },
    {
      num: '03',
      title: 'Sharing of Information',
      text: 'Teczo Softwares does not rent, trade, or sell your personal details. We share information only with qualified third-party contractors and SaaS infrastructure service providers under confidentiality agreements, or when legally compelled by regulatory audits.'
    },
    {
      num: '04',
      title: 'Data Security Standards',
      text: 'We implement industry-grade encryption frameworks (HTTPS/TLS) and access control parameters to protect your data. While no internet-facing architecture is 100% immune, we conduct regular dependency audits to patch potential security weaknesses.'
    },
    {
      num: '05',
      title: 'Cookies & Tracking',
      text: 'We utilize cookies and local storage tokens to store system parameters, analyze layout clicks, and maintain theme states (such as your chosen light or dark theme preference). You can disable cookies in browser options, though some interactive elements may lose functionality.'
    },
    {
      num: '06',
      title: 'Your Rights',
      text: 'You have full right to request copies of your archived details, request corrections, or request complete deletion of your records. For all data management requests, please submit your inquiries to our support address.'
    }
  ];

  return (
    <>
      <SEO
        title="Privacy Policy"
        description="Privacy policy details and terms for Teczo Softwares client services and data handling."
        path="/privacy"
      />

      <div className="relative pt-12 md:pt-16 pb-20">
        <div className="container mx-auto px-6 max-w-4xl relative z-10">
          
          {/* Header */}
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 text-primary border border-primary/20 text-xs font-bold uppercase tracking-wider mb-6">
              Legal Information
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-4">
              Privacy Policy
            </h1>
            <p className="text-slate-500 dark:text-slate-400 font-medium">
              Last Updated: April 1, 2026
            </p>
          </div>

          {/* Privacy Articles */}
          <div className="space-y-12 text-slate-600 dark:text-slate-400 leading-relaxed">
            <p className="text-lg text-slate-700 dark:text-slate-300">
              Welcome to <span className="font-bold text-slate-900 dark:text-white">Teczo Softwares</span>. We are a software and IT solutions firm. We are committed to protecting your privacy and ensuring that your personal information is handled responsibly and securely.
            </p>

            {sections.map((s) => (
              <div key={s.num} className="space-y-4">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-emerald-500/10 text-primary flex items-center justify-center text-sm font-semibold shrink-0">
                    {s.num}
                  </span>
                  {s.title}
                </h2>
                <p>{s.text}</p>
              </div>
            ))}

            {/* Contact details */}
            <SpotlightCard className="p-8 rounded-2xl border border-border-base bg-card-base mt-12">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Contact Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-emerald-500/10 text-primary flex items-center justify-center shrink-0">
                    <Mail size={16} />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wide block">Email Us</span>
                    <a href="mailto:info@teczosoftwares.com" className="text-sm font-semibold text-slate-800 dark:text-slate-200 hover:text-primary">info@teczosoftwares.com</a>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-emerald-500/10 text-primary flex items-center justify-center shrink-0">
                    <MapPin size={16} />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wide block">Visit Us</span>
                    <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">Mysore, Karnataka, India</span>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </div>

        </div>
      </div>
    </>
  );
}
