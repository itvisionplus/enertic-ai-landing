import React from 'react';
import { CheckCircle2, Server, BarChart2, ShieldCheck, Zap, Factory, Gauge, Database, Activity } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Solutions() {
  return (
    <div className="bg-background min-h-screen text-text-main font-sans selection:bg-primary/30">
      <Navbar />
      
      {/* Dashboard Showcase Section */}
      <section className="py-16 bg-gradient-to-b from-background to-surface/20">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
               <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 text-sm font-semibold">
                   Supervision & Contrôle
               </div>
               <h2 className="text-3xl md:text-5xl font-bold text-text-main mb-6">Dashboard <span className="text-green-500">Ener-Tech</span></h2>
            </div>
            
            <div className="lg:grid lg:grid-cols-12 gap-8 items-start">
               {/* Dashboard Image Placeholder */}
               <div className="lg:col-span-8 relative rounded-xl overflow-hidden border border-border shadow-[0_0_50px_rgba(59,130,246,0.1)] group">
                  {/* Mock UI */}
                  <div className="bg-background aspect-video w-full p-4 relative">
                      {/* Header UI */}
                      <div className="h-10 bg-surface rounded-lg mb-4 flex items-center px-4 justify-between border border-border">
                          <div className="flex gap-2">
                             <div className="w-3 h-3 rounded-full bg-red-500"></div>
                             <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                             <div className="w-3 h-3 rounded-full bg-green-500"></div>
                          </div>
                          <div className="text-xs text-slate-400 font-mono">app.enertech-solutions.com/dashboard/main</div>
                      </div>
                      
                      {/* Content UI */}
                      <div className="grid grid-cols-4 gap-4 h-[calc(100%-3.5rem)]">
                          {/* Sidebar */}
                          <div className="col-span-1 bg-surface/50 rounded-lg border border-border p-4 space-y-3">
                              <div className="h-8 bg-blue-500/20 rounded w-full mb-6"></div>
                              <div className="h-4 bg-surface/50 rounded w-3/4"></div>
                              <div className="h-4 bg-surface/50 rounded w-full"></div>
                              <div className="h-4 bg-surface/50 rounded w-5/6"></div>
                          </div>
                          {/* Main Area with 3D Mockup */}
                          <div className="col-span-3 grid grid-rows-3 gap-4">
                              <div className="row-span-2 bg-surface/30 rounded-lg border border-border relative overflow-hidden flex items-center justify-center">
                                  <div className="absolute inset-0 bg-blue-500/5 grid-bg"></div>
                                  <div className="text-slate-600 font-mono text-sm">3D SYNOPTIC VIEW</div>
                                  {/* Floating Alert Mockup */}
                                  <div className="absolute top-4 right-4 bg-red-500/90 text-text-main text-xs p-2 rounded shadow-lg backdrop-blur-md animate-bounce">
                                      ⚠️ Température Critique: Pompe A
                                  </div>
                              </div>
                              <div className="grid grid-cols-3 gap-4">
                                   <div className="bg-surface/30 rounded-lg border border-border p-4">
                                       <div className="text-2xl font-bold text-text-main">112.4</div>
                                       <div className="text-[10px] text-slate-400">kWh Consommés</div>
                                   </div>
                                    <div className="bg-surface/30 rounded-lg border border-border p-4">
                                       <div className="text-2xl font-bold text-green-500">92%</div>
                                       <div className="text-[10px] text-slate-400">Disponibilité</div>
                                   </div>
                                    <div className="bg-surface/30 rounded-lg border border-border p-4">
                                       <div className="text-2xl font-bold text-orange-500">3</div>
                                       <div className="text-[10px] text-slate-400">Alertes</div>
                                   </div>
                              </div>
                          </div>
                      </div>
                  </div>
               </div>

               {/* Features List */}
               <div className="lg:col-span-4 space-y-4 mt-8 lg:mt-0">
                  <div className="bg-surface/50 border-l-4 border-green-500 p-4 rounded-r-xl">
                      <h4 className="text-text-main font-bold mb-1 flex items-center gap-2">⚡ Comprendre en 5s</h4>
                      <p className="text-sm text-text-muted">Hiérarchie visuelle claire. Vert = OK, Rouge = Action requise.</p>
                  </div>
                   <div className="bg-surface/50 border-l-4 border-blue-500 p-4 rounded-r-xl">
                      <h4 className="text-text-main font-bold mb-1 flex items-center gap-2">🧊 Synoptique 3D Réaliste</h4>
                      <p className="text-sm text-text-muted">Représentation fidèle des équipements (Moteur, VFD) pour orientation immédiate.</p>
                  </div>
                   <div className="bg-surface/50 border-l-4 border-orange-500 p-4 rounded-r-xl">
                      <h4 className="text-text-main font-bold mb-1 flex items-center gap-2">⚠️ Alertes Contextualisées</h4>
                      <p className="text-sm text-text-muted">Pas juste des logs : des alarmes priorisées et localisées.</p>
                  </div>
                   <div className="bg-surface/50 border-l-4 border-purple-500 p-4 rounded-r-xl">
                      <h4 className="text-text-main font-bold mb-1 flex items-center gap-2">🌑 Dark Mode Natif</h4>
                      <p className="text-sm text-text-muted">Conçu pour les salles de contrôle 24/7. Réduit la fatigue oculaire.</p>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* MVP Scope Section */}
      <section className="py-24 border-t border-border">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
               <div className="inline-block h-10 w-1 bg-green-500 rounded-full mb-4"></div>
               <h2 className="text-4xl font-bold text-text-main mb-2">Ce que nous <span className="text-text-main">construisons</span></h2>
               <p className="text-text-muted uppercase tracking-widest text-sm">MVP - Portée du projet (3 MOIS)</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
               {/* Card 1 */}
               <div className="bg-surface border border-border p-6 rounded-xl group hover:border-blue-500/50 transition-all">
                  <div className="flex justify-between items-start mb-4">
                     <div className="p-3 bg-surface/50 rounded-lg group-hover:scale-110 transition-transform"><Database className="text-blue-400" /></div>
                     <span className="bg-blue-600 text-text-main text-[10px] font-bold px-2 py-1 rounded">CORE</span>
                  </div>
                  <h3 className="text-xl font-bold text-text-main mb-2">Collecte Données Réelles</h3>
                  <p className="text-sm text-text-muted">Acquisition temps réel depuis moteurs, VFD et capteurs via protocoles industriels (Modbus).</p>
               </div>

               {/* Card 2 */}
                <div className="bg-surface border border-border p-6 rounded-xl group hover:border-green-500/50 transition-all">
                  <div className="flex justify-between items-start mb-4">
                     <div className="p-3 bg-surface/50 rounded-lg group-hover:scale-110 transition-transform"><Activity className="text-green-400" /></div>
                     <span className="bg-green-600 text-text-main text-[10px] font-bold px-2 py-1 rounded">IA LIGHT</span>
                  </div>
                  <h3 className="text-xl font-bold text-text-main mb-2">Détection d'Anomalies</h3>
                  <p className="text-sm text-text-muted">Scoring simple et détection automatique des dérives par règles + ML basique.</p>
               </div>

               {/* Card 3 */}
                <div className="bg-surface border border-border p-6 rounded-xl group hover:border-orange-500/50 transition-all">
                   <div className="flex justify-between items-start mb-4">
                     <div className="p-3 bg-surface/50 rounded-lg group-hover:scale-110 transition-transform"><BarChart2 className="text-orange-400" /></div>
                     <span className="text-xs font-bold text-text-muted uppercase">VISIBILITÉ</span>
                  </div>
                  <h3 className="text-xl font-bold text-text-main mb-2">Dashboards Exploitables</h3>
                  <p className="text-sm text-text-muted">Visualisation web claire des KPI énergétiques et opérationnels pour prise de décision rapide.</p>
               </div>

               {/* Card 4 */}
                <div className="bg-surface border border-border p-6 rounded-xl group hover:border-red-500/50 transition-all">
                   <div className="flex justify-between items-start mb-4">
                     <div className="p-3 bg-surface/50 rounded-lg group-hover:scale-110 transition-transform"><Factory className="text-red-400" /></div>
                     <span className="bg-red-600 text-text-main text-[10px] font-bold px-2 py-1 rounded">TERRAIN</span>
                  </div>
                  <h3 className="text-xl font-bold text-text-main mb-2">App Mobile & Alertes</h3>
                  <p className="text-sm text-text-muted">Notifications push critiques pour les équipes terrain. L'information suit l'opérateur.</p>
               </div>

               {/* Card 5 */}
                <div className="bg-surface border border-border p-6 rounded-xl group hover:border-purple-500/50 transition-all">
                    <div className="flex justify-between items-start mb-4">
                     <div className="p-3 bg-surface/50 rounded-lg group-hover:scale-110 transition-transform"><Server className="text-purple-400" /></div>
                     <span className="bg-purple-600 text-text-main text-[10px] font-bold px-2 py-1 rounded">PREUVE</span>
                  </div>
                  <h3 className="text-xl font-bold text-text-main mb-2">Démo Live Banc d'Essai</h3>
                  <p className="text-sm text-text-muted">Démonstration en temps réel sur le banc physique : on provoque une panne, le système réagit.</p>
               </div>

                {/* Card 6 */}
                <div className="bg-surface border border-border p-6 rounded-xl group hover:border-primary/50 transition-all">
                   <div className="flex justify-between items-start mb-4">
                     <div className="p-3 bg-surface/50 rounded-lg group-hover:scale-110 transition-transform"><Gauge className="text-primary" /></div>
                     <span className="text-xs font-bold text-text-muted uppercase">MÉTIER</span>
                  </div>
                  <h3 className="text-xl font-bold text-text-main mb-2">KPI Métier Clairs</h3>
                  <p className="text-sm text-text-muted">Indicateurs synthétiques : Disponibilité, Efficacité Énergétique, Risque Panne.</p>
               </div>
            </div>

            {/* Definition of Done Bar */}
            <div className="bg-surface/80 rounded-full px-8 py-4 flex flex-wrap justify-between items-center border border-border gap-4">
               <span className="font-bold text-text-main uppercase tracking-widest text-sm bg-surface/80 px-3 py-1 rounded">Definition of Done</span>
               <div className="flex gap-6 text-sm font-medium text-text-muted flex-wrap">
                  <span className="flex items-center gap-2 text-green-400"><CheckCircle2 size={16} /> Données fiables</span>
                  <span className="flex items-center gap-2 text-green-400"><CheckCircle2 size={16} /> Anomalies détectées</span>
                  <span className="flex items-center gap-2 text-green-400"><CheckCircle2 size={16} /> Dashboards lisibles</span>
                  <span className="flex items-center gap-2 text-green-400"><CheckCircle2 size={16} /> Démo live OK</span>
               </div>
            </div>
         </div>
      </section>

      {/* Feature 1: Energy Monitor */}
      <section className="py-24 border-y border-border bg-surface/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
                <div className="mb-12 lg:mb-0">
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 text-secondary border border-secondary/20 text-sm font-semibold mb-6">
                        <Zap size={14} />
                        Disponible - MVP
                    </span>
                    <h2 className="text-3xl font-bold text-text-main mb-4">Energy Monitor</h2>
                    <p className="text-lg text-text-muted mb-8 leading-relaxed">
                        Une tour de contrôle complète pour visualiser, analyser et réduire votre consommation énergétique en temps réel. Compatible ISO 50001.
                    </p>
                    <ul className="space-y-4">
                        {[
                            "Tableaux de bord temps réel paramétrables",
                            "Détection automatique des talons de consommation",
                            "Alertes de dépassement par SMS/Email",
                            "Rapports automatisés pour l'audit énergétique"
                        ].map((item, i) => (
                            <li key={i} className="flex items-start">
                                <CheckCircle2 className="w-6 h-6 text-secondary mr-3 flex-shrink-0" />
                                <span className="text-gray-300">{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-secondary to-primary rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
                    <div className="relative bg-surface border border-border rounded-xl p-8 h-96 flex items-center justify-center">
                        <Gauge className="w-32 h-32 text-secondary opacity-80" />
                        <div className="absolute bottom-8 text-center w-full">
                           <div className="text-4xl font-mono font-bold text-text-main mb-1">1,245 kW</div>
                           <div className="text-secondary text-sm font-mono">PUISSANCE INSTANTANÉE</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* Feature 2: Predictive Maintenance */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
                 <div className="order-2 lg:order-1 relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-primary to-accent rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
                    <div className="relative bg-surface border border-border rounded-xl p-8 h-96 flex items-center justify-center">
                        <Factory className="w-32 h-32 text-primary opacity-80" />
                        <div className="absolute bottom-8 left-8 right-8">
                             <div className="flex justify-between items-end mb-2">
                                <span className="text-text-main font-mono">Health Score</span>
                                <span className="text-primary font-bold">94%</span>
                             </div>
                             <div className="h-2 bg-background rounded-full overflow-hidden">
                                <div className="h-full bg-primary w-[94%]"></div>
                             </div>
                        </div>
                    </div>
                </div>
                <div className="order-1 lg:order-2 mb-12 lg:mb-0">
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 text-sm font-semibold mb-6">
                         <BarChart2 size={14} />
                        En Beta
                    </span>
                    <h2 className="text-3xl font-bold text-text-main mb-4">Predictive Core</h2>
                    <p className="text-lg text-text-muted mb-8 leading-relaxed">
                        Ne subissez plus les pannes. Notre algorithme d'IA analyse les vibrations et la température de vos machines pour prédire les défaillances.
                    </p>
                    <ul className="space-y-4">
                        {[
                            "Analyse vibratoire spectrale",
                            "Corrélation multi-capteurs (Température, Courant)",
                            "Apprentissage non-supervisé (Détection d'anomalies)",
                            "Intégration CMMS/GMAO"
                        ].map((item, i) => (
                            <li key={i} className="flex items-start">
                                <CheckCircle2 className="w-6 h-6 text-primary mr-3 flex-shrink-0" />
                                <span className="text-gray-300">{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
