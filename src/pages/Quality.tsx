import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, ShieldCheck, CheckCircle2, Leaf, HardHat, ClipboardCheck, Activity, HelpCircle, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Quality() {
  const [activeStep, setActiveStep] = useState<number>(0);

  const qualitySteps = [
    {
      title: "1. Contrôle des Approvisionnements",
      subtitle: "La pureté des intrants",
      desc: "Nous vérifions chaque camion d'agrégats. Le sable de fleuve doit être lavé et exempt de limons ou de matières organiques qui affaiblissent le ciment. Nos aciers Haute Adhérence (HA) sont testés en traction pour certifier leur limite d'élasticité (Fe E 500).",
      indicator: "Granulométrie contrôlée & Aciers certifiés"
    },
    {
      title: "2. L'Essai d'Affaissement (Cône d'Abrams)",
      subtitle: "Mesure en direct sur chantier",
      desc: "Avant chaque coulage de dalle ou de poteau, nous testons la plasticité du béton frais grâce au cône d'Abrams. Nous visons un affaissement strict en classe S2 ou S3 (60 à 120 mm) pour assurer une excellente maniabilité sans aucun ajout d'eau néfaste.",
      indicator: "Classe d'affaissement S2/S3 (Norme NF EN 206-1)"
    },
    {
      title: "3. Prélèvements d'Éprouvettes",
      subtitle: "La mémoire physique du béton",
      desc: "Pour chaque gâchée structurelle majeure, nous prélevons des éprouvettes cylindriques standardisées. Elles sont conservées sous température contrôlée (bassin de cure saturé en eau) jusqu'au jour de l'essai de résistance mécanique.",
      indicator: "Éprouvettes 16x32 cm identifiées par code-barres"
    },
    {
      title: "4. Essais d'Écrasement en Laboratoire",
      subtitle: "La validation scientifique",
      desc: "À 7, 14 et 28 jours, les éprouvettes sont écrasées sous presse hydraulique calibrée en laboratoire partenaire agréé. Nous garantissons contractuellement une résistance caractéristique à la compression (fck) supérieure ou égale à 25 MPa pour le béton classique, et 30 MPa pour les voiles humides.",
      indicator: "Résistance fck >= 25 à 30 MPa certifiée"
    }
  ];

  return (
    <div className="w-full">
      
      {/* 1. HEADER */}
      <section className="relative bg-slate-950 py-24 md:py-36 overflow-hidden">
        {/* Background Image Banner */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://i.pinimg.com/736x/fa/9f/c9/fa9fc9a8c28360e3ae9d6d27bccae28f.jpg" 
            alt="Qualité BTP Nehemie" 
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
            <span className="text-orange-500 text-xs uppercase tracking-widest font-extrabold block mb-3">Charte de Conformité</span>
            <h1 className="text-4xl md:text-7xl font-heading font-black text-white leading-tight mb-6">
              Sécurité Structurelle et <span className="text-gradient-orange-gold font-black">Qualité Absolue</span>.
            </h1>
            <p className="text-lg md:text-xl text-slate-300 leading-relaxed max-w-3xl">
              Au Cameroun, Nehemie House impose des standards de contrôle équivalents aux grands projets industriels européens. Nous mesurons scientifiquement chaque composant pour garantir la durabilité décennale de nos ouvrages.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. CORE COMMITMENT & BUREAU DE CONTROLE */}
      <section className="py-28 bg-slate-950 border-t border-white/5 relative">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-12 gap-16 items-center">
            
            <div className="lg:col-span-6 relative order-2 lg:order-1">
              <div className="absolute inset-0 bg-gradient-to-tr from-orange-500 to-amber-500 rounded-3xl blur-[40px] opacity-10 pointer-events-none"></div>
              <div className="rounded-3xl border border-white/10 overflow-hidden aspect-[4/3] shadow-2xl relative bg-slate-950 z-10">
                <img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1000&auto=format&fit=crop" alt="Ingénieur contrôle" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
              </div>
              <div className="absolute -top-6 -left-6 z-20 bg-gradient-to-tr from-orange-600 to-amber-500 text-white p-6 rounded-2xl shadow-xl max-w-[220px]">
                <Award size={40} className="mb-4 text-white/80" />
                <p className="font-heading font-black text-xl leading-tight">100% Normes Eurocodes</p>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-10 order-1 lg:order-2">
              <div>
                <span className="text-orange-500 text-xs uppercase tracking-widest font-extrabold block mb-2">Audit Indépendant</span>
                <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-white tracking-tight">Collaboration avec les Bureaux de Contrôle</h2>
                <p className="text-slate-400 mt-4 leading-relaxed">
                  Nous ne validons pas nos propres calculs. Toutes nos notes d'armatures de dalles et fondations font l'objet d'un visa de conformité externe émis par des bureaux d'études de contrôle indépendants reconnus au niveau national.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center border border-orange-500/20 shrink-0"><ClipboardCheck size={20} /></div>
                  <div>
                    <h3 className="text-white font-heading font-bold text-lg">Plans d'Exécution Validés</h3>
                    <p className="text-slate-400 text-xs mt-1">Aucune fouille n'est creusée tant que le Bureau de Contrôle n'a pas apposé son visa "Bon pour exécution" sur nos plans de ferraillage.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center border border-orange-500/20 shrink-0"><ShieldCheck size={20} /></div>
                  <div>
                    <h3 className="text-white font-heading font-bold text-lg">Qualité de Vie HSE</h3>
                    <p className="text-slate-400 text-xs mt-1">Zéro compromis sur la sécurité. Casques, gants, chaussures de sécurité renforcées et garde-corps d'échafaudages homologués sont obligatoires.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center border border-orange-500/20 shrink-0"><Leaf size={20} /></div>
                  <div>
                    <h3 className="text-white font-heading font-bold text-lg">Engagement Éco-Responsable</h3>
                    <p className="text-slate-400 text-xs mt-1">Tri des déchets de chantiers et approvisionnement en ciment local bas-carbone lorsque les spécifications techniques l'autorisent.</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE CONCRETE QUALITY CHECKLIST */}
      <section className="py-28 bg-slate-900/40 border-y border-white/5 relative">
        <div className="container mx-auto px-4 md:px-6">
          
          <div className="max-w-3xl mb-16">
            <span className="text-orange-500 text-xs uppercase tracking-widest font-extrabold block mb-3">La Méthode Scientifique</span>
            <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-white tracking-tight">Le Protocole Béton Armé Nehemie</h2>
            <p className="text-slate-400 mt-4 leading-relaxed">
              Cliquez sur les différentes phases techniques de notre protocole pour découvrir comment nous garantissons la résistance à la compression de chaque poteau coulé sur votre chantier.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-12 items-start">
            
            {/* Steps Left Selector */}
            <div className="lg:col-span-5 space-y-4">
              {qualitySteps.map((step, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveStep(idx)}
                  className={`w-full p-5 rounded-2xl border text-left transition-all cursor-pointer relative overflow-hidden block ${
                    activeStep === idx 
                      ? 'bg-slate-900 border-orange-500/50 shadow-md shadow-orange-500/5' 
                      : 'bg-slate-900/30 border-white/5 hover:border-white/10'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${
                      activeStep === idx ? 'bg-orange-500 text-white' : 'bg-slate-950 text-slate-500'
                    }`}>
                      {idx + 1}
                    </div>
                    <div>
                      <h4 className="text-white font-heading font-bold text-sm leading-tight">{step.title}</h4>
                      <span className="text-[10px] text-orange-500 font-medium block mt-0.5">{step.subtitle}</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Display Box Right with Framer Motion */}
            <div className="lg:col-span-7">
              <div className="glassmorphism p-8 md:p-10 rounded-3xl border border-white/10 min-h-[320px] flex flex-col justify-between relative overflow-hidden">
                <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none"></div>
                
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStep}
                    initial={{ opacity: 0, x: 15 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -15 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6 relative z-10"
                  >
                    <div>
                      <span className="text-xs uppercase font-extrabold text-orange-500 tracking-widest block mb-1">
                        Phase Actuelle : {activeStep + 1} / 4
                      </span>
                      <h3 className="text-2xl font-heading font-extrabold text-white">
                        {qualitySteps[activeStep].title}
                      </h3>
                      <p className="text-slate-300 text-sm leading-relaxed mt-4">
                        {qualitySteps[activeStep].desc}
                      </p>
                    </div>

                    <div className="p-4 bg-slate-950 rounded-xl border border-white/5">
                      <span className="text-[10px] uppercase font-bold text-slate-500 block">Indicateur de Performance</span>
                      <span className="text-xs font-extrabold text-white mt-1 block">
                        🎯 {qualitySteps[activeStep].indicator}
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>

                <div className="pt-8 border-t border-white/5 mt-auto flex items-center justify-between text-xs text-slate-500 font-bold z-10">
                  <span>Cabinet Nehemie House</span>
                  <Link to="/contact" className="text-orange-500 hover:text-orange-400 flex items-center gap-1">
                    Poser une question technique <ChevronRight size={14} />
                  </Link>
                </div>

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 4. HSE SECURITY CHARTER BLOCK */}
      <section className="py-24 bg-slate-950 border-t border-white/5">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-4xl space-y-8">
          <HardHat size={48} className="text-orange-500 mx-auto" />
          <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-white tracking-tight">Notre Objectif : Zéro Accident</h2>
          <p className="text-slate-400 max-w-2xl mx-auto leading-relaxed text-md">
            Chaque ouvrier, technicien ou ingénieur présent sur nos chantiers de construction au Cameroun suit une formation HSE périodique. Nous imposons une signalisation claire et des barrières de sécurité pour protéger tant nos équipes que les visiteurs.
          </p>
          <div className="pt-4">
            <Link 
              to="/contact" 
              className="px-8 py-4 bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-500 hover:to-orange-400 text-white text-xs uppercase tracking-wider font-bold rounded-xl transition-all"
            >
              Consulter nos Prochains Chantiers
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
