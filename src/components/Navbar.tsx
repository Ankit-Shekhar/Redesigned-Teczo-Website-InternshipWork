import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Sun, Moon, Menu, X, Calendar } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { motion, AnimatePresence } from 'framer-motion';

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Impact', path: '/impact' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      {/* Navbar Container */}
      <div className="fixed top-4 left-0 w-full z-40 px-4 flex justify-center">
        <nav className="w-full max-w-6xl glass-nav rounded-full px-6 py-3 flex justify-between items-center">
          {/* Brand Logo */}
          <Link to="/" className="block font-bold text-2xl tracking-tight text-text-base hover:opacity-95 transition-opacity">
            Teczo<span className="text-primary">.</span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `transition-colors font-medium text-sm ${
                    isActive ? 'text-primary' : 'text-slate-500 dark:text-slate-400 hover:text-primary'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}

            {/* Dark/Light Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-500 dark:text-slate-400"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Sun size={18} className="text-amber-400" /> : <Moon size={18} />}
            </button>

            {/* Book a Call CTA */}
            <Link
              to="/contact"
              className="px-5 py-2.5 bg-dark dark:bg-white text-white dark:text-dark rounded-full hover:bg-primary dark:hover:bg-primary dark:hover:text-white transition-all shadow-md text-sm font-semibold flex items-center gap-2 group"
            >
              <Calendar size={14} className="transition-transform group-hover:scale-110" />
              Book a Call
            </Link>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex md:hidden items-center gap-3">
            {/* Theme Toggle for Mobile */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-500 dark:text-slate-400"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Sun size={18} className="text-amber-400" /> : <Moon size={18} />}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="text-2xl text-text-base p-1 focus:outline-none"
              aria-label="Open Menu"
            >
              <Menu size={24} />
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-white/95 dark:bg-[#0b0f19]/95 backdrop-blur-md flex flex-col items-center justify-center space-y-8"
          >
            {/* Close Button */}
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-6 right-6 p-2 text-text-base focus:outline-none"
              aria-label="Close Menu"
            >
              <X size={28} />
            </button>

            {/* Nav Links */}
            {navLinks.map((link, idx) => (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
              >
                <NavLink
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `text-2xl font-bold transition-colors ${
                      isActive ? 'text-primary' : 'text-slate-700 dark:text-slate-300 hover:text-primary'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              </motion.div>
            ))}

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: navLinks.length * 0.05 }}
            >
              <Link
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="px-8 py-3 bg-primary text-white rounded-full text-xl font-bold shadow-lg block text-center hover:scale-105 transition-transform"
              >
                Book a Call
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
