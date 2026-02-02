import React from 'react';
import { Cpu, Wifi, Database, BrainCircuit, Layers, ShieldCheck, Zap, Activity } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const TechCard = ({ icon, title, description }) => (
  <div className="bg-surface p-8 rounded-2xl border border-border hover:border-primary/50 transition-all duration-300 group shadow-lg hover:shadow-primary/10">
    <div className="bg-background/50 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform border border-border group-hover:border-primary/50">
      {React.cloneElement(icon, { className: "w-8 h-8 text-primary group-hover:text-primary-glow" })}
    </div>
    <h3 className="text-xl font-bold text-text-main mb-3 font-sans">{title}</h3>
    <p className="text-text-muted leading-relaxed">
      {description}
    </p>
  </div>
);

const Technology = () => {
  return (
    <div className="min-h-screen bg-background text-text-main font-sans selection:bg-primary/30">
      <Navbar />
      
      {/* Hero Section */}
      <div className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 tech-grid-bg opacity-20 pointer-events-none"></div>
        <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px] -z-10 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/20 rounded-full blur-[100px] -z-10"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface/50 border border-border mb-8 backdrop-blur-sm">
            <Cpu className="w-4 h-4 text-secondary" />
            <span className="text-sm font-medium text-secondary-glow">Architecture Next-Gen</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-text-main mb-6">
            L'excellence technologique <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-glow to-secondary-glow">
              au service de l'énergie
            </span>
          </h1>
          
          <p className="text-xl text-text-muted max-w-3xl mx-auto mb-10">
            Notre plateforme AIoT fusionne l'intelligence artificielle avancée et l'IoT industriel pour propulser l'Industrie 4.0.
          </p>
        </div>
      </div>

      {/* Stack Section */}
      <div className="py-20 bg-surface/30 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-text-main mb-4">Architecture Cible <span className="text-primary">AIoT</span> 5 Couches</h2>
            <p className="text-text-muted">Sécurité OT/IT Intégrée</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
             {/* 1. Terrain */}
             <div className="bg-surface border border-border rounded-xl p-6 relative group hover:border-red-500/50 transition-all duration-300">
                <div className="h-10 w-10 rounded-lg bg-red-500/10 flex items-center justify-center mb-4 text-red-500 font-bold">1</div>
                <h3 className="text-lg font-bold text-text-main mb-4 text-red-400">TERRAIN</h3>
                <p className="text-xs text-text-muted mb-4">OT / Physique</p>
                <ul className="space-y-2 text-sm text-gray-400">
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div>Capteurs (Vib, Temp)</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div>VFD / Moteurs</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div>Compteurs Énergie</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div>PLC / Automates</li>
                </ul>
                <div className="mt-4 pt-4 border-t border-border flex flex-wrap gap-2">
                    <span className="text-[10px] px-2 py-1 bg-surface/50 rounded text-text-muted">Analog 4-20mA</span>
                    <span className="text-[10px] px-2 py-1 bg-surface/50 rounded text-text-muted">IO-Link</span>
                </div>
             </div>

             {/* 2. Passerelle */}
             <div className="bg-surface border border-border rounded-xl p-6 relative group hover:border-orange-500/50 transition-all duration-300">
                <div className="h-10 w-10 rounded-lg bg-orange-500/10 flex items-center justify-center mb-4 text-orange-500 font-bold">2</div>
                <h3 className="text-lg font-bold text-text-main mb-4 text-orange-400">PASSERELLE</h3>
                <p className="text-xs text-text-muted mb-4">Connectivité</p>
                <ul className="space-y-2 text-sm text-gray-400">
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-orange-500 rounded-full"></div>Conversion Protocoles</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-orange-500 rounded-full"></div>Filtrage Données</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-orange-500 rounded-full"></div>Firewall Industriel</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-orange-500 rounded-full"></div>4G / LoRaWAN</li>
                </ul>
                <div className="mt-4 pt-4 border-t border-border flex flex-wrap gap-2">
                    <span className="text-[10px] px-2 py-1 bg-surface/50 rounded text-text-muted">Modbus TCP</span>
                    <span className="text-[10px] px-2 py-1 bg-surface/50 rounded text-text-muted">OPC-UA</span>
                </div>
             </div>

             {/* 3. Edge */}
             <div className="bg-surface border border-border rounded-xl p-6 relative group hover:border-green-500/50 transition-all duration-300 transform scale-105 z-10 shadow-2xl border-green-500/20">
                <div className="h-10 w-10 rounded-lg bg-green-500/10 flex items-center justify-center mb-4 text-green-500 font-bold">3</div>
                <h3 className="text-lg font-bold text-text-main mb-4 text-green-400">EDGE</h3>
                <p className="text-xs text-text-muted mb-4">Traitement Local</p>
                <ul className="space-y-2 text-sm text-gray-400">
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>Orchestration Flux</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>IA Légère (Inférence)</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>Buffer Local (Offline)</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>Alertes Critiques</li>
                </ul>
                <div className="mt-4 pt-4 border-t border-border flex flex-wrap gap-2">
                    <span className="text-[10px] px-2 py-1 bg-surface/50 rounded text-text-muted">Node-RED</span>
                    <span className="text-[10px] px-2 py-1 bg-surface/50 rounded text-text-muted">Docker</span>
                    <span className="text-[10px] px-2 py-1 bg-surface/50 rounded text-text-muted">TF Lite</span>
                </div>
             </div>

             {/* 4. Cloud */}
             <div className="bg-surface border border-border rounded-xl p-6 relative group hover:border-blue-500/50 transition-all duration-300">
                <div className="h-10 w-10 rounded-lg bg-blue-500/10 flex items-center justify-center mb-4 text-blue-500 font-bold">4</div>
                <h3 className="text-lg font-bold text-text-main mb-4 text-blue-400">CLOUD</h3>
                <p className="text-xs text-text-muted mb-4">Stockage & Analytics</p>
                <ul className="space-y-2 text-sm text-gray-400">
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>Ingestion Streaming</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>Time Series DB</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>Data Lake</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>Entraînement ML</li>
                </ul>
                <div className="mt-4 pt-4 border-t border-border flex flex-wrap gap-2">
                    <span className="text-[10px] px-2 py-1 bg-surface/50 rounded text-text-muted">Kafka</span>
                    <span className="text-[10px] px-2 py-1 bg-surface/50 rounded text-text-muted">InfluxDB</span>
                    <span className="text-[10px] px-2 py-1 bg-surface/50 rounded text-text-muted">Python</span>
                </div>
             </div>

             {/* 5. Apps */}
             <div className="bg-surface border border-border rounded-xl p-6 relative group hover:border-purple-500/50 transition-all duration-300">
                <div className="h-10 w-10 rounded-lg bg-purple-500/10 flex items-center justify-center mb-4 text-purple-500 font-bold">5</div>
                <h3 className="text-lg font-bold text-text-main mb-4 text-purple-400">APPS</h3>
                <p className="text-xs text-text-muted mb-4">Valeur Utilisateur</p>
                <ul className="space-y-2 text-sm text-gray-400">
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-purple-500 rounded-full"></div>Web Dashboards</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-purple-500 rounded-full"></div>App Mobile Terrain</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-purple-500 rounded-full"></div>Rapports Auto</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-purple-500 rounded-full"></div>Chatbot Support</li>
                </ul>
                <div className="mt-4 pt-4 border-t border-border flex flex-wrap gap-2">
                    <span className="text-[10px] px-2 py-1 bg-surface/50 rounded text-text-muted">React</span>
                    <span className="text-[10px] px-2 py-1 bg-surface/50 rounded text-text-muted">Flutter</span>
                    <span className="text-[10px] px-2 py-1 bg-surface/50 rounded text-text-muted">Grafana</span>
                </div>
             </div>
          </div>
        </div>
      </div>
      
      {/* Test Bench Section */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 gap-16 items-center">
              <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-500 text-sm font-bold mb-6 animate-pulse">
                     <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                     LIVE STATUS: ACTIVE
                  </div>
                  <h2 className="text-4xl font-bold text-text-main mb-6">Notre Laboratoire Industriel : <br/>Banc d'Essai <span className="text-green-500">Physique</span> 🔬</h2>
                  <p className="text-lg text-text-muted mb-8">
                     Un environnement contrôlé reproduisant fidèlement les conditions d'usine pour valider toute la chaîne (capteur → cloud) avant déploiement site.
                  </p>

                  <div className="space-y-6">
                      <div className="flex gap-4">
                          <div className="w-12 h-12 bg-surface rounded-lg flex items-center justify-center flex-shrink-0 border border-border">🧪</div>
                          <div>
                              <h4 className="text-text-main font-bold">R&D Rapide</h4>
                              <p className="text-sm text-text-muted">Test de nouveaux capteurs et de protocoles en moins de 24h.</p>
                          </div>
                      </div>
                      <div className="flex gap-4">
                          <div className="w-12 h-12 bg-surface rounded-lg flex items-center justify-center flex-shrink-0 border border-border">💥</div>
                          <div>
                              <h4 className="text-text-main font-bold">Simulation Pannes</h4>
                              <p className="text-sm text-text-muted">Génération réelle d'anomalies pour entraîner nos modèles d'IA.</p>
                          </div>
                      </div>
                      <div className="flex gap-4">
                          <div className="w-12 h-12 bg-surface rounded-lg flex items-center justify-center flex-shrink-0 border border-border">🎓</div>
                          <div>
                              <h4 className="text-text-main font-bold">Formation & Démos</h4>
                              <p className="text-sm text-text-muted">Onboarding technique sans risque et showroom client "Voir pour croire".</p>
                          </div>
                      </div>
                  </div>
              </div>

              {/* Stats Card */}
               <div className="bg-surface/50 border border-border rounded-2xl p-8 backdrop-blur-sm">
                   <h3 className="text-orange-500 font-bold uppercase tracking-widest text-sm mb-6 flex items-center gap-2">
                       <Zap size={16} /> Performance
                   </h3>
                   <div className="grid grid-cols-2 gap-4">
                      <div className="bg-background/80 p-6 rounded-xl text-center border border-border">
                          <div className="text-3xl font-bold text-text-main mb-1">&lt; 5s</div>
                          <div className="text-xs text-text-muted uppercase">Time-to-Insight</div>
                      </div>
                      <div className="bg-background/80 p-6 rounded-xl text-center border border-border">
                          <div className="text-3xl font-bold text-text-main mb-1">&gt; 95%</div>
                          <div className="text-xs text-text-muted uppercase">Taux Succès Tâches</div>
                      </div>
                      <div className="bg-background/80 p-6 rounded-xl text-center border border-border">
                          <div className="text-3xl font-bold text-text-main mb-1">82</div>
                          <div className="text-xs text-text-muted uppercase">Score SUS (Usability)</div>
                      </div>
                      <div className="bg-background/80 p-6 rounded-xl text-center border border-border">
                          <div className="text-3xl font-bold text-text-main mb-1">0%</div>
                          <div className="text-xs text-text-muted uppercase">Risque Production</div>
                      </div>
                   </div>
               </div>
          </div>
      </section>

      {/* Feature Deep Dive */}
      <div className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-block p-3 rounded-lg bg-primary/10 mb-6">
                <Layers className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-4xl font-bold text-text-main mb-6">Architecture Modulaire 4IR</h2>
              <div className="space-y-6 text-text-muted text-lg">
                <p>
                  EnerticAI est bâti sur une architecture de microservices permettant une flexibilité totale. 
                  Chaque module (Analyse, Reporting, Contrôle) peut être déployé indépendamment ou en cluster.
                </p>
                <ul className="space-y-4 mt-8">
                  {[
                    "Edge Computing pour un traitement local ultra-rapide",
                    "API REST & GraphQL pour une intégration tierce fluide",
                    "Tableaux de bord temps réel personnalisables",
                    "Alerting intelligent multicanal"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <Zap className="w-5 h-5 text-secondary min-w-[20px]" />
                      <span className="text-text-main">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-2xl blur-xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
              <div className="relative bg-surface border border-border rounded-2xl p-8 aspect-square flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
                <Activity className="w-32 h-32 text-text-main/10 animate-pulse" />
                <div className="absolute bottom-8 left-8 right-8">
                   <div className="h-2 bg-surface/80 rounded-full mb-4 overflow-hidden">
                      <div className="h-full bg-primary w-3/4 animate-[width_2s_ease-in-out_infinite]"></div>
                   </div>
                   <div className="flex justify-between text-sm text-primary-glow font-mono">
                      <span>System Status</span>
                      <span>OPTIMAL</span>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Technology;
