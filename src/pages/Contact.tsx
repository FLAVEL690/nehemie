import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Send, ShieldAlert, Award, MessageSquare } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: 'residentiel',
    budget: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Structure dynamic message for professional WhatsApp receipt
    const projectLabel = {
      residentiel: "Résidentiel (Maison, Villa de Standing)",
      commercial: "Commercial (Bureaux, Entrepôt)",
      'zone-difficile': "Zone Marécageuse (Fondations Spéciales)",
      renovation: "Rénovation / Extension",
      autre: "Autre projet"
    }[formData.projectType as 'residentiel' | 'commercial' | 'zone-difficile' | 'renovation' | 'autre'] || formData.projectType;

    const waMessage = `Bonjour Nehemie House, je souhaite solliciter une expertise technique pour mon projet. Voici mes informations :
- *Nom* : ${formData.name}
- *Téléphone* : ${formData.phone}
- *Email* : ${formData.email}
- *Type de Projet* : ${projectLabel}
- *Budget / Surface estimée* : ${formData.budget || 'Non précisé'}
- *Description du besoin* : ${formData.message}`;

    const waUrl = `https://wa.me/237676788614?text=${encodeURIComponent(waMessage)}`;
    window.open(waUrl, '_blank');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="w-full">
      
      {/* 1. HEADER */}
      <section className="relative bg-slate-950 py-24 md:py-36 overflow-hidden">
        {/* Background Image Banner */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2000&auto=format&fit=crop" 
            alt="Contact Nehemie BTP" 
            className="w-full h-full object-cover object-center opacity-15 mix-blend-luminosity"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 via-slate-950/80 to-slate-950"></div>
        </div>
        <div className="absolute inset-0 bg-grid-pattern opacity-20 z-0"></div>
        <div className="absolute top-1/2 left-1/4 w-[400px] h-[400px] bg-orange-600/10 rounded-full blur-[100px] pointer-events-none z-0"></div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl"
          >
            <span className="text-orange-500 text-xs uppercase tracking-widest font-extrabold block mb-3">Devis & Expertise</span>
            <h1 className="text-4xl md:text-7xl font-heading font-black text-white leading-tight mb-6">
              Bâtissons <span className="text-gradient-orange-gold font-black">Votre Chef-d'Œuvre</span>.
            </h1>
            <p className="text-lg md:text-xl text-slate-300 leading-relaxed max-w-3xl">
              Prêt à lancer vos études de sol ou votre gros œuvre ? Remplissez notre formulaire pour envoyer votre cahier des charges directement à notre DG Technique via WhatsApp.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. FORM & INFO */}
      <section className="py-28 bg-slate-950 border-t border-white/5">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-12 glassmorphism rounded-3xl overflow-hidden border border-white/5 shadow-2xl">
            
            {/* Left Contact Info Cards */}
            <div className="lg:col-span-5 bg-slate-900 p-10 md:p-12 relative overflow-hidden border-r border-white/5 flex flex-col justify-between">
              <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none"></div>
              
              <div className="space-y-10 relative z-10">
                <div>
                  <span className="text-orange-500 text-[10px] uppercase tracking-widest font-extrabold block mb-1">Coordonnées Réseau</span>
                  <h2 className="text-3xl font-heading font-bold text-white mb-6">Nehemie Head Office</h2>
                </div>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center shrink-0 border border-orange-500/20">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-sm text-white mb-1">Siège Principal</h3>
                      <p className="text-xs text-slate-400">Douala, Cameroun (Audits de plans sur rendez-vous technique)</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center shrink-0 border border-orange-500/20">
                      <Phone size={20} />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-sm text-white mb-1">Téléphone Secrétariat</h3>
                      <p className="text-xs text-slate-400">+237 6 76 78 86 14</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center shrink-0 border border-orange-500/20">
                      <Mail size={20} />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-sm text-white mb-1">Adresse Email</h3>
                      <p className="text-xs text-slate-400">nehemiehouse@gmail.com</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center shrink-0 border border-orange-500/20">
                      <Clock size={20} />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-sm text-white mb-1">Heures d'Études</h3>
                      <p className="text-xs text-slate-400">Lundi - Vendredi: 08:00 - 17:30<br/>Samedi: 09:00 - 13:00</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quality assurance footer inside info block */}
              <div className="mt-12 p-5 bg-slate-950 rounded-2xl border border-white/5 space-y-2 relative z-10">
                <span className="text-[9px] uppercase tracking-widest font-extrabold text-orange-500 flex items-center gap-1.5">
                  <ShieldAlert size={12} /> Garantie Décennale
                </span>
                <p className="text-[11px] text-slate-400 leading-normal">
                  Chaque contrat signé s'accompagne d'une assurance décennale officielle couvrant l'intégrité de la structure béton armé.
                </p>
              </div>

            </div>

            {/* Right Form Fields */}
            <div className="lg:col-span-7 p-10 md:p-12">
              <h2 className="text-2xl font-heading font-bold text-white mb-8">Fiche d'Étude de Projet</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Nom Complet *</label>
                    <input required type="text" id="name" name="name" value={formData.name} onChange={handleChange} className="w-full px-4 py-3 bg-slate-950 border border-white/5 rounded-xl text-white focus:outline-none focus:border-orange-500 focus:bg-slate-900 transition-all text-sm" placeholder="ex: Samuel Eto'o" />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Téléphone WhatsApp *</label>
                    <input required type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} className="w-full px-4 py-3 bg-slate-950 border border-white/5 rounded-xl text-white focus:outline-none focus:border-orange-500 focus:bg-slate-900 transition-all text-sm" placeholder="+237 6..." />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Email de Contact *</label>
                    <input required type="email" id="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-4 py-3 bg-slate-950 border border-white/5 rounded-xl text-white focus:outline-none focus:border-orange-500 focus:bg-slate-900 transition-all text-sm" placeholder="jean@exemple.com" />
                  </div>
                  <div>
                    <label htmlFor="projectType" className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Type de Structure</label>
                    <select id="projectType" name="projectType" value={formData.projectType} onChange={handleChange} className="w-full px-4 py-3 bg-slate-950 border border-white/5 rounded-xl text-white focus:outline-none focus:border-orange-500 focus:bg-slate-900 transition-all text-sm appearance-none cursor-pointer">
                      <option value="residentiel">Résidentiel (Maison, Villa)</option>
                      <option value="commercial">Commercial (Bureaux, Entrepôt)</option>
                      <option value="zone-difficile">Zone Marécageuse (Fondation Spéciale)</option>
                      <option value="renovation">Rénovation / Extension R+X</option>
                      <option value="autre">Autre Projet</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="budget" className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Surface estimée / Budget indicatif (Facultatif)</label>
                  <input type="text" id="budget" name="budget" value={formData.budget} onChange={handleChange} className="w-full px-4 py-3 bg-slate-950 border border-white/5 rounded-xl text-white focus:outline-none focus:border-orange-500 focus:bg-slate-900 transition-all text-sm" placeholder="ex: Villa 350 m² habitable" />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Description des Travaux *</label>
                  <textarea required id="message" name="message" value={formData.message} onChange={handleChange} rows={5} className="w-full px-4 py-3 bg-slate-950 border border-white/5 rounded-xl text-white focus:outline-none focus:border-orange-500 focus:bg-slate-900 transition-all text-sm resize-none" placeholder="Décrivez votre projet (Localisation du terrain, nombre de niveaux souhaités, nature du sol si connue...)"></textarea>
                </div>

                <button type="submit" className="w-full py-4 bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-500 hover:to-orange-400 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2 group cursor-pointer hover:scale-[1.01]">
                  Transmettre au Bureau d'Étude sur WhatsApp
                  <MessageSquare size={16} className="group-hover:scale-110 transition-transform" />
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>

      {/* 3. GEOGRAPHICAL OPERATIONS LIST */}
      <section className="py-24 bg-slate-950 border-t border-white/5">
        <div className="container mx-auto px-4 md:px-6">
          
          <div className="max-w-3xl mb-16">
            <span className="text-orange-500 text-xs uppercase tracking-widest font-extrabold block mb-2">Notre Rayon d'Action</span>
            <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-white tracking-tight">Zones de Couverture Cameroun</h2>
            <p className="text-slate-400 mt-3 leading-relaxed">
              Nous déployons nos équipes techniques de génie civil et nos machines de forages dans l'ensemble des grands pôles urbains et côtiers.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="glassmorphism p-6 rounded-2xl border border-white/5">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-orange-500 block mb-1">Axe Littoral</span>
              <h3 className="text-lg font-heading font-bold text-white mb-2">Douala & Périphérie</h3>
              <p className="text-xs text-slate-400 leading-relaxed">Bonamoussadi, Makepe, Kotto, Akwa, Bonapriso, Yassa. Spécialité fondations spéciales zones inondables.</p>
            </div>

            <div className="glassmorphism p-6 rounded-2xl border border-white/5">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-orange-500 block mb-1">Axe Politique</span>
              <h3 className="text-lg font-heading font-bold text-white mb-2">Yaoundé</h3>
              <p className="text-xs text-slate-400 leading-relaxed">Bastos, Golfe, Odza, Omnisports. Études géotechniques préalables sur sols argileux complexes.</p>
            </div>

            <div className="glassmorphism p-6 rounded-2xl border border-white/5">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-orange-500 block mb-1">Pôle Maritime</span>
              <h3 className="text-lg font-heading font-bold text-white mb-2">Kribi & Limbe</h3>
              <p className="text-xs text-slate-400 leading-relaxed">Villas balnéaires de standing et hôtels en bordure de mer. Traitement anti-sel renforcé.</p>
            </div>

            <div className="glassmorphism p-6 rounded-2xl border border-white/5">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-orange-500 block mb-1">Axe Ouest</span>
              <h3 className="text-lg font-heading font-bold text-white mb-2">Bafoussam & Ouest</h3>
              <p className="text-xs text-slate-400 leading-relaxed">Duplex résidentiels sur terrains vallonnés et à forte inclinaison. Murs de soutènement.</p>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
