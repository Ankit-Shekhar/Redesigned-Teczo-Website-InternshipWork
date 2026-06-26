import { Link } from 'react-router-dom';
import { Mail, Phone } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark text-slate-400 pt-20 pb-12 rounded-t-[3rem] relative overflow-hidden border-t border-slate-800">
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        
        {/* Upper footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-16">
          <div className="md:col-span-6 space-y-4">
            <span className="text-2xl font-bold text-white tracking-tight">
              Teczo<span className="text-primary">.</span>
            </span>
            <p className="text-sm max-w-sm text-slate-400">
               Mysuru's focused tech execution company. We turn bold ideas into high-performing, scalable SaaS platforms and automated digital solutions.
            </p>
          </div>
          
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link to="/services" className="hover:text-primary transition-colors">Services</Link></li>
              <li><Link to="/impact" className="hover:text-primary transition-colors">Client Impact</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors">Hire Us</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-primary transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        {/* Lower footer row */}
        <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center gap-6 text-xs">
          <div>
            <span>© {currentYear} Teczo Softwares. All rights reserved.</span>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 md:gap-8 items-center text-sm">
            <a
              href="mailto:info@teczosoftwares.com"
              className="hover:text-white transition-colors flex items-center gap-2"
            >
              <Mail size={14} className="text-primary" />
              info@teczosoftwares.com
            </a>
            <a
              href="tel:+917337692174"
              className="hover:text-white transition-colors flex items-center gap-2"
            >
              <Phone size={14} className="text-primary" />
              +91 7337692174
            </a>
            
            {/* Social handles */}
            <div className="flex gap-4 sm:ml-4">
              <a
                href="https://www.linkedin.com/company/teczo-softwares/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-white transition-colors p-1"
                aria-label="LinkedIn"
              >
                <span className="inline-flex h-[18px] min-w-[18px] items-center justify-center rounded border border-slate-500 px-1 text-[10px] font-bold leading-none">in</span>
              </a>
              <a
                href="https://www.instagram.com/teczosoftwares_official?igsh=bjQ4NjFlcmU0NXhy&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-white transition-colors p-1"
                aria-label="Instagram"
              >
                <span className="inline-flex h-[18px] min-w-[18px] items-center justify-center rounded border border-slate-500 px-1 text-[10px] font-bold leading-none">ig</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
