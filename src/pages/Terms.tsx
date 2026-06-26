import { SEO } from '../components/SEO';
import { Mail, MapPin } from 'lucide-react';
import { SpotlightCard } from '../components/ui/SpotlightCard';

export function Terms() {
  const sections = [
    {
      num: '01',
      title: 'Engagement & Terms',
      text: 'By browsing our site or requesting project discovery consultation services, you agree to comply with our general service engagement guidelines. All development cycles, deliverables, and service scopes will be detailed in separate, signed Statement of Work (SOW) documents.'
    },
    {
      num: '02',
      title: 'Intellectual Property',
      text: 'Unless otherwise stipulated in the client contract, all intellectual property rights, database schemas, and source code written specifically for your customized application will be fully assigned to your firm upon full clearance of all development invoices.'
    },
    {
      num: '03',
      title: 'Billing & Payments',
      text: 'We operate on milestone-based billing. Initial project phases require deposit clearance before commencement. Subsequent milestones will be invoiced upon user acceptance testing (UAT) signoffs. Late payments may result in task suspension.'
    },
    {
      num: '04',
      title: 'No Warranties & Limitation of Liability',
      text: 'While we write software following modern best practices (including strict unit testing), all application code is delivered "as-is". Teczo Softwares is not liable for third-party hosting server downtime, user database losses, or lost company revenues.'
    },
    {
      num: '05',
      title: 'Termination Rules',
      text: 'Either party may terminate a project scope for material breach by providing 30 days written notice. In the event of early termination, all hours logged up to the termination notice date will be invoiced and delivered.'
    }
  ];

  return (
    <>
      <SEO
        title="Terms of Service"
        description="General terms, service guidelines, and engagement clauses for Teczo Softwares development services."
        path="/terms"
      />

      <div className="relative pt-12 md:pt-16 pb-20">
        <div className="container mx-auto px-6 max-w-4xl relative z-10">
          
          {/* Header */}
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 text-primary border border-primary/20 text-xs font-bold uppercase tracking-wider mb-6">
              Legal Information
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-4">
              Terms of Service
            </h1>
            <p className="text-slate-500 dark:text-slate-400 font-medium">
              Last Updated: April 1, 2026
            </p>
          </div>

          {/* Terms Articles */}
          <div className="space-y-12 text-slate-600 dark:text-slate-400 leading-relaxed">
            <p className="text-lg text-slate-700 dark:text-slate-300">
              Please review the general code guidelines and SOW rules of engagement governing the customized software engineering and consulting agreements rendered by <span className="font-bold text-slate-900 dark:text-white">Teczo Softwares</span>.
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

            {/* Contacts details */}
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
