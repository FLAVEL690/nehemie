import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Building2, Phone, Mail, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import clsx from 'clsx';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { name: 'Accueil', path: '/' },
    { name: 'À Propos', path: '/about' },
    { name: 'Solutions & Services', path: '/services' },
    { name: 'Nos Réalisations', path: '/portfolio' },
    { name: 'Qualité & Normes', path: '/quality' },
    { name: 'Nous Contacter', path: '/contact' },
  ];

  return (
    <header className="fixed top-0 inset-x-0 z-50 transition-all duration-500">
      {/* Top Utility Bar (Desktops only, hides on scroll) */}
      <div 
        className={clsx(
          "bg-slate-950 text-slate-400 text-xs py-2 border-b border-white/5 transition-all duration-500 overflow-hidden hidden md:block",
          isScrolled ? "max-h-0 py-0 border-none" : "max-h-10"
        )}
      >
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <a href="tel:+237676788614" className="flex items-center gap-1.5 hover:text-orange-500 transition-colors">
              <Phone size={12} className="text-orange-500" />
              <span>+237 6 76 78 86 14</span>
            </a>
            <a href="mailto:nehemiehouse@gmail.com" className="flex items-center gap-1.5 hover:text-orange-500 transition-colors">
              <Mail size={12} className="text-orange-500" />
              <span>nehemiehouse@gmail.com</span>
            </a>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <MapPin size={12} className="text-orange-500" />
              <span>Douala, Cameroun</span>
            </span>
          
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div 
        className={clsx(
          'transition-all duration-500 py-4',
          isScrolled 
            ? 'bg-slate-950/85 backdrop-blur-md border-b border-white/5 shadow-2xl py-3' 
            : 'bg-transparent py-5 md:py-6'
        )}
      >
        <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
          
          {/* Corporate Brand Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-orange-600 to-amber-400 rounded-xl blur opacity-40 group-hover:opacity-80 transition-opacity duration-300"></div>
              <div className="relative bg-gradient-to-tr from-slate-900 to-slate-800 text-white p-2.5 rounded-xl border border-white/10 group-hover:border-orange-500/30 transition-colors">
                <Building2 size={24} className="text-orange-500 group-hover:scale-110 transition-transform duration-300" />
              </div>
            </div>
            <div>
              <h1 className="font-heading font-extrabold text-xl leading-none text-white tracking-tight">
                NEHEMIE <span className="text-orange-500 group-hover:text-amber-400 transition-colors">HOUSE</span>
              </h1>
              <p className="text-[9px] uppercase font-bold tracking-widest text-slate-400 mt-1">
                ENGINEERING & CONSTRUCTION
              </p>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={clsx(
                  'text-[13px] uppercase tracking-wider font-semibold transition-all duration-300 relative py-2',
                  location.pathname === link.path 
                    ? 'text-orange-500' 
                    : 'text-slate-300 hover:text-white'
                )}
              >
                {link.name}
                {location.pathname === link.path && (
                  <motion.span 
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            ))}
            
            <Link
              to="/contact"
              className="glow-btn px-6 py-3 bg-gradient-to-r from-orange-600 to-orange-500 text-white text-xs uppercase tracking-wider font-bold rounded-xl transition-all duration-300 hover:scale-[1.03] ml-4 active:scale-95"
            >
              Devis Gratuit
            </Link>
          </nav>

          {/* Mobile Nav Toggle */}
          <button
            className="p-2 lg:hidden text-slate-300 hover:text-white focus:outline-none transition-colors rounded-lg hover:bg-white/5 border border-white/5"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer (AnimatePresence) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden absolute top-full left-0 w-full bg-slate-950/95 backdrop-blur-xl border-b border-white/5 shadow-2xl overflow-hidden"
          >
            <nav className="flex flex-col container mx-auto px-4 py-6 gap-2">
              {links.map((link, idx) => (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  key={link.path}
                >
                  <Link
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={clsx(
                      'block px-4 py-3 rounded-xl text-sm font-semibold transition-all uppercase tracking-wider',
                      location.pathname === link.path
                        ? 'bg-orange-500/10 text-orange-500 border border-orange-500/20'
                        : 'text-slate-300 hover:text-white hover:bg-white/5'
                    )}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: links.length * 0.05 }}
                className="pt-4 mt-2 border-t border-white/5 px-2 flex flex-col gap-4"
              >
                <div className="flex flex-col gap-2.5 text-xs text-slate-400 px-2">
                  <a href="tel:+237676788614" className="flex items-center gap-2">
                    <Phone size={14} className="text-orange-500" />
                    <span>+237 6 76 78 86 14</span>
                  </a>
                  <a href="mailto:nehemiehouse@gmail.com" className="flex items-center gap-2">
                    <Mail size={14} className="text-orange-500" />
                    <span>nehemiehouse@gmail.com</span>
                  </a>
                </div>
                
                <Link
                  to="/contact"
                  onClick={() => setIsOpen(false)}
                  className="block w-full text-center py-3.5 bg-gradient-to-r from-orange-600 to-orange-500 text-white text-xs uppercase tracking-wider font-bold rounded-xl"
                >
                  Demander un Devis Gratuit
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
