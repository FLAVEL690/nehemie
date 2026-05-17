import { Link } from 'react-router-dom';
import { Building2, Mail, Phone, MapPin, Facebook, Linkedin, ArrowRight, ShieldCheck } from 'lucide-react';
import React, { useState } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');
  
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Merci ! L'adresse ${email} a bien été abonnée à nos bulletins d'actualités chantiers.`);
    setEmail('');
  };

  return (
    <footer className="bg-slate-950 text-slate-400 pt-20 pb-8 border-t border-white/5 relative overflow-hidden">
      {/* Decorative backdrop glow */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-orange-600/5 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        
        {/* Top Section: Newsletter and Direct contact info */}
        <div className="grid lg:grid-cols-3 gap-8 pb-16 border-b border-white/5 items-center">
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-heading font-bold text-white mb-2">Restez informé de nos projets</h3>
            <p className="text-sm text-slate-400">
              Abonnez-vous à notre newsletter pour suivre l'actualité de nos grands chantiers et obtenir des conseils de nos ingénieurs sur la construction au Cameroun.
            </p>
          </div>
          <form onSubmit={handleNewsletterSubmit} className="flex gap-2 w-full max-w-md">
            <input 
              required
              type="email" 
              placeholder="Votre adresse email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 text-white w-full transition-all"
            />
            <button 
              type="submit" 
              className="bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-500 hover:to-orange-400 text-white px-5 py-3 rounded-xl text-xs uppercase tracking-wider font-bold transition-all shrink-0 hover:shadow-lg hover:shadow-orange-500/20"
            >
              S'abonner
            </button>
          </form>
        </div>

        {/* Middle Section: Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 py-16">
          
          {/* Logo & Corporate Identity */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="bg-gradient-to-tr from-orange-600 to-amber-500 p-2.5 rounded-xl text-white">
                <Building2 size={22} />
              </div>
              <div>
                <span className="font-heading font-extrabold text-lg text-white leading-none block">
                  NEHEMIE <span className="text-orange-500">HOUSE</span>
                </span>
                <span className="text-[8px] uppercase font-bold tracking-widest text-slate-500 block mt-1">
                  Engineering & Construction
                </span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              Cabinet d'ingénierie et entreprise générale de construction au Cameroun. Pionnier dans la sécurisation structurelle des ouvrages en zones humides et marécageuses.
            </p>
            
            {/* Social Bridges */}
            <div className="flex items-center gap-3">
              <a href="#" className="w-10 h-10 rounded-xl bg-slate-900 border border-white/5 flex items-center justify-center text-slate-400 hover:bg-orange-600 hover:text-white hover:border-orange-500 transition-all duration-300">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-xl bg-slate-900 border border-white/5 flex items-center justify-center text-slate-400 hover:bg-orange-600 hover:text-white hover:border-orange-500 transition-all duration-300">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* Quick Navigation links */}
          <div>
            <h4 className="text-white font-heading font-bold text-sm uppercase tracking-wider mb-6">Entreprise</h4>
            <ul className="space-y-3.5">
              {[
                { name: 'Accueil', path: '/' },
                { name: 'Notre Vision', path: '/about' },
                { name: 'Secteurs d\'Activité', path: '/services' },
                { name: 'Nos Réalisations', path: '/portfolio' },
                { name: 'Normes de Construction', path: '/quality' },
                { name: 'Formulaire de Contact', path: '/contact' },
              ].map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-sm text-slate-400 hover:text-orange-500 flex items-center gap-2 transition-colors">
                    <ArrowRight size={12} className="text-orange-500/60" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Divisions Services */}
          <div>
            <h4 className="text-white font-heading font-bold text-sm uppercase tracking-wider mb-6">Nos Domaines</h4>
            <ul className="space-y-3.5 text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-orange-500"></span>
                <span>Résidentiel Individuel de Luxe</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-orange-500"></span>
                <span>Immeubles de Bureaux (R+X)</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-orange-500"></span>
                <span>Fondations Profondes & Spéciales</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-orange-500"></span>
                <span>Expertise Géotechnique & Sols</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-orange-500"></span>
                <span>Surélévation, Agrandissement & Rénovation</span>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-white font-heading font-bold text-sm uppercase tracking-wider mb-6">Siège Social</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-orange-500 shrink-0 mt-0.5" />
                <span className="text-sm leading-relaxed text-slate-400">
                  Douala, Cameroun<br />
                  Quartier Bonamoussadi
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-orange-500 shrink-0" />
                <a href="tel:+237676788614" className="text-sm text-slate-400 hover:text-white transition-colors">+237 6 76 78 86 14</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-orange-500 shrink-0" />
                <a href="mailto:nehemiehouse@gmail.com" className="text-sm text-slate-400 hover:text-white transition-colors">nehemiehouse@gmail.com</a>
              </li>
              <li className="flex items-center gap-2.5 pt-2 text-xs text-orange-500 font-bold border-t border-white/5">
                <ShieldCheck size={16} />
                <span>Normes ISO & Eurocodes Respectés</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Section: Legal Indices */}
        <div className="border-t border-white/5 pt-8 flex flex-col lg:flex-row items-center justify-between text-xs text-slate-500 gap-6">
          <div className="flex flex-wrap items-center gap-y-2 gap-x-6 justify-center lg:justify-start">
            <p>© {new Date().getFullYear()} Nehemie House. Tous droits réservés.</p>
            <span className="hidden md:inline text-slate-800">|</span>
            <p>NUI : M052317826194A</p>
            <span className="hidden md:inline text-slate-800">|</span>
            <p>RC / DLA / 2026 / B / 185</p>
          </div>
          <div className="flex gap-6">
            <Link to="#" className="hover:text-slate-300 transition-colors">Mentions Légales</Link>
            <Link to="#" className="hover:text-slate-300 transition-colors">Politique de Confidentialité</Link>
            <Link to="#" className="hover:text-slate-300 transition-colors">Conditions Générales (CGV)</Link>
          </div>
        </div>
        
      </div>
    </footer>
  );
}
