import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home as HomeIcon, 
  Building, 
  ShieldAlert, 
  Wrench, 
  ChevronRight, 
  CheckCircle2, 
  Layers, 
  Activity, 
  Hammer, 
  Sparkles,
  ArrowRight,
  Droplet,
  Binary
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Services() {
  const [activeDivision, setActiveDivision] = useState<'foundations' | 'structure' | 'finishes'>('foundations');

  const divisions = [
    {
      id: 'foundations',
      title: "Fondations Spéciales & Sols Humides",
      badge: "Spécialité Douala",
      icon: <ShieldAlert size={24} />,
      desc: "Notre spécialité absolue. Nous concevons et mettons en œuvre des fondations capables de stabiliser des immeubles et villas sur des terrains marécageux, compressibles ou à nappe phréatique sub-affleurante.",
      specs: [
        { label: "Sondages préliminaires", value: "Pénétromètre dynamique lourd (DPL) & statique (CPT)" },
        { label: "Types de radiers", value: "Radier général nervuré hydrofuge double nappe" },
        { label: "Pieux profonds", value: "Forés tubés ou micro-pieux en acier chemisé" },
        { label: "Traitement étanchéité", value: "Membrane bitumineuse 4mm croisée + mortier SikaTop" }
      ],
      points: [
        "Conception de barrières étanches contre les remontées capillaires salines.",
        "Calcul précis de la contrainte admissible du sol (Qad) pour éviter tout tassement différentiel.",
        "Drainage périphérique actif avec lit de gravier et géotextile filtrant.",
        "Traitement anti-corrosion renforcé pour les armatures en acier en contact avec l'eau acide."
      ],
      image: "https://i.pinimg.com/736x/2e/c4/34/2ec434ceb9b49ef7f678c631a0a8f1b6.jpg"
    },
    {
      id: 'structure',
      title: "Gros Œuvre & Calculs Structurels",
      badge: "Ingénierie R+X",
      icon: <Building size={24} />,
      desc: "De la conception des fondations à la toiture. Nous calculons et réalisons la carcasse porteuse en béton armé ou charpente métallique pour des duplex de standing et des immeubles collectifs de plusieurs étages.",
      specs: [
        { label: "Norme de calcul", value: "Eurocodes 2 (Béton armé) & Eurocode 3 (Métal)" },
        { label: "Résistance béton", value: "Contrôlée par prélèvements d'éprouvettes à 28j (fck >= 25 MPa)" },
        { label: "Aciers utilisés", value: "Aciers Haute Adhérence (Fe E 500) certifiés" },
        { label: "Surveillance de chantier", value: "Ingénieur structure dédié à chaque phase de coffrage" }
      ],
      points: [
        "Modélisation informatique des descentes de charges pour optimiser le ferraillage sans surcoût inutile.",
        "Sectionnement précis des poteaux et poutres pour maximiser les volumes intérieurs.",
        "Moulage de béton avec coffrage métallique pour garantir des surfaces parfaitement rectilignes.",
        "Vérification rigoureuse des longueurs de recouvrement et d'ancrage des aciers."
      ],
      image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1200&auto=format&fit=crop"
    },
    {
      id: 'finishes',
      title: "Second Œuvre & Finitions Premium",
      badge: "Architecture & Design",
      icon: <Sparkles size={24} />,
      desc: "L'art du détail architectural. Nous sublimons votre ouvrage en appliquant des revêtements haut de gamme, des faux-plafonds artistiques, et des agencements sur mesure qui confèrent une vraie valeur immobilière de prestige.",
      specs: [
        { label: "Revêtements sols", value: "Grès cérame poli pleine masse, marbre ou parquets hydrofuges" },
        { label: "Faux-plafonds", value: "Placo-plâtre BA13 avec gorges lumineuses et spots intégrés LED" },
        { label: "Menuiseries", value: "Aluminium gamme supérieure vitrage feuilleté de sécurité" },
        { label: "Domotique & Fluides", value: "Pré-câblage réseau, climatisation centrale intégrée, sécurité" }
      ],
      points: [
        "Enduits intérieurs lissés au plâtre pour des murs d'une planéité parfaite.",
        "Sélection rigoureuse d'appareillages électriques design et durables.",
        "Étanchéité totale des pièces d'eau avec pose soignée des sanitaires suspendus.",
        "Peintures haut de gamme acryliques et peintures décoratives à effets texturés."
      ],
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop"
    }
  ];

  const currentDiv = divisions.find(d => d.id === activeDivision)!;

  return (
    <div className="w-full">
      
      {/* 1. HEADER */}
      <section className="relative bg-slate-950 py-24 md:py-36 overflow-hidden">
        {/* Background Image Banner */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://i.pinimg.com/736x/2e/c4/34/2ec434ceb9b49ef7f678c631a0a8f1b6.jpg" 
            alt="Nos Services BTP" 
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
            <span className="text-orange-500 text-xs uppercase tracking-widest font-extrabold block mb-3">Nos Services Industriels</span>
            <h1 className="text-4xl md:text-7xl font-heading font-black text-white leading-tight mb-6">
              Une Expertise Technique de <span className="text-gradient-orange-gold font-black">Bout en Bout</span>.
            </h1>
            <p className="text-lg md:text-xl text-slate-300 leading-relaxed max-w-3xl">
              De l'analyse mécanique des sols à la pose des éclairages LED de prestige, notre cabinet réunit des ingénieurs structure, des géotechniciens et des décorateurs pour concevoir des ouvrages d'excellence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. THREE-DIVISION INTERACTIVE SECTION */}
      <section className="py-28 bg-slate-950 border-t border-white/5 relative">
        <div className="container mx-auto px-4 md:px-6">
          
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-orange-500 text-xs uppercase tracking-widest font-extrabold">Notre Catalogue Technique</span>
            <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-white mt-4">Nos Trois Pôles Majeurs</h2>
            <p className="text-slate-400 mt-4">Cliquez sur un pôle technique pour découvrir nos fiches de spécifications et procédures qualité chantiers.</p>
          </div>

          {/* Division Selector Buttons */}
          <div className="grid md:grid-cols-3 gap-4 max-w-5xl mx-auto mb-20">
            {divisions.map((div) => (
              <button
                key={div.id}
                onClick={() => setActiveDivision(div.id as any)}
                className={`p-6 rounded-2xl border transition-all text-left flex items-start gap-4 cursor-pointer relative overflow-hidden ${
                  activeDivision === div.id
                    ? 'bg-slate-900 border-orange-500/50 shadow-lg shadow-orange-500/5'
                    : 'bg-slate-900/40 border-white/5 hover:border-white/10'
                }`}
              >
                {activeDivision === div.id && (
                  <div className="absolute top-0 right-0 bg-orange-500 text-white text-[10px] uppercase font-bold px-3 py-1 rounded-bl-lg">
                    Actif
                  </div>
                )}
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                  activeDivision === div.id ? 'bg-orange-500 text-white' : 'bg-slate-950 text-slate-400'
                }`}>
                  {div.icon}
                </div>
                <div>
                  <span className="text-orange-500 text-[10px] uppercase tracking-widest font-extrabold block mb-1">
                    {div.badge}
                  </span>
                  <h3 className="text-white font-heading font-bold text-lg leading-snug">
                    {div.title}
                  </h3>
                </div>
              </button>
            ))}
          </div>

          {/* Active Division High-Fidelity Specs Sheet */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeDivision}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid lg:grid-cols-12 gap-12 items-start bg-slate-900/40 p-8 md:p-12 rounded-3xl border border-white/5 relative"
            >
              <div className="absolute inset-0 bg-grid-pattern opacity-10 rounded-3xl pointer-events-none"></div>
              
              {/* Left Column: Explanations and Specs Table */}
              <div className="lg:col-span-7 space-y-8 relative z-10">
                <div>
                  <span className="text-orange-500 text-xs uppercase tracking-widest font-extrabold block mb-2">Pôle Technique</span>
                  <h3 className="text-3xl font-heading font-extrabold text-white mb-4">{currentDiv.title}</h3>
                  <p className="text-slate-400 leading-relaxed text-md">{currentDiv.desc}</p>
                </div>

                {/* Technical specs table */}
                <div className="space-y-3">
                  <h4 className="text-xs uppercase font-extrabold text-slate-500 tracking-wider">Fiche Technique de Référence</h4>
                  <div className="divide-y divide-white/5 bg-slate-950 rounded-2xl border border-white/5 overflow-hidden">
                    {currentDiv.specs.map((spec, sIdx) => (
                      <div key={sIdx} className="grid grid-cols-12 p-4 text-sm">
                        <div className="col-span-5 font-bold text-slate-400">{spec.label}</div>
                        <div className="col-span-7 text-white font-semibold">{spec.value}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action CTA link */}
                <div className="pt-4">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 text-white bg-gradient-to-r from-orange-600 to-orange-500 px-6 py-3.5 rounded-xl font-bold hover:from-orange-500 hover:to-orange-400 transition-all hover:scale-[1.02]"
                  >
                    Étudier mon terrain avec ce Pôle <ArrowRight size={16} />
                  </Link>
                </div>
              </div>

              {/* Right Column: Key Points Card & Division Picture */}
              <div className="lg:col-span-5 space-y-8 relative z-10">
                {/* Image frame */}
                <div className="rounded-2xl border border-white/10 overflow-hidden aspect-video shadow-xl relative bg-slate-950">
                  <img src={currentDiv.image} alt={currentDiv.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
                  <span className="absolute bottom-4 left-4 text-xs font-bold text-orange-400 uppercase tracking-widest bg-slate-950/80 backdrop-blur px-2.5 py-1 rounded border border-white/10">
                    Garantie Décennale Active
                  </span>
                </div>

                {/* Core procedures checklists */}
                <div className="glassmorphism p-6 md:p-8 rounded-2xl border border-white/5">
                  <h4 className="text-white font-heading font-bold text-md mb-4 flex items-center gap-2">
                    <CheckCircle2 size={18} className="text-orange-500" />
                    Procédures Qualité & Audits
                  </h4>
                  <ul className="space-y-4">
                    {currentDiv.points.map((pt, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-3 text-xs text-slate-300 leading-relaxed">
                        <ChevronRight size={14} className="text-orange-500 shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

            </motion.div>
          </AnimatePresence>

        </div>
      </section>

      {/* 3. MAINTENANCE & RENOVATION SEGMENT */}
      <section className="py-28 bg-slate-950 border-t border-white/5 relative">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-12 gap-16 items-center">
            
            {/* Graphical visual representation of structural consolidation */}
            <div className="lg:col-span-6 space-y-6">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-orange-500 to-amber-500 rounded-3xl blur-[40px] opacity-10 pointer-events-none"></div>
                <div className="glassmorphism p-8 rounded-3xl border border-white/10 relative z-10 space-y-6">
                  <div className="w-14 h-14 bg-orange-500/10 text-orange-500 rounded-2xl flex items-center justify-center border border-orange-500/20">
                    <Wrench size={26} />
                  </div>
                  <h3 className="text-2xl font-heading font-bold text-white">Rénovation & Surélévation d'Immeubles existants</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Ajouter des niveaux à un bâtiment existant (surélévation) ou rénover une structure fatiguée exige un diagnostic méticuleux des fondations d'origine et du ferraillage des poteaux porteurs.
                  </p>
                  
                  <div className="space-y-3.5 text-xs text-slate-300">
                    <div className="flex items-center gap-2"><CheckCircle2 size={16} className="text-orange-500" /> Auscultation par scléromètre pour tester la dureté du vieux béton</div>
                    <div className="flex items-center gap-2"><CheckCircle2 size={16} className="text-orange-500" /> Analyse magnétométrique des armatures internes cachées (Pacomètre)</div>
                    <div className="flex items-center gap-2"><CheckCircle2 size={16} className="text-orange-500" /> Injection de résines structurelles et renforcements en acier</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <span className="text-orange-500 text-xs uppercase tracking-widest font-extrabold block">Expertise en Consolidation</span>
              <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-white tracking-tight">Réhabiliter et Agrandir en Toute Sécurité</h2>
              <p className="text-slate-400 leading-relaxed">
                De nombreux propriétaires au Cameroun souhaitent transformer un bâtiment R+1 existant en R+3 ou R+4. Bâtir des niveaux supplémentaires sans audit est extrêmement dangereux.
              </p>
              <p className="text-slate-400 leading-relaxed">
                Nehemie House effectue des prélèvements d'échantillons de béton et calcule la capacité portante restante pour vous indiquer s'il faut élargir les semelles de fondations ou chemiser les poteaux de structure avant toute élévation.
              </p>
              <div className="pt-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 text-orange-500 font-bold hover:text-white transition-colors group"
                >
                  Faire auditer ma structure existante
                  <ArrowRight size={16} className="group-hover:translate-x-1.5 transition-transform" />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}

