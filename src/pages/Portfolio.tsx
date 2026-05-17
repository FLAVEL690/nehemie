import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Maximize2, ShieldCheck, Ruler, Calendar, CheckCircle2, X } from 'lucide-react';
import clsx from 'clsx';

interface Project {
  id: number;
  title: string;
  category: 'Résidentiel' | 'Commercial' | 'Zones Difficiles';
  location: string;
  image: string;
  desc: string;
  specs: {
    surface: string;
    foundation: string;
    concrete: string;
    steelRatio: string;
    soilCapacity: string;
    duration: string;
  };
  features: string[];
}

export default function Portfolio() {
  const [filter, setFilter] = useState<'Tous' | 'Résidentiel' | 'Commercial' | 'Zones Difficiles'>('Tous');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories: ('Tous' | 'Résidentiel' | 'Commercial' | 'Zones Difficiles')[] = [
    'Tous', 
    'Résidentiel', 
    'Commercial', 
    'Zones Difficiles'
  ];

  const projects: Project[] = [
    {
      id: 1,
      title: 'Villa Duplex de Standing "L\'Émeraude"',
      category: 'Résidentiel',
      location: 'Bonamoussadi, Douala',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1500&auto=format&fit=crop',
      desc: 'Construction clé en main d\'une résidence contemporaine haut de gamme avec finitions d\'importation et piscine à débordement intégrée.',
      specs: {
        surface: "480 m² habitable",
        foundation: "Radier général renforcé hydrofuge",
        concrete: "Dosé à 350 kg/m³ (essai d'affaissement régulier)",
        steelRatio: "110 kg/m³ d'aciers HA (Haute Adhérence)",
        soilCapacity: "1.8 bars (sol sec après tassement)",
        duration: "8 mois complets"
      },
      features: [
        "Architecture bioclimatique à double flux",
        "Piscine en béton armé auto-filtrante",
        "Réseau électrique sécurisé triphasé intelligent",
        "Revêtements intérieurs en marbre de Carrare"
      ]
    },
    {
      id: 2,
      title: 'Complexe Tertiaire sur Zone Marécageuse',
      category: 'Zones Difficiles',
      location: 'Makepe, Douala',
      image: 'https://images.unsplash.com/photo-1541881451972-bafe2a900dc2?q=80&w=1500&auto=format&fit=crop',
      desc: 'Défi géotechnique majeur. Conception et élévation d\'un immeuble commercial de bureaux sur un sol meuble gorgé d\'eau par fondation spéciale profonde.',
      specs: {
        surface: "1 250 m² sur 4 niveaux",
        foundation: "18 pieux forés en béton armé à 16m de profondeur",
        concrete: "C30/37 adjuventé anti-corrosion (milieu humide)",
        steelRatio: "145 kg/m³ d'armatures spéciales",
        soilCapacity: "0.4 bar (nappe phréatique à 0.8m)",
        duration: "14 mois d'ingénierie"
      },
      features: [
        "Pieux bétonnés coulés sous chemisage d'acier étanche",
        "Double voile périphérique avec cuvelage actif hydrofuge Sika",
        "Système de surpresseurs et évacuation active des eaux",
        "Structure en portiques poteaux-poutres béton haute performance"
      ]
    },
    {
      id: 3,
      title: 'Immeuble de Bureaux Corporate "Nehemie Center"',
      category: 'Commercial',
      location: 'Akwa, Douala',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1500&auto=format&fit=crop',
      desc: 'Bâtiment administratif R+4 à haute efficacité spatiale et acoustique, avec façade structurelle vitrée et parking sous-sol sécurisé.',
      specs: {
        surface: "1 800 m² de bureaux",
        foundation: "Radier général de 60cm d'épaisseur étanche",
        concrete: "Béton fluide autoplaçant coulé au malaxeur toupie",
        steelRatio: "125 kg/m³ (calculs Eurocodes 2 structurels)",
        soilCapacity: "2.1 bars (sol stable consolidé)",
        duration: "11 mois"
      },
      features: [
        "Sous-sol étanche avec résine hydrofuge époxy",
        "Façade rideau avec vitrage antistatique thermique",
        "Isolation phonique inter-étages par dalles flottantes",
        "Gaine technique unique centralisant toute la climatisation"
      ]
    },
    {
      id: 4,
      title: 'Villa Riviera & Fondations Stabilisées',
      category: 'Zones Difficiles',
      location: 'Logpom, Douala',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1500&auto=format&fit=crop',
      desc: 'Résidence moderne de type duplex construite en bordure de bassin hydrographique, nécessitant une armature renforcée face aux poussées latérales du sol.',
      specs: {
        surface: "350 m² sur terrain incliné",
        foundation: "Semelles filantes sur lit de substitution de gros béton",
        concrete: "Dosé à 350 kg/m³ avec adjuvant réducteur d'eau",
        steelRatio: "95 kg/m³ d'aciers HA (Haute Adhérence)",
        soilCapacity: "1.1 bars (argile limoneuse humide)",
        duration: "7 mois"
      },
      features: [
        "Mur de soutènement périphérique en gabions drainants",
        "Enduits extérieurs hydrofuges monocouche imperméables",
        "Faux-plafonds lisses en placo BA13 coupe-feu",
        "Charpente métallique traitée anti-rouille de haute portée"
      ]
    }
  ];

  const filteredProjects = filter === 'Tous' ? projects : projects.filter(p => p.category === filter);

  return (
    <div className="w-full">
      
      {/* 1. HEADER */}
      <section className="relative bg-slate-950 py-24 md:py-36 overflow-hidden">
        {/* Background Image Banner */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://i.pinimg.com/736x/6d/6b/4d/6d6b4db7481433ed1dce1a322ed066bb.jpg" 
            alt="Nos Réalisations BTP" 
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
            <span className="text-orange-500 text-xs uppercase tracking-widest font-extrabold block mb-3">Notre Galerie d'Ouvrages</span>
            <h1 className="text-4xl md:text-7xl font-heading font-black text-white leading-tight mb-6">
              Nos Réalisations de <span className="text-gradient-orange-gold font-black">Haute Ingénierie</span>.
            </h1>
            <p className="text-lg md:text-xl text-slate-300 leading-relaxed max-w-3xl">
              Chaque chantier de Nehemie House est un témoignage vivant de notre rigueur de calcul structurel. Cliquez sur nos ouvrages pour explorer leur fiche technique et d'ingénierie détaillée.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. DYNAMIC GRID & INTERACTIVE MODAL */}
      <section className="py-28 bg-slate-950 border-t border-white/5">
        <div className="container mx-auto px-4 md:px-6">
          
          {/* Filters tabs */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-16">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={clsx(
                  'px-6 py-3 rounded-xl text-xs uppercase tracking-wider font-bold transition-all cursor-pointer border',
                  filter === cat
                    ? 'bg-gradient-to-r from-orange-600 to-orange-500 border-orange-500 text-white shadow-lg shadow-orange-500/10'
                    : 'bg-slate-900 border-white/5 text-slate-400 hover:text-white'
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid Layout with Framer Motion AnimateLayout */}
          <motion.div 
            layout
            className="grid md:grid-cols-2 gap-8 lg:gap-12"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div 
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => setSelectedProject(project)}
                  className="glassmorphism rounded-3xl overflow-hidden group cursor-pointer border border-white/5 hover:border-orange-500/20 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    {/* Image framework with category tag */}
                    <div className="relative overflow-hidden aspect-[4/3] bg-slate-950 border-b border-white/5">
                      <img 
                        src={project.image} 
                        alt={project.title} 
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-750 group-hover:scale-103"
                      />
                      <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-xs">
                        <div className="w-14 h-14 rounded-2xl bg-orange-500 text-white flex items-center justify-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 shadow-lg shadow-orange-500/30">
                          <Maximize2 size={22} />
                        </div>
                      </div>
                      <div className="absolute top-4 left-4 z-20 bg-orange-500 text-white text-[10px] font-extrabold uppercase tracking-widest px-3 py-1.5 rounded-lg border border-orange-600/30 shadow-md">
                        {project.category}
                      </div>
                    </div>

                    {/* Explanatory data details */}
                    <div className="p-8">
                      <h3 className="text-2xl font-heading font-bold text-white mb-2 group-hover:text-orange-500 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-slate-400 text-xs flex items-center gap-2 mb-4">
                        <MapPin size={14} className="text-orange-500 shrink-0" /> 
                        {project.location}
                      </p>
                      <p className="text-slate-400 text-sm leading-relaxed mb-6 line-clamp-2">
                        {project.desc}
                      </p>
                    </div>
                  </div>

                  {/* Micro stats footer inside card */}
                  <div className="px-8 py-5 bg-slate-950/60 border-t border-white/5 flex items-center justify-between text-xs text-slate-500 font-bold">
                    <span className="flex items-center gap-1.5"><Ruler size={14} className="text-orange-500" /> {project.specs.surface}</span>
                    <span className="flex items-center gap-1.5 text-orange-400 hover:text-orange-300 transition-colors">Voir Fiche Technique →</span>
                  </div>

                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

        </div>
      </section>

      {/* 3. INTERACTIVE DETAILED MODAL DATA SHEET */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-slate-950/80 backdrop-blur-md">
            
            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-slate-900 border border-white/10 rounded-3xl shadow-2xl p-6 md:p-10 text-white z-50 scrollbar-none"
            >
              
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 p-2.5 rounded-xl bg-slate-950 border border-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <X size={20} />
              </button>

              <div className="grid md:grid-cols-12 gap-8 md:gap-10 pt-4">
                
                {/* Visual Column */}
                <div className="md:col-span-5 space-y-6">
                  <div className="rounded-2xl border border-white/10 overflow-hidden aspect-[4/3] bg-slate-950 relative">
                    <img src={selectedProject.image} alt={selectedProject.title} className="w-full h-full object-cover" />
                    <span className="absolute bottom-4 left-4 text-[9px] font-bold text-orange-400 uppercase tracking-widest bg-slate-950/90 backdrop-blur px-2 py-1 rounded border border-white/10">
                      Chantier Audité
                    </span>
                  </div>

                  {/* Checklist of Features */}
                  <div className="glassmorphism p-6 rounded-2xl border border-white/5">
                    <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-1.5">
                      <ShieldCheck size={16} className="text-orange-500" />
                      <span>Éléments de Structure</span>
                    </h4>
                    <ul className="space-y-3.5">
                      {selectedProject.features.map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2.5 text-xs text-slate-300 leading-normal">
                          <CheckCircle2 size={13} className="text-orange-500 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Specs Datasheet Column */}
                <div className="md:col-span-7 space-y-6">
                  <div>
                    <span className="text-orange-500 text-[10px] uppercase tracking-widest font-extrabold block mb-1">
                      {selectedProject.category}
                    </span>
                    <h2 className="text-2xl md:text-3xl font-heading font-extrabold text-white leading-tight">
                      {selectedProject.title}
                    </h2>
                    <p className="text-slate-400 text-xs flex items-center gap-1.5 mt-2">
                      <MapPin size={13} className="text-orange-500" />
                      {selectedProject.location}
                    </p>
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed">
                    {selectedProject.desc}
                  </p>

                  {/* Grid Table for exact engineering specs */}
                  <div className="space-y-3">
                    <h4 className="text-xs uppercase font-extrabold text-slate-500 tracking-wider">
                      Fiche d'Ingénierie & Spécifications
                    </h4>
                    
                    <div className="divide-y divide-white/5 bg-slate-950 rounded-2xl border border-white/5 overflow-hidden text-xs">
                      <div className="grid grid-cols-12 p-3.5">
                        <div className="col-span-5 font-bold text-slate-400 flex items-center gap-1.5"><Ruler size={13} className="text-orange-500" /> Surface Totale</div>
                        <div className="col-span-7 text-white font-semibold">{selectedProject.specs.surface}</div>
                      </div>
                      <div className="grid grid-cols-12 p-3.5">
                        <div className="col-span-5 font-bold text-slate-400 flex items-center gap-1.5"><ShieldCheck size={13} className="text-orange-500" /> Fondations</div>
                        <div className="col-span-7 text-white font-semibold">{selectedProject.specs.foundation}</div>
                      </div>
                      <div className="grid grid-cols-12 p-3.5">
                        <div className="col-span-5 font-bold text-slate-400 flex items-center gap-1.5"><CheckCircle2 size={13} className="text-orange-500" /> Résistance Béton</div>
                        <div className="col-span-7 text-white font-semibold">{selectedProject.specs.concrete}</div>
                      </div>
                      <div className="grid grid-cols-12 p-3.5">
                        <div className="col-span-5 font-bold text-slate-400 flex items-center gap-1.5"><Calendar size={13} className="text-orange-500" /> Ratio d'Acier HA</div>
                        <div className="col-span-7 text-white font-semibold">{selectedProject.specs.steelRatio}</div>
                      </div>
                      <div className="grid grid-cols-12 p-3.5">
                        <div className="col-span-5 font-bold text-slate-400 flex items-center gap-1.5"><MapPin size={13} className="text-orange-500" /> Capacité Sol</div>
                        <div className="col-span-7 text-white font-semibold">{selectedProject.specs.soilCapacity}</div>
                      </div>
                      <div className="grid grid-cols-12 p-3.5">
                        <div className="col-span-5 font-bold text-slate-400 flex items-center gap-1.5"><Calendar size={13} className="text-orange-500" /> Durée Chantier</div>
                        <div className="col-span-7 text-white font-semibold">{selectedProject.specs.duration}</div>
                      </div>
                    </div>
                  </div>

                  {/* Devis WhatsApp action specific to project category */}
                  <div className="pt-2">
                    <a
                      href={`https://wa.me/237676788614?text=Bonjour%20Nehemie%20House%2C%20j'ai%20vu%20votre%20projet%20${encodeURIComponent(selectedProject.title)}%20et%20je%20souhaite%20un%20devis%20technique%20pour%20un%20projet%20similaire.%20Merci.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full text-center py-4 bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-500 hover:to-orange-400 text-white text-xs uppercase tracking-wider font-bold rounded-xl block transition-all hover:scale-[1.01]"
                    >
                      Demander un Devis pour un Projet Similaire 💬
                    </a>
                  </div>

                </div>

              </div>

            </motion.div>

          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
