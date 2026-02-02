import React, { useState } from 'react';
import { Menu, X, Zap } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const isActive = (path) => location.pathname === path 
    ? "text-primary font-semibold relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5 after:bg-primary after:shadow-[0_0_10px_rgba(59,130,246,0.5)]" 
    : "text-text-muted hover:text-text-main transition-colors duration-300";
    
  const mobileActive = (path) => location.pathname === path 
    ? "text-primary bg-primary/10 border-l-2 border-primary" 
    : "text-text-muted hover:text-text-main hover:bg-text-main/5";

  return (
    <nav className="fixed w-full bg-background/80 backdrop-blur-md z-50 border-b border-border supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex-shrink-0 flex items-center group">
            <div className="flex items-center gap-2">
              <div className="bg-gradient-to-br from-primary to-accent text-white p-1.5 rounded-lg group-hover:shadow-[0_0_15px_rgba(59,130,246,0.5)] transition-all duration-300">
                 <Zap size={20} fill="currentColor" />
              </div>
              <span className="text-2xl font-bold text-text-main tracking-tight">
                Enertic<span className="text-primary">AI</span>
              </span>
            </div>
          </Link>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            <Link to="/" className={`${isActive('/')} px-3 py-2 text-sm font-medium`}>Accueil</Link>
            <Link to="/about" className={`${isActive('/about')} px-3 py-2 text-sm font-medium`}>À Propos</Link>
            <Link to="/technology" className={`${isActive('/technology')} px-3 py-2 text-sm font-medium`}>Technologie</Link>
            <Link to="/solutions" className={`${isActive('/solutions')} px-3 py-2 text-sm font-medium`}>Solutions</Link>
            
            <div className="flex items-center gap-4">
              <ThemeToggle />
              <Link to="/contact" className="bg-text-main/5 border border-text-main/10 text-text-main dark:bg-white/10 dark:border-white/10 dark:text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-primary hover:border-primary hover:text-white transition-all shadow-lg hover:shadow-primary/25 transform hover:-translate-y-0.5">
                Contactez-nous
              </Link>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-4">
            <ThemeToggle />
            <button onClick={toggleMenu} className="text-text-muted hover:text-text-main focus:outline-none p-2">
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-surface border-b border-border absolute w-full shadow-2xl">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link to="/" onClick={() => setIsMenuOpen(false)} className={`block px-3 py-2 rounded-md text-base font-medium ${mobileActive('/')}`}>Accueil</Link>
            <Link to="/about" onClick={() => setIsMenuOpen(false)} className={`block px-3 py-2 rounded-md text-base font-medium ${mobileActive('/about')}`}>À Propos</Link>
            <Link to="/technology" onClick={() => setIsMenuOpen(false)} className={`block px-3 py-2 rounded-md text-base font-medium ${mobileActive('/technology')}`}>Technologie</Link>
            <Link to="/solutions" onClick={() => setIsMenuOpen(false)} className={`block px-3 py-2 rounded-md text-base font-medium ${mobileActive('/solutions')}`}>Solutions</Link>
            
            <div className="pt-4 pb-2">
              <Link to="/contact" onClick={() => setIsMenuOpen(false)} className="block w-full text-center bg-primary text-white px-5 py-3 rounded-lg text-base font-medium hover:bg-primary-glow shadow-md shadow-primary/20">
                Contactez-nous
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
