import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Lightbulb, AlertTriangle, Search, Zap, Activity, EyeOff, BarChart3, Wallet, Leaf, CheckCircle2 } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen bg-background text-text-light selection:bg-primary/20 font-inter">
      <Navbar />

      <main className="pt-24 pb-16">
        
        {/* Section 1: Introduction / Definitions (Image 1) */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="relative mb-16">
            <div className="absolute -top-10 -left-10 w-32 h-32 bg-primary/20 rounded-full blur-3xl opacity-20"></div>
            <h2 className="text-3xl md:text-5xl font-bold text-text-main mb-6">
              De quoi <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">parle-t-on ?</span>
            </h2>
            <p className="text-xl text-text-muted max-w-3xl">
              Comprendre l'évolution de la connectivité et de l'intelligence industrielle.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {/* IoT */}
            <div className="bg-surface/50 border border-border rounded-2xl p-8 backdrop-blur-sm hover:border-primary/50 transition-all duration-300 group">
              <div className="h-12 w-12 rounded-lg bg-blue-500/10 flex items-center justify-center mb-6 text-blue-400 group-hover:scale-110 transition-transform">
                <span className="font-bold text-xl">IoT</span>
              </div>
              <h3 className="text-2xl font-bold text-text-main mb-4">Internet of Things</h3>
              <p className="text-text-muted leading-relaxed">
                Systèmes de maison intelligente (tels que l'éclairage et la climatisation contrôlés par smartphone), 
                dispositifs portables surveillant les données de santé, améliorant le confort de la vie quotidienne.
              </p>
            </div>

            {/* IIoT */}
            <div className="bg-surface/50 border border-border rounded-2xl p-8 backdrop-blur-sm hover:border-primary/50 transition-all duration-300 group">
              <div className="h-12 w-12 rounded-lg bg-green-500/10 flex items-center justify-center mb-6 text-green-400 group-hover:scale-110 transition-transform">
                <span className="font-bold text-xl">IIoT</span>
              </div>
              <h3 className="text-2xl font-bold text-text-main mb-4">Industrial IoT</h3>
              <p className="text-text-muted leading-relaxed">
                Connexion des équipements de lignes de production dans l'industrie afin de permettre la surveillance 
                en temps réel et la maintenance prédictive, de réduire les temps d'arrêt et d'améliorer l'efficacité 
                de la production.
              </p>
            </div>

            {/* AIoT */}
            <div className="bg-surface/50 border border-primary/20 rounded-2xl p-8 backdrop-blur-sm hover:border-primary transition-all duration-300 transform md:-translate-y-4 shadow-[0_0_30px_rgba(34,211,238,0.1)] group relative overflow-hidden">
               <div className="absolute top-0 right-0 w-24 h-24 bg-primary/10 rounded-bl-full -mr-10 -mt-10"></div>
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform">
                <span className="font-bold text-xl">AIoT</span>
              </div>
              <h3 className="text-2xl font-bold text-text-main mb-4">Artificial Intelligence of Things</h3>
              <p className="text-text-muted leading-relaxed">
                Combinaison de l'IIoT et de l'IA : les capteurs collectent les données, l'IA les analyse et ajuste 
                automatiquement les flux, ou prédit les défaillances des machines pour planifier automatiquement les interventions.
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-orange-500/10 to-transparent border-l-4 border-orange-500 p-6 rounded-r-lg">
            <h4 className="text-orange-400 font-bold mb-2">4ème Révolution Industrielle (4IR)</h4>
            <p className="text-text-muted">
              Fusion IoT, IA, Cloud/Edge, Jumeaux numériques... = Systèmes industriels <span className="text-text-main font-semibold">intelligents, connectés et autonomes</span>. 
              <br/>
              <span className="text-orange-400 font-bold mt-2 inline-block">→ Opportunité de "leapfrogging" pour l'Afrique.</span>
            </p>
          </div>
        </section>

        {/* Section 2: Problématique & Opportunité (Image 2) */}
        <section className="bg-surface/30 py-24 border-y border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold text-text-main mb-4">
                Problématique & <span className="text-primary">Opportunité</span>
              </h2>
              <p className="text-xl text-text-muted">Pourquoi ce Projet Maintenant ?</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative">
              {/* Connecting arrows for desktop */}
              <div className="hidden lg:block absolute top-1/2 left-1/3 transform -translate-y-1/2 -translate-x-1/2 text-text-main/10">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14m-7-7 7 7-7 7"/></svg>
              </div>
              <div className="hidden lg:block absolute top-1/2 right-1/3 transform -translate-y-1/2 translate-x-1/2 text-text-main/10">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14m-7-7 7 7-7 7"/></svg>
              </div>

              {/* Col 1: Constat */}
              <div className="bg-background border border-border rounded-2xl p-8 hover:border-orange-500/50 transition-colors duration-300">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-orange-500/10 rounded-lg">
                    <AlertTriangle className="text-orange-500" size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-text-main">Le Constat Industriel</h3>
                </div>
                <p className="text-sm text-text-muted mb-6 font-mono">Contexte Africain & Sénégalais</p>
                
                <ul className="space-y-6">
                  <li className="flex gap-4">
                    <Zap className="text-orange-500 flex-shrink-0 mt-1" size={18} />
                    <div>
                      <h4 className="text-text-main font-semibold">Coûts Énergétiques</h4>
                      <p className="text-sm text-text-muted mt-1">Postes de dépenses majeurs pesant sur la compétitivité.</p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <Activity className="text-orange-500 flex-shrink-0 mt-1" size={18} />
                    <div>
                      <h4 className="text-text-main font-semibold">Maintenance Réactive</h4>
                      <p className="text-sm text-text-muted mt-1">Pannes subies, arrêts non planifiés coûteux, pas d'anticipation.</p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <EyeOff className="text-orange-500 flex-shrink-0 mt-1" size={18} />
                    <div>
                      <h4 className="text-text-main font-semibold">Aveuglement</h4>
                      <p className="text-sm text-text-muted mt-1">Données existantes mais inexploitées (silos), décisions basées sur l'intuition.</p>
                    </div>
                  </li>
                </ul>
                <div className="mt-8 pt-4 border-t border-border">
                    <div className="text-orange-400 text-sm font-semibold flex items-center justify-center p-2 rounded bg-orange-500/5 border border-orange-500/20">
                        ↓ Compétitivité limitée
                    </div>
                </div>
              </div>

              {/* Col 2: Besoin */}
              <div className="bg-background border border-border rounded-2xl p-8 hover:border-blue-500/50 transition-colors duration-300">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-blue-500/10 rounded-lg">
                    <Search className="text-blue-500" size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-text-main">Le Besoin Urgent</h3>
                </div>
                <p className="text-sm text-text-muted mb-6 font-mono">Ce que veulent les industriels</p>
                
                <ul className="space-y-6">
                  <li className="flex gap-4">
                    <BarChart3 className="text-blue-500 flex-shrink-0 mt-1" size={18} />
                    <div>
                      <h4 className="text-text-main font-semibold">Visibilité Immédiate</h4>
                      <p className="text-sm text-text-muted mt-1">Savoir ce qui se passe en temps réel, sans attendre la fin du mois.</p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <Wallet className="text-blue-500 flex-shrink-0 mt-1" size={18} />
                    <div>
                      <h4 className="text-text-main font-semibold">Accessibilité (OPEX)</h4>
                      <p className="text-sm text-text-muted mt-1">Solutions frugales sans investissement initial (CAPEX) prohibitif.</p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <Leaf className="text-blue-500 flex-shrink-0 mt-1" size={18} />
                    <div>
                      <h4 className="text-text-main font-semibold">Conformité ESG</h4>
                      <p className="text-sm text-text-muted mt-1">Pression croissante pour réduire l'empreinte carbone et optimiser les ressources.</p>
                    </div>
                  </li>
                </ul>
                 <div className="mt-8 pt-4 border-t border-border">
                    <div className="text-blue-400 text-sm font-semibold flex items-center justify-center p-2 rounded bg-blue-500/5 border border-blue-500/20">
                        ◎ Besoin de pragmatisme
                    </div>
                </div>
              </div>

               {/* Col 3: Opportunité */}
               <div className="bg-background border border-primary/20 rounded-2xl p-8 shadow-[0_0_20px_rgba(34,211,238,0.1)] relative overflow-hidden">
                <div className="absolute top-0 right-0 w-20 h-20 bg-primary/10 rounded-bl-full -mr-8 -mt-8"></div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Lightbulb className="text-primary" size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-text-main">Notre Opportunité</h3>
                </div>
                <p className="text-sm text-text-muted mb-6 font-mono">La réponse MVP AIoT</p>
                
                <ul className="space-y-6">
                  <li className="flex gap-4">
                    <CheckCircle2 className="text-primary flex-shrink-0 mt-1" size={18} />
                    <div>
                      <h4 className="text-text-main font-semibold">Technologie Accessible</h4>
                      <p className="text-sm text-text-muted mt-1">L'IoT et l'IA sont matures et abordables (Edge Computing).</p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <CheckCircle2 className="text-primary flex-shrink-0 mt-1" size={18} />
                    <div>
                      <h4 className="text-text-main font-semibold">Gains Rapides</h4>
                      <p className="text-sm text-text-muted mt-1">10-20% d'économies d'énergie possibles dès les premiers mois.</p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <CheckCircle2 className="text-primary flex-shrink-0 mt-1" size={18} />
                    <div>
                      <h4 className="text-text-main font-semibold">Innovation Frugale</h4>
                      <p className="text-sm text-text-muted mt-1">Faire mieux avec moins, adapté au contexte local.</p>
                    </div>
                  </li>
                </ul>
                 <div className="mt-8 pt-4 border-t border-border">
                    <div className="text-primary text-sm font-semibold flex items-center justify-center p-2 rounded bg-primary/10 border border-primary/30">
                        ✔ MVP en 3 Mois
                    </div>
                </div>
              </div>

            </div>

            <div className="mt-16 text-center">
              <p className="text-xl md:text-2xl font-bold text-text-main italic">
                Question centrale : "<span className="text-primary">Comment livrer une solution crédible et rentable en 3 mois ?</span>"
              </p>
            </div>
          </div>
        </section>

        {/* Section 3: Notre Dream Team */}
        <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-text-main mb-6">
              Notre <span className="text-primary">Dream Team</span>
            </h2>
            <p className="text-xl text-text-muted">
              5 Experts, 5 Superpouvoirs, 1 Mission Commune
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-24">
            {/* Maodo */}
            <div className="bg-surface/30 border border-border rounded-2xl p-6 text-center hover:bg-surface/50 transition-colors group">
              <div className="relative mb-6 mx-auto w-24 h-24">
                <div className="absolute inset-0 bg-red-500/20 rounded-full blur-xl group-hover:bg-red-500/30 transition-colors"></div>
                <div className="relative w-full h-full rounded-full border-2 border-red-500 flex items-center justify-center bg-background">
                  <span className="text-3xl">👤</span> {/* Placeholder for icon */}
                  <div className="absolute -top-2 -right-2 bg-background rounded-full p-1 border border-border">🎯</div>
                </div>
              </div>
              <div className="text-xs font-bold text-red-400 uppercase tracking-widest mb-1">CEO/CFO</div>
              <h3 className="text-lg font-bold text-text-main mb-4">Maodo<br/>SENE</h3>
              <div className="bg-surface/50 rounded-xl p-4 min-h-[140px] flex flex-col justify-center">
                <p className="text-xs text-red-400 font-bold mb-2">Superpouvoir</p>
                <p className="text-sm text-text-muted italic">"Le Visionnaire qui transforme les idées complexes en réalité simple"</p>
              </div>
            </div>

            {/* Oumar */}
            <div className="bg-surface/30 border border-border rounded-2xl p-6 text-center hover:bg-surface/50 transition-colors group">
              <div className="relative mb-6 mx-auto w-24 h-24">
                <div className="absolute inset-0 bg-orange-500/20 rounded-full blur-xl group-hover:bg-orange-500/30 transition-colors"></div>
                <div className="relative w-full h-full rounded-full border-2 border-orange-500 flex items-center justify-center bg-background">
                  <span className="text-3xl">⛑️</span>
                  <div className="absolute -top-2 -right-2 bg-background rounded-full p-1 border border-border">⚙️</div>
                </div>
              </div>
              <div className="text-xs font-bold text-orange-400 uppercase tracking-widest mb-1">Lead Terrain</div>
              <h3 className="text-lg font-bold text-text-main mb-4">Oumar<br/>THIAM</h3>
              <div className="bg-surface/50 rounded-xl p-4 min-h-[140px] flex flex-col justify-center">
                <p className="text-xs text-orange-400 font-bold mb-2">Superpouvoir</p>
                <p className="text-sm text-text-muted italic">"Le Maître du Terrain qui fait parler n'importe quelle machine"</p>
              </div>
            </div>

             {/* Mohamadoul */}
             <div className="bg-surface/30 border border-border rounded-2xl p-6 text-center hover:bg-surface/50 transition-colors group">
              <div className="relative mb-6 mx-auto w-24 h-24">
                <div className="absolute inset-0 bg-blue-500/20 rounded-full blur-xl group-hover:bg-blue-500/30 transition-colors"></div>
                <div className="relative w-full h-full rounded-full border-2 border-blue-500 flex items-center justify-center bg-background">
                  <span className="text-3xl">🏗️</span>
                  <div className="absolute -top-2 -right-2 bg-background rounded-full p-1 border border-border">🧱</div>
                </div>
              </div>
              <div className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-1">Architecte AIoT</div>
              <h3 className="text-lg font-bold text-text-main mb-4">Mohamadoul<br/>Haphase BA</h3>
              <div className="bg-surface/50 rounded-xl p-4 min-h-[140px] flex flex-col justify-center">
                <p className="text-xs text-blue-400 font-bold mb-2">Superpouvoir</p>
                <p className="text-sm text-text-muted italic">"L'Architecte qui construit des systèmes incassables et scalables"</p>
              </div>
            </div>

            {/* Abdoul */}
            <div className="bg-surface/30 border border-border rounded-2xl p-6 text-center hover:bg-surface/50 transition-colors group">
              <div className="relative mb-6 mx-auto w-24 h-24">
                <div className="absolute inset-0 bg-purple-500/20 rounded-full blur-xl group-hover:bg-purple-500/30 transition-colors"></div>
                <div className="relative w-full h-full rounded-full border-2 border-purple-500 flex items-center justify-center bg-background">
                  <span className="text-3xl">🧠</span>
                  <div className="absolute -top-2 -right-2 bg-background rounded-full p-1 border border-border">🔮</div>
                </div>
              </div>
              <div className="text-xs font-bold text-purple-400 uppercase tracking-widest mb-1">Lead Data & IA</div>
              <h3 className="text-lg font-bold text-text-main mb-4">Abdoul<br/>D. BOCOUM</h3>
              <div className="bg-surface/50 rounded-xl p-4 min-h-[140px] flex flex-col justify-center">
                <p className="text-xs text-purple-400 font-bold mb-2">Superpouvoir</p>
                <p className="text-sm text-text-muted italic">"Le Cerveau IA qui prédit l'avenir à travers les données"</p>
              </div>
            </div>

            {/* Babacar */}
            <div className="bg-surface/30 border border-border rounded-2xl p-6 text-center hover:bg-surface/50 transition-colors group">
              <div className="relative mb-6 mx-auto w-24 h-24">
                <div className="absolute inset-0 bg-green-500/20 rounded-full blur-xl group-hover:bg-green-500/30 transition-colors"></div>
                <div className="relative w-full h-full rounded-full border-2 border-green-500 flex items-center justify-center bg-background">
                  <span className="text-3xl">🎨</span>
                  <div className="absolute -top-2 -right-2 bg-background rounded-full p-1 border border-border">🖌️</div>
                </div>
              </div>
              <div className="text-xs font-bold text-green-400 uppercase tracking-widest mb-1">Analytics & UX Lead</div>
              <h3 className="text-lg font-bold text-text-main mb-4">Babacar<br/>GUEYE</h3>
              <div className="bg-surface/50 rounded-xl p-4 min-h-[140px] flex flex-col justify-center">
                <p className="text-xs text-green-400 font-bold mb-2">Superpouvoir</p>
                <p className="text-sm text-text-muted italic">"Le Traducteur qui rend la data belle et compréhensible pour l'humain"</p>
              </div>
            </div>
            
             <div className="col-span-full mt-4 flex justify-center">
                <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-surface border border-border text-text-main font-medium shadow-xl">
                   <span className="text-orange-500">🔥</span>
                   Ensemble : Vision + Terrain + Architecture + IA + UX = <span className="font-bold underline decoration-primary">Succès Garanti !</span>
                </div>
             </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
             {/* Pourquoi réussir */}
             <div className="bg-surface/30 border border-border rounded-3xl p-8 backdrop-blur-sm">
                 <div className="flex items-center gap-3 mb-8">
                    <div className="w-1 h-8 bg-green-500 rounded-full"></div>
                    <div>
                        <div className="text-green-500 font-bold uppercase text-xs tracking-wider">Synergie & Complémentarité</div>
                        <h3 className="text-2xl font-bold text-text-main">Pourquoi cette équipe va réussir 🏆</h3>
                    </div>
                 </div>

                 <div className="space-y-6">
                    <div className="bg-background/50 p-6 rounded-xl border border-border">
                        <h4 className="flex items-center gap-2 text-text-main font-bold mb-2">
                           <span className="text-blue-400">🧩</span> Complémentarité Parfaite
                        </h4>
                        <p className="text-sm text-text-muted">Chacun excelle dans son domaine unique. Pas de compétition interne, mais une collaboration naturelle et fluide.</p>
                    </div>
                    <div className="bg-background/50 p-6 rounded-xl border border-border">
                        <h4 className="flex items-center gap-2 text-text-main font-bold mb-2">
                           <span className="text-orange-400">⚙️</span> Mix Terrain + Tech
                        </h4>
                        <p className="text-sm text-text-muted">Ancrage industriel réel (Oumar, Maodo) couplé à une maîtrise technologique de pointe (Haphase, Abdoul).</p>
                    </div>
                     <div className="bg-background/50 p-6 rounded-xl border border-border">
                        <h4 className="flex items-center gap-2 text-text-main font-bold mb-2">
                           <span className="text-purple-400">🚀</span> Mindset Startup
                        </h4>
                        <p className="text-sm text-text-muted">Agilité, rapidité d'exécution et culture du résultat. Ownership total : chacun pilote son périmètre.</p>
                    </div>
                    <div className="bg-green-500/10 border border-green-500/30 p-4 rounded-xl flex items-center gap-4">
                        <CheckCircle2 className="text-green-500 flex-shrink-0" />
                        <span className="text-green-400 font-medium text-sm">Aucun "trou dans la raquette" : on couvre 100% des besoins !</span>
                    </div>
                 </div>
             </div>

             {/* Culture */}
             <div>
                <div className="flex items-center gap-3 mb-8">
                    <div className="w-1 h-8 bg-orange-500 rounded-full"></div>
                    <div>
                         <div className="text-orange-500 font-bold uppercase text-xs tracking-wider">Culture & Rituels</div>
                        <h3 className="text-2xl font-bold text-text-main">Comment On Travaille <span className="text-green-500">Ensemble</span> 🤝</h3>
                    </div>
                 </div>

                 <div className="grid grid-cols-2 gap-4">
                     {[
                         { title: "1. Ownership Total", desc: "Chacun est Patron. Pas d'excuses, que des solutions.", icon: "👑", color: "text-blue-500" },
                         { title: "2. Transparence", desc: "On se dit TOUT. Communication directe et bienveillante.", icon: "🗨️", color: "text-green-500" },
                         { title: "3. Itération Rapide", desc: "Fait > Parfait. Sprints courts de 2 semaines.", icon: "🚀", color: "text-orange-500" },
                         { title: "4. Respect Mutuel", desc: "Experts Égaux. Pas de hiérarchie d'ego.", icon: "❤️", color: "text-red-500" },
                         { title: "5. Apprentissage", desc: "Échec = Leçon. On teste, on casse, on apprend.", icon: "🎓", color: "text-purple-500" },
                         { title: "6. Client Centric", desc: "Valeur Réelle. Chaque ligne de code doit servir le client.", icon: "🎯", color: "text-yellow-500" }
                     ].map((val, i) => (
                         <div key={i} className="bg-surface/30 p-4 rounded-xl border border-border hover:bg-surface/60 transition-colors">
                             <div className={`${val.color} font-bold mb-1 flex items-center gap-2`}>
                                 <span>{val.icon}</span> {val.title}
                             </div>
                             <p className="text-xs text-text-muted leading-relaxed">{val.desc}</p>
                         </div>
                     ))}
                 </div>
                 
                 <div className="mt-8 bg-blue-500/10 border border-blue-500/30 p-6 rounded-xl relative overflow-hidden">
                     <div className="absolute top-0 right-0 p-4 opacity-10">
                        <span className="text-6xl">👊</span>
                     </div>
                     <p className="text-xs font-bold text-blue-400 uppercase mb-2">NOTRE PROMESSE</p>
                     <p className="text-lg text-text-main font-bold italic">"On se soutient, on célèbre chaque victoire, et on construit l'avenir ensemble ! 💪"</p>
                 </div>
             </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
