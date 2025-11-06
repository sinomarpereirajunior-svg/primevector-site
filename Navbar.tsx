'use client';
import React, { useState, useEffect } from 'react';
import Button from '@/components/ui/button';
import { Menu, X, Sparkles } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setIsMobileMenuOpen(false);
    }
  };

  const whatsappUrl = 'https://wa.me/5567999999999?text=Olá!%20Gostaria%20de%20conhecer%20as%20soluções%20de%20IA%20da%20PrimeVector.';

  const navItems = [
    { label: 'Soluções', id: 'solucoes' },
    { label: 'Métricas', id: 'metricas' },
    { label: 'Cases', id: 'cases' },
    { label: 'Depoimentos', id: 'testimonials' },
    { label: 'Processo', id: 'processo' },
    { label: 'Contato', id: 'contato-form' }
  ];

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-lg shadow-lg shadow-slate-200/50' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-10 h-10 bg-gradient-to-br from-cyanpv to-indigo-700 rounded-xl flex items-center justify-center shadow-lg shadow-cyanpv/30">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-xl font-bold tracking-tight text-slate-900">PrimeVector</div>
              <div className="text-[10px] font-semibold tracking-wider text-slate-500 uppercase">Intelligence</div>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors duration-200"
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="hidden md:block">
            <Button onClick={() => window.open(whatsappUrl, '_blank')} className="px-6 py-2.5">
              Consultoria Executiva
            </Button>
          </div>

          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="md:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors">
            {isMobileMenuOpen ? <X className="w-6 h-6 text-slate-700" /> : <Menu className="w-6 h-6 text-slate-700" />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 py-4 space-y-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="block w-full text-left text-sm font-medium text-slate-600 hover:text-slate-900 py-2"
              >
                {item.label}
              </button>
            ))}
            <Button onClick={() => window.open(whatsappUrl, '_blank')} className="w-full mt-4">Consultoria Executiva</Button>
          </div>
        )}
      </div>
    </nav>
  );
}
