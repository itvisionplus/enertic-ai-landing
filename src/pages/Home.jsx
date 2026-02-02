import React from 'react';
import { 
  Activity, 
  Zap, 
  Target, 
  Leaf, 
  HeartHandshake, 
  Lightbulb, 
  ArrowRight,
  BrainCircuit,
  Cpu,
  Database,
  LineChart,
  Settings,
  Globe2 
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';

function Home() {
  const values = [
    {
      title: "Fiabilité",
      description: "Nous concevons des solutions sur lesquelles les industriels peuvent compter, chaque jour.",
      icon: <Activity className="w-8 h-8 text-primary" />
    },
    {
      title: "Simplicité utile",
      description: "Nous transformons la complexité technologique en solutions simples exploitables par le terrain.",
      icon: <Zap className="w-8 h-8 text-secondary" />
    },
    {
      title: "Exigence",
      description: "Nous poursuivons l’excellence technique et opérationnelle sans compromis.",
      icon: <Target className="w-8 h-8 text-primary" />
    },
    {
      title: "Responsabilité",
      description: "Nous assumons nos engagements techniques, financiers et environnementaux.",
      icon: <Leaf className="w-8 h-8 text-secondary" />
    },
    {
      title: "Esprit de service",
      description: "Nous plaçons la réussite de nos clients au cœur de notre action.",
      icon: <HeartHandshake className="w-8 h-8 text-primary" />
    },
    {
      title: "Innovation pragmatique",
      description: "La technologie n’a de valeur que lorsqu’elle produit un impact réel.",
      icon: <Lightbulb className="w-8 h-8 text-secondary" />
    }
  ];

  return (
    <div className="min-h-screen bg-background text-text-main font-sans selection:bg-primary/30">
      <Navbar />

      {/* Hero Section */}
      <div className="relative pt-32 pb-20 lg:py-48 overflow-hidden">
        <div className="absolute inset-0 bg-hero-pattern opacity-50"></div>
        <div className="absolute inset-0 tech-grid-bg opacity-10 pointer-events-none"></div>
        
        {/* Animated Glows */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] -z-10 animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[120px] -z-10"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface/50 border border-border mb-6 backdrop-blur-md">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
              </span>
              <span className="text-xs font-medium text-text-muted">Leader en AIoT & Efficacité Énergétique</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-text-main mb-8 leading-tight">
              L'industrie 4.0 propulsée par <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-glow via-white to-secondary-glow">
                l'Intelligence Artificielle
              </span>
            </h1>
            
            <p className="text-xl text-text-muted mb-12 max-w-2xl mx-auto leading-relaxed">
              EnerticAI optimise vos processus industriels, réduit votre empreinte carbone et anticipe les pannes grâce à la puissance combinée de l'IoT et de l'IA.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <Link to="/solutions" className="group flex items-center justify-center px-8 py-4 text-base font-bold text-white bg-primary rounded-full hover:bg-primary-glow transition-all shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_30px_rgba(59,130,246,0.5)]">
                Découvrir nos solutions
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/contact" className="flex items-center justify-center px-8 py-4 text-base font-bold text-text-main bg-surface/50 border border-border rounded-full hover:bg-surface/80 transition-all backdrop-blur-sm">
                Parler à un expert
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-surface/50 border-y border-border backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {[
              { val: "30%", label: "Économies d'énergie", color: "text-primary-glow" },
              { val: "99%", label: "Disponibilité", color: "text-secondary-glow" },
              { val: "24/7", label: "Monitoring IA", color: "text-primary-glow" },
              { val: "Net Zero", label: "Objectif Carbone", color: "text-secondary-glow", icon: true }
            ].map((stat, i) => (
              <div key={i} className="text-center group">
                <div className={`text-4xl md:text-5xl font-bold mb-2 ${stat.color} drop-shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  {stat.val}
                </div>
                <div className="text-sm font-medium text-text-muted uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Notre Ambition Section - Cerveau Industriel */}
      <section className="py-24 bg-surface/30 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/5 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-1/3 h-full bg-gradient-to-r from-secondary/5 to-transparent"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <div className="inline-block px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-bold tracking-wide mb-6">
              NOTRE AMBITION
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-text-main mb-6">
              Créer un <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-300">Cerveau Industriel</span> <span className="text-primary">AIoT</span>
            </h2>
            <p className="text-xl text-text-muted max-w-3xl mx-auto font-light">
              Transformer les données brutes du terrain en intelligence opérationnelle actionnable
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Arrows for Desktop flow */}
            <div className="hidden md:block absolute top-1/2 left-1/3 transform -translate-y-1/2 -translate-x-1/2 z-20 text-text-main/10">
              <ArrowRight className="h-10 w-10" />
            </div>
            <div className="hidden md:block absolute top-1/2 right-1/3 transform -translate-y-1/2 translate-x-1/2 z-20 text-text-main/10">
              <ArrowRight className="h-10 w-10" />
            </div>

            {/* Step 1: Collect */}
            <div className="bg-background border border-border rounded-2xl p-8 hover:border-blue-500/50 transition-all duration-300 group hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-20 transition-opacity">
                <Cpu size={80} />
              </div>
              <div className="h-16 w-16 rounded-full border-2 border-blue-500/30 flex items-center justify-center mb-8 mx-auto group-hover:scale-110 transition-transform bg-blue-500/10 text-blue-400 shadow-[0_0_20px_rgba(59,130,246,0.2)]">
                <Cpu size={32} />
              </div>
              <h3 className="text-2xl font-bold text-text-main mb-4 text-center">La Machine qui Parle</h3>
              <p className="text-text-muted text-center mb-8">
                Collecter les signaux faibles et forts en temps réel. Rendre visible l'invisible : vibrations, températures, consommations.
              </p>
              <div className="pt-4 border-t border-border text-center">
                <span className="text-blue-400 font-bold tracking-widest text-sm">VISIBILITÉ TOTALE</span>
              </div>
            </div>

            {/* Step 2: Analyze */}
            <div className="bg-background border border-border rounded-2xl p-8 hover:border-green-500/50 transition-all duration-300 group hover:-translate-y-2 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-20 transition-opacity">
                <BrainCircuit size={80} />
              </div>
              <div className="h-16 w-16 rounded-full border-2 border-green-500/30 flex items-center justify-center mb-8 mx-auto group-hover:scale-110 transition-transform bg-green-500/10 text-green-400 shadow-[0_0_20px_rgba(34,197,94,0.2)]">
                <BrainCircuit size={32} />
              </div>
              <h3 className="text-2xl font-bold text-text-main mb-4 text-center">Le Système qui Comprend</h3>
              <p className="text-text-muted text-center mb-8">
                Analyser, corréler et détecter les anomalies automatiquement. Transformer le bruit en information qualifiée et contextualisée.
              </p>
              <div className="pt-4 border-t border-border text-center">
                <span className="text-green-400 font-bold tracking-widest text-sm">INTELLIGENCE</span>
              </div>
            </div>

            {/* Step 3: Act */}
            <div className="bg-background border border-border rounded-2xl p-8 hover:border-orange-500/50 transition-all duration-300 group hover:-translate-y-2 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-20 transition-opacity">
                <Zap size={80} />
              </div>
              <div className="h-16 w-16 rounded-full border-2 border-orange-500/30 flex items-center justify-center mb-8 mx-auto group-hover:scale-110 transition-transform bg-orange-500/10 text-orange-400 shadow-[0_0_20px_rgba(249,115,22,0.2)]">
                <Zap size={32} />
              </div>
              <h3 className="text-2xl font-bold text-text-main mb-4 text-center">L'Équipe qui Décide</h3>
              <p className="text-text-muted text-center mb-8">
                Agir avant la panne. Optimiser la consommation. Prendre des décisions éclairées basées sur des faits, pas des suppositions.
              </p>
              <div className="pt-4 border-t border-border text-center">
                <span className="text-orange-400 font-bold tracking-widest text-sm">PERFORMANCE</span>
              </div>
            </div>
          </div>

          <div className="mt-16 flex flex-wrap justify-center gap-4 text-sm font-medium text-text-muted">
            {['Simplicité d\'usage', 'Frugalité & Robustesse', 'Valeur Métier Immédiate', 'Sécurité by Design'].map((tag, i) => (
              <div key={i} className="flex items-center gap-2 px-4 py-2 rounded-full bg-surface/50 border border-border">
                <div className={`w-2 h-2 rounded-full ${i === 0 ? 'bg-blue-500' : i === 1 ? 'bg-green-500' : i === 2 ? 'bg-orange-500' : 'bg-purple-500'}`}></div>
                {tag}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <div className="py-32 bg-background relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold text-text-main mb-6">Nos Valeurs</h2>
            <p className="text-xl text-text-muted max-w-3xl mx-auto">
              Ce qui nous guide au quotidien pour construire l'industrie de demain.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className="group bg-surface p-8 rounded-2xl border border-border hover:border-primary/50 transition-all duration-300 shadow-xl hover:shadow-primary/10 hover:-translate-y-2">
                <div className="mb-6 bg-surface/50 w-14 h-14 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  {React.cloneElement(value.icon, { className: `w-7 h-7 ${index % 2 === 0 ? 'text-primary' : 'text-secondary'} group-hover:text-text-main transition-colors` })}
                </div>
                <h3 className="text-xl font-bold text-text-main mb-4 group-hover:text-primary-glow transition-colors">{value.title}</h3>
                <p className="text-text-muted leading-relaxed group-hover:text-gray-300">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Home;
