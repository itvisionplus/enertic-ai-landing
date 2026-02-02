import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <span className="text-2xl font-bold text-slate-900">
              Enertic<span className="text-primary-600">AI</span>
            </span>
            <p className="mt-4 text-slate-500 max-w-sm">
              Solutions AIoT pour l'efficacité énergétique et opérationnelle des industries manufacturières africaines.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 mb-4">Entreprise</h4>
            <ul className="space-y-2 text-slate-600">
              <li><a href="/about" className="hover:text-primary-600 transition-colors">À propos</a></li>
              <li><a href="/solutions" className="hover:text-primary-600 transition-colors">Solutions</a></li>
              <li><a href="/contact" className="hover:text-primary-600 transition-colors">Carrières</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 mb-4">Contact</h4>
            <ul className="space-y-2 text-slate-600">
              <li>contact@enerticai.com</li>
              <li>Dakar, Sénégal</li>
              <li>+221 77 740 82 28</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
          <p>&copy; 2026 Enertic AI. Tous droits réservés.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-slate-900">Mentions légales</a>
            <a href="#" className="hover:text-slate-900">Politique de confidentialité</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
