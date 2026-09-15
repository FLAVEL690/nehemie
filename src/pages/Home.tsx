import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  Ruler, 
  Building, 
  ChevronRight, 
  MapPin, 
  Award, 
  Compass, 
  Activity,
  ChevronDown,
  HelpCircle,
  Calculator,
  HardHat
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  // Specialty Tabs State
  const [activeTab, setActiveTab] = useState<'standing' | 'civil' | 'wetlands'>('wetlands');

  // Estimator Slider States
  const [projectType, setProjectType] = useState<'villa' | 'building' | 'commercial'>('villa');
  const [surface, setSurface] = useState<number>(200);
  const [soilType, setSoilType] = useState<'dry' | 'wet'>('wet');

  // Estimator logic calculations
  const calculateEstimates = () => {
    let complexity = 'Modéré';
    let foundation = 'Radier Général Renforcé';
    let duration = '6 à 8 Mois';
    
    if (soilType === 'wet') {
      complexity = 'Haute Spécialité';
      foundation = projectType === 'building' ? 'Pieux en Béton Armé / Micro-pieux' : 'Radier Général Hydrofuge avec Longrines';
      duration = projectType === 'building' ? '12 à 15 Mois' : '8 à 10 Mois';
    } else {
      if (projectType === 'building') {
        complexity = 'Élevée';
        foundation = 'Semelles Isolées Isolantes & Chaînages';
        duration = '10 à 12 Mois';
      } else if (projectType === 'villa') {
        complexity = 'Standard';
        foundation = 'Semelles Filantes Standard';
        duration = '5 à 6 Mois';
      } else {
        complexity = 'Standard';
        foundation = 'Radier Superficiel Classique';
        duration = '7 à 9 Mois';
      }
    }
    
    return { complexity, foundation, duration };
  };

  const estimates = calculateEstimates();

  // FAQ Accordion States
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: "Peut-on vraiment construire en toute sécurité sur un terrain marécageux à Douala ?",
      a: "Absolument. La construction en zone humide repose sur des fondations spéciales adaptées après une étude géotechnique complète (sondage au pénétromètre). Selon la profondeur du sol ferme, nous mettons en œuvre soit un radier général renforcé hydrofuge, soit un système de pieux ou micro-pieux bétonnés qui ancrent solidement la structure dans la roche porteuse profonde."
    },
    {
      q: "Quels sont les délais moyens pour concevoir des plans et démarrer les travaux ?",
      a: "La phase d'étude préliminaire (architecture 3D, étude de sol géotechnique et calculs de structure béton armé) prend généralement 3 à 5 semaines. Une fois les plans validés et le devis accepté, le chantier est approvisionné et peut démarrer sous 10 jours."
    },
    {
      q: "Comment Nehemie House assure-t-elle la qualité des matériaux (béton, fers) ?",
      a: "Nous appliquons une charte qualité stricte. Nous effectuons des essais d'affaissement au cône d'Abrams sur nos bétons de coulage, et nous prélevons des éprouvettes cylindriques testées en laboratoire partenaire pour valider la résistance à la compression (ex: Béton dosé à 350kg/m³). Nos aciers sont achetés exclusivement auprès de fournisseurs certifiés aux normes de haute adhérence (HA)."
    },
    {
      q: "Je réside à l'étranger (diaspora), comment puis-je suivre l'évolution de mon chantier ?",
      a: "Nous disposons d'un protocole spécial diaspora. Vous bénéficiez d'un accès à un dossier partagé en ligne avec des comptes-rendus techniques hebdomadaires, des photos haute définition régulières et des rapports vidéo par drone. De plus, nos réunions de chantier bimensuelles s'effectuent par visioconférence avec l'ingénieur principal affecté à votre projet."
    }
  ];

  return (
    <div className="w-full">
      
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center pt-12 md:pt-0 overflow-hidden bg-slate-950">
        
        {/* Background Gradients & Grid */}
        <div className="absolute inset-0 bg-grid-pattern opacity-30 z-0"></div>
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-orange-600/10 rounded-full blur-[140px] pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[140px] pointer-events-none"></div>
        
        {/* Image overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-full lg:w-1/2 opacity-35 lg:opacity-60 bg-[url('https://i.pinimg.com/1200x/b0/ee/d2/b0eed260b7f9142419475ac373ace2ce.jpg')] bg-cover bg-center" />


        <div className="container relative mx-auto px-4 md:px-6 z-20 pt-20">
          <div className="max-w-4xl">
            
            {/* Tag indicator */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-orange-500/10 text-orange-400 text-xs uppercase tracking-wider font-extrabold mb-6 border border-orange-500/20"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-orange-500 animate-pulse" />
              Ingénierie BTP & Construction Générale • Cameroun
            </motion.div>
            
            {/* Main Heading */}
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-7xl font-heading font-black text-white leading-tight mb-6 tracking-tight"
            >
              Votre Vision Immobilière Bâtie pour l'Éternité à <span className="text-gradient-orange-gold font-black">Douala</span>.
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-slate-300 mb-10 max-w-3xl leading-relaxed"
            >
              Nehemie House conçoit, calcule et réalise vos ouvrages résidentiels et commerciaux. Experts reconnus des sols humides et marécageux, nous imposons la rigueur géotechnique et le respect des Eurocodes pour sécuriser votre patrimoine.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4"
            >
              <Link 
                to="/contact" 
                className="px-8 py-4 bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-500 hover:to-orange-400 text-white font-bold rounded-xl transition-all duration-300 flex items-center gap-2 shadow-lg shadow-orange-500/10 hover:shadow-orange-500/30 group hover:scale-[1.02]"
              >
                Demander un Devis Gratuit
                <ArrowRight size={18} className="group-hover:translate-x-1.5 transition-transform" />
              </Link>
              
              <Link 
                to="/portfolio" 
                className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-bold rounded-xl border border-white/10 hover:border-white/20 transition-all flex items-center gap-2 backdrop-blur-sm"
              >
                Explorer Nos Projets
              </Link>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 2. STATS / CHIFFRES CLÉS SECTION */}
      <section className="py-12 bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 border-y border-white/5 relative z-30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
            
            <div className="text-center md:border-r border-white/5 px-4">
              <h3 className="text-4xl md:text-5xl font-heading font-black text-orange-500 mb-2">10+</h3>
              <p className="text-white text-sm font-semibold uppercase tracking-wider">Années de Rigueur</p>
              <p className="text-slate-500 text-xs mt-1">Conception structurelle & chantiers</p>
            </div>
            
            <div className="text-center md:border-r border-white/5 px-4">
              <h3 className="text-4xl md:text-5xl font-heading font-black text-orange-500 mb-2">150+</h3>
              <p className="text-white text-sm font-semibold uppercase tracking-wider">Ouvrages Réalisés</p>
              <p className="text-slate-500 text-xs mt-1">Duplex, Immeubles, Commerces</p>
            </div>
            
            <div className="text-center md:border-r border-white/5 px-4">
              <h3 className="text-4xl md:text-5xl font-heading font-black text-orange-500 mb-2">100%</h3>
              <p className="text-white text-sm font-semibold uppercase tracking-wider">Normes & Sols</p>
              <p className="text-slate-500 text-xs mt-1">Études géotechniques obligatoires</p>
            </div>
            
            <div className="text-center px-4">
              <h3 className="text-4xl md:text-5xl font-heading font-black text-orange-500 mb-2">0</h3>
              <p className="text-white text-sm font-semibold uppercase tracking-wider">Incident Structurel</p>
              <p className="text-slate-500 text-xs mt-1">Garantie décennale et stabilité absolue</p>
            </div>

          </div>
        </div>
      </section>

      {/* 3. CORE VALUES / PILLIERS */}
      <section className="py-28 bg-slate-950 relative">
        <div className="container mx-auto px-4 md:px-6">
          
          <div className="max-w-3xl mb-20">
            <span className="text-orange-500 text-xs uppercase tracking-widest font-extrabold block mb-3">La Méthode Nehemie</span>
            <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-white mb-6 tracking-tight">Pourquoi Confier Votre Projet à Notre Cabinet ?</h2>
            <p className="text-lg text-slate-400">
              Un grand projet immobilier n'est pas qu'une question de briques. C'est un assemblage d'expertises d'ingénieurs, de choix de matériaux certifiés et de surveillance stricte.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            
            {/* Card 1 */}
            <div className="glassmorphism p-8 md:p-10 rounded-3xl hover:border-orange-500/30 transition-all duration-500 group relative overflow-hidden flex flex-col justify-between">
              <div className="absolute top-0 right-0 w-24 h-24 bg-orange-600/5 rounded-full blur-2xl pointer-events-none group-hover:bg-orange-600/10 transition-all"></div>
              <div>
                <div className="w-14 h-14 bg-gradient-to-tr from-orange-600 to-amber-500 text-white rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-orange-600/20 group-hover:scale-110 transition-transform">
                  <Activity size={26} />
                </div>
                <h3 className="text-2xl font-heading font-bold text-white mb-4">Ingénierie Géotechnique</h3>
                <p className="text-slate-400 leading-relaxed mb-8">
                  Nous refusons de bâtir à l'aveugle. Chaque terrain fait l'objet d'une analyse complète de sa résistance pour définir la profondeur et le type de fondation nécessaires.
                </p>
              </div>
              <Link to="/quality" className="text-orange-500 font-bold text-sm flex items-center gap-1 hover:gap-2 transition-all mt-auto group-hover:text-amber-400">
                Nos Normes de Sécurité <ChevronRight size={16} />
              </Link>
            </div>

            {/* Card 2 */}
            <div className="glassmorphism p-8 md:p-10 rounded-3xl hover:border-orange-500/30 transition-all duration-500 group relative overflow-hidden flex flex-col justify-between">
              <div className="absolute top-0 right-0 w-24 h-24 bg-orange-600/5 rounded-full blur-2xl pointer-events-none group-hover:bg-orange-600/10 transition-all"></div>
              <div>
                <div className="w-14 h-14 bg-gradient-to-tr from-orange-600 to-amber-500 text-white rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-orange-600/20 group-hover:scale-110 transition-transform">
                  <Ruler size={26} />
                </div>
                <h3 className="text-2xl font-heading font-bold text-white mb-4">Calcul Structurel Eurocodes</h3>
                <p className="text-slate-400 leading-relaxed mb-8">
                  Nos calculs d'armature métallique et d'épaisseur de dalles béton armé suivent scrupuleusement les Eurocodes 2. Nous garantissons une résistance face aux charges et aux séismes.
                </p>
              </div>
              <Link to="/services" className="text-orange-500 font-bold text-sm flex items-center gap-1 hover:gap-2 transition-all mt-auto group-hover:text-amber-400">
                Découvrir Nos Solutions <ChevronRight size={16} />
              </Link>
            </div>

            {/* Card 3 */}
            <div className="glassmorphism p-8 md:p-10 rounded-3xl hover:border-orange-500/30 transition-all duration-500 group relative overflow-hidden flex flex-col justify-between">
              <div className="absolute top-0 right-0 w-24 h-24 bg-orange-600/5 rounded-full blur-2xl pointer-events-none group-hover:bg-orange-600/10 transition-all"></div>
              <div>
                <div className="w-14 h-14 bg-gradient-to-tr from-orange-600 to-amber-500 text-white rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-orange-600/20 group-hover:scale-110 transition-transform">
                  <Building size={26} />
                </div>
                <h3 className="text-2xl font-heading font-bold text-white mb-4">Transparence Budgétaire</h3>
                <p className="text-slate-400 leading-relaxed mb-8">
                  Pas de surcoût imprévu. Nos devis descriptifs quantitatifs détaillent chaque sac de ciment et barre de fer. Vous payez la juste valeur technique de la construction.
                </p>
              </div>
              <Link to="/about" className="text-orange-500 font-bold text-sm flex items-center gap-1 hover:gap-2 transition-all mt-auto group-hover:text-amber-400">
                Notre Philosophie de A à Z <ChevronRight size={16} />
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE SPECIALTIES SHOWROOM */}
      <section className="py-28 bg-slate-900/50 border-y border-white/5 relative">
        <div className="container mx-auto px-4 md:px-6">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-orange-500 text-xs uppercase tracking-widest font-extrabold">Notre Savoir-Faire Industriel</span>
            <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-white mt-4 mb-6">Domaines d'Expertise Majeurs</h2>
            <p className="text-slate-400">Cliquez sur nos catégories techniques pour explorer nos méthodes et solutions de construction.</p>
          </div>

          {/* Interactive tabs bar */}
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            <button
              onClick={() => setActiveTab('standing')}
              className={`px-6 py-3.5 rounded-xl font-heading font-bold text-sm uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === 'standing' 
                  ? 'bg-gradient-to-r from-orange-600 to-orange-500 text-white shadow-lg shadow-orange-500/25'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-white/5'
              }`}
            >
              Architecture & Standing
            </button>
            <button
              onClick={() => setActiveTab('civil')}
              className={`px-6 py-3.5 rounded-xl font-heading font-bold text-sm uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === 'civil' 
                  ? 'bg-gradient-to-r from-orange-600 to-orange-500 text-white shadow-lg shadow-orange-500/25'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-white/5'
              }`}
            >
              Génie Civil & Commercial
            </button>
            <button
              onClick={() => setActiveTab('wetlands')}
              className={`px-6 py-3.5 rounded-xl font-heading font-bold text-sm uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === 'wetlands' 
                  ? 'bg-gradient-to-r from-orange-600 to-orange-500 text-white shadow-lg shadow-orange-500/25'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-white/5'
              }`}
            >
              ⚠️ Zones Marécageuses (Spécialité)
            </button>
          </div>

          {/* Interactive Tabs Content with Framer Motion */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="grid lg:grid-cols-12 gap-12 items-center"
            >
              <div className="lg:col-span-7 space-y-6">
                
                {activeTab === 'standing' && (
                  <>
                    <h3 className="text-3xl font-heading font-extrabold text-white">Résidences Privées et Villas de Standing</h3>
                    <p className="text-slate-400 leading-relaxed">
                      Nous donnons vie à vos projets de villas haut de gamme, mariant esthétique contemporaine et confort structurel absolu. Nehemie House prend en charge le design d'intérieur, les calculs de portée, et les finitions luxueuses.
                    </p>
                    <ul className="space-y-3.5 text-slate-300">
                      <li className="flex items-center gap-3"><CheckCircle2 size={18} className="text-orange-500" /> Architecture personnalisée 3D (plans et modélisations immersives)</li>
                      <li className="flex items-center gap-3"><CheckCircle2 size={18} className="text-orange-500" /> Matériaux de finition importés premium (carrelage, vitrerie, robinetterie)</li>
                      <li className="flex items-center gap-3"><CheckCircle2 size={18} className="text-orange-500" /> Isolation thermique et phonique adaptée au climat tropical</li>
                      <li className="flex items-center gap-3"><CheckCircle2 size={18} className="text-orange-500" /> Piscines en béton armé et aménagements extérieurs paysagers</li>
                    </ul>
                  </>
                )}

                {activeTab === 'civil' && (
                  <>
                    <h3 className="text-3xl font-heading font-extrabold text-white">Immeubles R+X et Espaces Commerciaux</h3>
                    <p className="text-slate-400 leading-relaxed">
                      Des complexes commerciaux aux immeubles de bureaux corporatifs ou appartements locatifs. Nos ingénieurs conçoivent des structures rigoureuses optimisées pour le rendement spatial et la durabilité d'exploitation.
                    </p>
                    <ul className="space-y-3.5 text-slate-300">
                      <li className="flex items-center gap-3"><CheckCircle2 size={18} className="text-orange-500" /> Respect strict des normes ERP (Établissements Recevant du Public)</li>
                      <li className="flex items-center gap-3"><CheckCircle2 size={18} className="text-orange-500" /> Structures en béton haute résistance ou charpentes métalliques</li>
                      <li className="flex items-center gap-3"><CheckCircle2 size={18} className="text-orange-500" /> Conception de parkings sous-sol étanches et cages d'ascenseurs</li>
                      <li className="flex items-center gap-3"><CheckCircle2 size={18} className="text-orange-500" /> Planification technique et coordination avec les bureaux de contrôle</li>
                    </ul>
                  </>
                )}

                {activeTab === 'wetlands' && (
                  <>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-500 text-xs font-bold border border-amber-500/20">
                      Savoir-Faire Unique au Cameroun
                    </div>
                    <h3 className="text-3xl font-heading font-extrabold text-white">Ingénierie Spéciale en Milieux Aquatiques et Sols Saturés</h3>
                    <p className="text-slate-400 leading-relaxed">
                      Douala comporte de nombreuses zones de marécages (Makepe, Logpom, Bonamoussadi). Bâtir sur ces terrains nécessite une maîtrise technologique absolue pour éviter les affaissements ultérieurs ou les remontées d'humidité extrêmes. Nehemie House est le spécialiste incontournable de ces défis.
                    </p>
                    <ul className="space-y-3.5 text-slate-300">
                      <li className="flex items-center gap-3"><CheckCircle2 size={18} className="text-orange-500" /> Mise en œuvre de <strong>Radiers Généraux Renforcés</strong> avec voiles d'étanchéité</li>
                      <li className="flex items-center gap-3"><CheckCircle2 size={18} className="text-orange-500" /> Fondation par <strong>Pieux forés en béton armé</strong> ou micro-pieux ancrés sur roche</li>
                      <li className="flex items-center gap-3"><CheckCircle2 size={18} className="text-orange-500" /> Systèmes de drainage périphériques actifs et isolation hydrofuge double couche</li>
                      <li className="flex items-center gap-3"><CheckCircle2 size={18} className="text-orange-500" /> Traitement anti-corrosion des aciers contre la salinité et l'acidité des eaux souterraines</li>
                    </ul>
                  </>
                )}

                <div className="pt-6">
                  <Link 
                    to="/services" 
                    className="inline-flex items-center gap-2 text-white font-bold bg-slate-900 border border-white/10 px-6 py-3 rounded-xl hover:border-orange-500 transition-colors"
                  >
                    Voir le Détail des Spécifications <ArrowRight size={16} />
                  </Link>
                </div>
              </div>

              {/* Dynamic Image frame */}
              <div className="lg:col-span-5 relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-orange-500 to-amber-400 rounded-3xl blur-[30px] opacity-10"></div>
                <div className="rounded-3xl border border-white/10 overflow-hidden aspect-[4/3] shadow-2xl relative bg-slate-950">
                  {activeTab === 'standing' && (
                    <img 
                      src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1500&auto=format&fit=crop" 
                      alt="Villa Standing" 
                      className="w-full h-full object-cover"
                    />
                  )}
                  {activeTab === 'civil' && (
                    <img 
                      src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1500&auto=format&fit=crop" 
                      alt="Génie Civil" 
                      className="w-full h-full object-cover"
                    />
                  )}
                  {activeTab === 'wetlands' && (
                    <img 
                      src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1500&auto=format&fit=crop" 
                      alt="Zone Marecageuse" 
                      className="w-full h-full object-cover"
                    />
                  )}
                  <div className="absolute bottom-4 left-4 z-20 bg-slate-950/80 backdrop-blur px-3 py-1.5 rounded-lg border border-white/10 text-xs font-bold text-orange-500 uppercase tracking-widest">
                    Chantier Contrôlé
                  </div>
                </div>
              </div>

            </motion.div>
          </AnimatePresence>

        </div>
      </section>

      {/* 5. LE PARCOURS NEHEMIE (TIMELINE METHODOLOGY) */}
      <section className="py-28 bg-slate-950 relative">
        <div className="container mx-auto px-4 md:px-6">
          
          <div className="max-w-3xl mb-20">
            <span className="text-orange-500 text-xs uppercase tracking-widest font-extrabold block mb-3">Rigueur & Processus</span>
            <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-white mb-6 tracking-tight">Le Déroulement de Votre Projet</h2>
            <p className="text-lg text-slate-400">
              Un suivi rigoureux étape par étape pour garantir la transparence des coûts et la robustesse structurelle de votre bâtiment.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { num: '01', title: 'Étude Géotechnique', desc: 'Analyse mécanique obligatoire du sol avec notre laboratoire d\'étude partenaire pour valider le niveau d\'assise rocheuse stable.' },
              { num: '02', title: 'Architecture & Modélisation', desc: 'Conception personnalisée des plans intérieurs/extérieurs et modélisation 3D photoréaliste de votre future structure.' },
              { num: '03', title: 'Calcul Structure Beton', desc: 'Notre ingénieur structure émet les notes de calculs ferraillage et béton aux normes Eurocode 2 pour le gros œuvre.' },
              { num: '04', title: 'Excavation & Fondations', desc: 'Terrassement et coulage des fondations adaptées (radier renforcé hydrofuge ou pieux) avec drainage en cas de nappe phréatique haute.' },
              { num: '05', title: 'Élévation & Second Œuvre', desc: 'Bâtiment hors d\'eau / hors d\'air, élévation des murs, toitures, charpentes, suivi des réseaux plomberie/électricité.' },
              { num: '06', title: 'Finitions de Luxe & Remise', desc: 'Plâtres lissés, pose des carrelages, peintures haute qualité, audits techniques intérieurs et livraison des clés avec garanties.' },
            ].map((step, idx) => (
              <div key={idx} className="glassmorphism p-8 rounded-3xl border border-white/5 hover:border-orange-500/20 transition-all duration-300 group">
                <div className="flex justify-between items-start mb-6">
                  <div className="text-4xl font-heading font-black text-slate-800 group-hover:text-orange-500/20 transition-colors">{step.num}</div>
                  <div className="w-8 h-8 rounded-full bg-slate-900 border border-white/5 flex items-center justify-center text-xs text-orange-500 font-bold">✓</div>
                </div>
                <h3 className="text-xl font-heading font-bold text-white mb-3">{step.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 6. INTERACTIVE ESTIMATION ESTIMATOR (SIMULATEUR DE PROJET) */}
      <section className="py-28 bg-slate-900/40 border-y border-white/5 relative">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-12 gap-16 items-center">
            
            {/* Explanatory text */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-1.5 text-xs text-orange-500 font-extrabold uppercase tracking-widest">
                <Calculator size={14} />
                <span>Outil de Planification</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-white tracking-tight leading-tight">
                Simulez la Complexité de Votre Ouvrage en Temps Réel.
              </h2>
              <p className="text-slate-400 leading-relaxed">
                Notre simulateur technique évalue le niveau de complexité structurelle, définit les types de fondations préconisés et estime le délai de livraison requis selon les spécificités de votre terrain à Douala ou ailleurs au Cameroun.
              </p>
              <div className="p-6 glassmorphism rounded-2xl border-l-4 border-orange-500">
                <p className="text-xs text-slate-400 italic">
                  * Note technique : Ce simulateur fournit une pré-évaluation basée sur nos données empiriques régionales. Une étude géotechnique réelle reste obligatoire avant tout début de chantier physique.
                </p>
              </div>
            </div>

            {/* Interactive Calculator Box */}
            <div className="lg:col-span-7">
              <div className="glassmorphism p-8 md:p-10 rounded-3xl border border-white/10 shadow-2xl relative">
                <h3 className="text-2xl font-heading font-bold text-white mb-8 flex items-center gap-2">
                  <HardHat className="text-orange-500" />
                  Simulateur Structurel Nehemie House
                </h3>
                
                <div className="space-y-8">
                  {/* Project Type */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">1. Type de Structure</label>
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { id: 'villa', label: 'Villa / Duplex' },
                        { id: 'building', label: 'Immeuble Locatif' },
                        { id: 'commercial', label: 'Espace Commercial' },
                      ].map((t) => (
                        <button
                          key={t.id}
                          onClick={() => setProjectType(t.id as any)}
                          className={`py-3.5 px-3 rounded-xl text-xs font-bold uppercase transition-all cursor-pointer text-center ${
                            projectType === t.id 
                              ? 'bg-orange-500 text-white shadow-md'
                              : 'bg-slate-950 text-slate-400 hover:text-white border border-white/5'
                          }`}
                        >
                          {t.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Surface Area (Slider) */}
                  <div>
                    <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">
                      <span>2. Surface Estimée</span>
                      <span className="text-orange-500 text-sm font-black">{surface} m²</span>
                    </div>
                    <input 
                      type="range" 
                      min="100" 
                      max="1000" 
                      step="50"
                      value={surface} 
                      onChange={(e) => setSurface(Number(e.target.value))}
                      className="w-full accent-orange-500 h-2 bg-slate-950 rounded-lg cursor-pointer"
                    />
                    <div className="flex justify-between text-[10px] text-slate-600 mt-2 font-bold">
                      <span>100 m²</span>
                      <span>500 m²</span>
                      <span>1000 m²</span>
                    </div>
                  </div>

                  {/* Soil Type (Dry vs Wet/Wetlands) */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">3. État Géotechnique du Terrain</label>
                    <div className="grid grid-cols-2 gap-4">
                      <button
                        onClick={() => setSoilType('dry')}
                        className={`py-4 px-4 rounded-xl text-xs font-bold uppercase transition-all cursor-pointer flex flex-col items-center gap-1.5 ${
                          soilType === 'dry' 
                            ? 'bg-orange-500/10 text-orange-500 border border-orange-500/40'
                            : 'bg-slate-950 text-slate-400 hover:text-white border border-white/5'
                        }`}
                      >
                        <span className="text-lg">⛰️</span>
                        <span>Terrain Sec & Stable</span>
                      </button>
                      <button
                        onClick={() => setSoilType('wet')}
                        className={`py-4 px-4 rounded-xl text-xs font-bold uppercase transition-all cursor-pointer flex flex-col items-center gap-1.5 ${
                          soilType === 'wet' 
                            ? 'bg-orange-500/10 text-orange-500 border border-orange-500/40'
                            : 'bg-slate-950 text-slate-400 hover:text-white border border-white/5'
                        }`}
                      >
                        <span className="text-lg">💦</span>
                        <span>Terrain Marécageux / Humide</span>
                      </button>
                    </div>
                  </div>

                  {/* Results Panel */}
                  <div className="bg-slate-950 p-6 rounded-2xl border border-white/5 space-y-4">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500 border-b border-white/5 pb-2">Rapport de Synthèse Technique</h4>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <span className="text-[10px] uppercase font-bold text-slate-500 block">Complexité Structurelle</span>
                        <span className="text-sm font-extrabold text-white">{estimates.complexity}</span>
                      </div>
                      <div>
                        <span className="text-[10px] uppercase font-bold text-slate-500 block">Délai Estimé de Chantier</span>
                        <span className="text-sm font-extrabold text-orange-500">{estimates.duration}</span>
                      </div>
                    </div>
                    
                    <div className="pt-2 border-t border-white/5">
                      <span className="text-[10px] uppercase font-bold text-slate-500 block mb-1">Fondations Préconisées</span>
                      <span className="text-xs font-extrabold text-white bg-slate-900 border border-white/10 px-3 py-2 rounded-lg block mt-1">
                        🛠️ {estimates.foundation}
                      </span>
                    </div>
                  </div>

                  {/* WhatsApp Pre-filled link generation with calculation values */}
                  <a
                    href={`https://wa.me/237676788614?text=Bonjour%20Nehemie%20House%2C%20je%20souhaite%20un%20devis%20pour%20un%20projet%20de%20type%20${projectType === 'villa' ? 'Villa/Duplex' : projectType === 'building' ? 'Immeuble' : 'Espace%20Commercial'}%20de%20${surface}m2%20sur%20terrain%20${soilType === 'wet' ? 'mar%C3%A9cageux' : 'sec'}.%20Merci%20de%20me%20recontacter.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full text-center py-4 bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-500 hover:to-orange-400 text-white text-xs uppercase tracking-wider font-bold rounded-xl block transition-all hover:scale-[1.01]"
                  >
                    Envoyer ce rapport technique par WhatsApp 💬
                  </a>

                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 7. FAQ ACCORDION SECTION */}
      <section className="py-28 bg-slate-950 relative">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-12 gap-16">
            
            {/* Header info */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-orange-500 text-xs uppercase tracking-widest font-extrabold block">FAQ Technique</span>
              <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-white tracking-tight leading-tight">
                Foire Aux Questions BTP Cameroun.
              </h2>
              <p className="text-slate-400 leading-relaxed">
                Nos ingénieurs répondent en toute transparence aux interrogations courantes concernant la construction, les sols et le suivi réglementaire au Cameroun.
              </p>
              <div className="pt-4">
                <Link to="/contact" className="inline-flex items-center gap-2 text-orange-500 font-bold hover:text-white transition-colors group">
                  Poser une autre question
                  <ArrowRight size={16} className="group-hover:translate-x-1.5 transition-transform" />
                </Link>
              </div>
            </div>

            {/* Accordions */}
            <div className="lg:col-span-7 space-y-4">
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div 
                    key={idx} 
                    className="glassmorphism rounded-2xl border border-white/5 overflow-hidden transition-all duration-300"
                  >
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full text-left p-6 md:p-8 flex justify-between items-center gap-4 cursor-pointer hover:bg-white/5 transition-colors"
                    >
                      <h3 className="text-md md:text-lg font-heading font-bold text-white flex items-start gap-2.5">
                        <HelpCircle size={20} className="text-orange-500 shrink-0 mt-0.5" />
                        {faq.q}
                      </h3>
                      <ChevronDown 
                        size={20} 
                        className={`text-slate-500 transition-transform duration-300 shrink-0 ${isOpen ? 'rotate-180 text-orange-500' : ''}`} 
                      />
                    </button>
                    
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <div className="px-6 md:px-8 pb-6 md:pb-8 text-sm md:text-md text-slate-400 leading-relaxed pl-6 md:pl-[38px] border-t border-white/5 pt-4">
                            {faq.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

          </div>
        </div>
      </section>

      {/* 8. DYNAMIC FINAL CALL-TO-ACTION */}
      <section className="py-24 relative overflow-hidden bg-slate-900 border-t border-white/5">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-orange-600/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="container relative mx-auto px-4 md:px-6 text-center max-w-4xl z-10 space-y-8">
          <Award size={48} className="text-orange-500 mx-auto" />
          <h2 className="text-3xl md:text-6xl font-heading font-black text-white tracking-tight">Prêt à bâtir votre projet ?</h2>
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Profitez de l'ingénierie et de l'encadrement technique d'un cabinet professionnel. Étude de faisabilité gratuite et devis détaillé.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <Link 
              to="/contact" 
              className="px-8 py-4 bg-gradient-to-r from-orange-600 to-orange-500 text-white font-bold rounded-xl uppercase tracking-wider text-xs transition-all hover:scale-[1.02]"
            >
              Faire une Demande de Devis
            </Link>
            <a 
              href="tel:+237676788614"
              className="px-8 py-4 bg-slate-950 border border-white/10 hover:border-white/20 text-white font-bold rounded-xl uppercase tracking-wider text-xs transition-all"
            >
              Appeler le Bureau d'Étude
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
