import { motion } from 'motion/react';
import { Target, Lightbulb, HeartHandshake, CheckCircle2, ShieldCheck, Users, Milestone, Award } from 'lucide-react';

export default function About() {
  const leadership = [
    {
      name: "Ing. Samuel Tchouta",
      role: "Fondateur & Directeur Général Technique",
      desc: "Ingénieur Civil diplômé de l'ENSP (École Nationale Supérieure Polytechnique de Yaoundé). 15+ ans de chantiers en calcul de structures béton armé et gros œuvre.",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1000&auto=format&fit=crop"
    },
    {
      name: "Arch. Leelou Flavel",
      role: "Directrice du Pôle Architecture & Design 3D",
      desc: "Architecte D.P.L.G. Spécialisée en design résidentiel contemporain et modélisation de standing pour les grands projets de villas et d'immeubles corporatifs.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1000&auto=format&fit=crop"
    },
    {
      name: "Dr. Pierre Ndoumbe",
      role: "Responsable de la Division Géotechnique & Sols",
      desc: "Docteur en Mécanique des Sols. Ancien consultant auprès des ministères des travaux publics. Expert incontournable des fondations sur pieux en zones saturées.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=1000&auto=format&fit=crop"
    },
    {
      name: "Mme Sandra Eboua",
      role: "Directrice Administrative & Gestion de Projets",
      desc: "Spécialiste de la planification budgétaire et du respect réglementaire (permis de bâtir, conformité administrative, assurances décennales).",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1000&auto=format&fit=crop"
    }
  ];

  return (
    <div className="w-full">
      
      {/* 1. HEADER */}
      <section className="relative bg-slate-950 py-24 md:py-36 overflow-hidden">
        {/* Background Image Banner */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1541881451972-bafe2a900dc2?q=80&w=2000&auto=format&fit=crop" 
            alt="Ingénierie BTP" 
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
            <span className="text-orange-500 text-xs uppercase tracking-widest font-extrabold block mb-3">Qui Sommes-Nous ?</span>
            <h1 className="text-4xl md:text-7xl font-heading font-black text-white leading-tight mb-6">
              Bâtir le Cameroun avec une <span className="text-gradient-orange-gold font-black">Rigueur Scientifique</span>.
            </h1>
            <p className="text-lg md:text-xl text-slate-300 leading-relaxed max-w-3xl">
              Nehemie House n'est pas un simple constructeur. Nous sommes un cabinet d'ingénierie et d'architecture qui allie la maîtrise technique du génie civil à une rigueur administrative totale, protégeant vos investissements à vie.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. STORY & APPROACH */}
      <section className="py-28 bg-slate-950 border-t border-white/5">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-12 gap-16 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <span className="text-orange-500 text-xs uppercase tracking-widest font-extrabold block">Notre Genèse</span>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-white">Dompter la Complexité Technique du Sol Camerounais</h2>
              <p className="text-slate-400 leading-relaxed">
                Fondé par une synergie d'ingénieurs et d'architectes à Douala, Nehemie House est née du constat que de trop nombreux ouvrages subissaient des tassements structurels, des fissures majeures ou des infiltrations d'eau en raison d'une mauvaise évaluation des sols.
              </p>
              <p className="text-slate-400 leading-relaxed">
                Notre cabinet s'est rapidement imposé comme la référence pour la sécurisation des constructions en zones sensibles et marécageuses. Grâce à nos modélisations 3D d'une part, et nos calculs stricts béton armé aux Eurocodes d'autre part, nous redéfinissons la confiance immobilière au Cameroun.
              </p>
              
              <div className="grid grid-cols-2 gap-6 pt-4 border-t border-white/5">
                <div>
                  <h4 className="text-white font-heading font-bold text-lg flex items-center gap-2">
                    <ShieldCheck size={20} className="text-orange-500" />
                    Zéro Risque
                  </h4>
                  <p className="text-xs text-slate-500 mt-1">Études géotechniques préalables systématiques de tous nos terrains.</p>
                </div>
                <div>
                  <h4 className="text-white font-heading font-bold text-lg flex items-center gap-2">
                    <Award size={20} className="text-orange-500" />
                    Calcul Eurocode
                  </h4>
                  <p className="text-xs text-slate-500 mt-1">Notes de calcul d'armatures dimensionnées contre toute rupture.</p>
                </div>
              </div>
            </div>

            {/* Graphical Image Grid */}
            <div className="lg:col-span-6 grid grid-cols-2 gap-4 relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-orange-500 to-amber-500 rounded-3xl blur-[40px] opacity-10 pointer-events-none"></div>
              <img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1000&auto=format&fit=crop" alt="Chantier de construction" className="rounded-3xl object-cover h-72 w-full border border-white/10 shadow-2xl relative z-10" />
              <img src="https://images.unsplash.com/photo-1541881451972-bafe2a900dc2?q=80&w=1000&auto=format&fit=crop" alt="Plans d'architecture" className="rounded-3xl object-cover h-72 w-full border border-white/10 shadow-2xl translate-y-8 relative z-10" />
            </div>

          </div>
        </div>
      </section>

      {/* 3. LABORATORY NETWORK & COOPERATION (ENTERPRISE CREDIBILITY) */}
      <section className="py-28 bg-slate-900/40 border-y border-white/5">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mb-16">
            <span className="text-orange-500 text-xs uppercase tracking-widest font-extrabold block mb-3">Fiabilité Scientifique</span>
            <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-white tracking-tight">Coopération et Laboratoires Partenaires</h2>
            <p className="text-slate-400 mt-4 leading-relaxed">
              Pour assurer l'objectivité de nos préconisations géotechniques, Nehemie House travaille en étroite relation avec des organismes d'audits et des laboratoires nationaux certifiés.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="glassmorphism p-8 rounded-2xl border border-white/5">
              <h3 className="text-lg font-heading font-bold text-white mb-2">1. Prélèvements & Carottages</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Avant de couler le premier mètre cube de béton, nous extrayons des carottes de sol à des profondeurs de 5 à 20 mètres pour évaluer la succession géologique et la présence d'eau.
              </p>
            </div>
            <div className="glassmorphism p-8 rounded-2xl border border-white/5">
              <h3 className="text-lg font-heading font-bold text-white mb-2">2. Audits Mécaniques Labo</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Nos échantillons de sol sont analysés (essai triaxial, limites d'Atterberg, granulométrie) avec des laboratoires agréés (type <strong>Labogen</strong> ou <strong>MIPROMALO</strong>) pour en certifier la compressibilité.
              </p>
            </div>
            <div className="glassmorphism p-8 rounded-2xl border border-white/5">
              <h3 className="text-lg font-heading font-bold text-white mb-2">3. Essais Éprouvettes Béton</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Pendant le coulage, nous réalisons des essais d'écrasement à 7, 14 et 28 jours en laboratoire officiel pour garantir que le béton atteint bien la résistance contractuelle (ex: B25, B30).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CORE VALUES */}
      <section className="py-28 bg-slate-950">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <span className="text-orange-500 text-xs uppercase tracking-widest font-extrabold">Notre Charte d'Engagement</span>
            <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-white mt-4 mb-4">Nos Valeurs Fondamentales</h2>
            <p className="text-slate-400">Des principes d'ingénieurs appliqués avec rigueur au quotidien.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            
            <div className="glassmorphism p-8 md:p-10 rounded-3xl border border-white/5 hover:border-orange-500/20 transition-all duration-300">
              <div className="w-12 h-12 bg-orange-500/10 text-orange-500 rounded-xl flex items-center justify-center mb-6 border border-orange-500/20">
                <Target size={24} />
              </div>
              <h3 className="text-xl font-heading font-bold mb-3 text-white">Rigueur & Zéro Tolérance</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Pas de compromis. Si les plans exigent des barres de fer de 12mm de haute adhérence, nous rejetons systématiquement tout matériau de 10mm ou de qualité inférieure.
              </p>
            </div>

            <div className="glassmorphism p-8 md:p-10 rounded-3xl border border-white/5 hover:border-orange-500/20 transition-all duration-300">
              <div className="w-12 h-12 bg-orange-500/10 text-orange-500 rounded-xl flex items-center justify-center mb-6 border border-orange-500/20">
                <HeartHandshake size={24} />
              </div>
              <h3 className="text-xl font-heading font-bold mb-3 text-white">Intégrité & Transparence</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Un espace client dédié et un canal WhatsApp actif partagent tous les reçus de ciment, fer et heures de travail de manière limpide.
              </p>
            </div>

            <div className="glassmorphism p-8 md:p-10 rounded-3xl border border-white/5 hover:border-orange-500/20 transition-all duration-300">
              <div className="w-12 h-12 bg-orange-500/10 text-orange-500 rounded-xl flex items-center justify-center mb-6 border border-orange-500/20">
                <Lightbulb size={24} />
              </div>
              <h3 className="text-xl font-heading font-bold mb-3 text-white">Innovation Structurelle</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Veille permanente sur les hydrofuges de masse, les voiles d'étanchéité et les techniques modernes pour minimiser l'humidité ascensionnelle.
              </p>
            </div>

          </div>
        </div>
      </section>
      
      {/* 5. LEADERSHIP & TECHNICAL TEAM */}
      <section className="py-28 bg-slate-950 border-t border-white/5">
        <div className="container mx-auto px-4 md:px-6">
          
          <div className="max-w-3xl mb-20">
            <span className="text-orange-500 text-xs uppercase tracking-widest font-extrabold block mb-3">Notre Capital Humain</span>
            <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-white tracking-tight">Le Bureau d'Étude & Direction</h2>
            <p className="text-slate-400 mt-4">
              Des experts du génie civil et de l'architecture engagés dans le succès et la durabilité de vos projets.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {leadership.map((member, idx) => (
              <div key={idx} className="glassmorphism rounded-3xl overflow-hidden border border-white/5 group hover:border-orange-500/20 transition-all duration-300">
                <div className="aspect-[4/5] relative overflow-hidden bg-slate-900">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 mix-blend-luminosity group-hover:mix-blend-normal"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
                  
                  {/* Title overlay */}
                  <div className="absolute bottom-4 left-4 right-4 z-20">
                    <h4 className="text-white font-heading font-bold text-lg leading-tight">{member.name}</h4>
                    <p className="text-orange-500 text-xs font-semibold mt-1">{member.role}</p>
                  </div>
                </div>
                
                <div className="p-6">
                  <p className="text-xs text-slate-400 leading-relaxed">{member.desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
    </div>
  );
}

