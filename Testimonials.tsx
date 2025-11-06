'use client';
import React from 'react';
import { Quote } from 'lucide-react';

export default function Testimonials() {
  const data = [
    { quote: 'A PrimeVector entregou previsões que mudaram nosso P&L.', name: 'Diretor de Dados', company: 'GlobalBank' },
    { quote: 'Automatizamos rotinas críticas em semanas, com governança.', name: 'COO', company: 'MegaRetail' },
    { quote: 'Atendimento executivo, sem firula. Resultado na veia.', name: 'CFO', company: 'TechCorp' },
  ];
  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-slate-900">O que dizem</h2>
          <p className="text-slate-600 mt-2">Confiança construída em entregas, não em promessas.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {data.map((t, i) => (
            <div key={i} className="rounded-2xl border border-slate-200 p-6 bg-gradient-to-b from-white to-slate-50">
              <Quote className="w-6 h-6 text-cyanpv mb-4" />
              <p className="text-slate-700 leading-relaxed">“{t.quote}”</p>
              <div className="mt-4 text-sm text-slate-500">{t.name} • {t.company}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
