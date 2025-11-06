'use client';
import React from 'react';

export default function Process() {
  const steps = [
    { title: 'Discovery & Business Case', desc: 'Mapeamento de oportunidades e KPIs.' },
    { title: 'Blueprint & Arquitetura', desc: 'Design de dados, modelos e integrações.' },
    { title: 'MVP orientado a KPI', desc: 'Entrega rápida com impacto mensurável.' },
    { title: 'Escala & Governança', desc: 'SRE, observabilidade e segurança.' },
    { title: 'Suporte Contínuo', desc: 'Evolução e treinamento do time.' },
  ];
  return (
    <section id="processo" className="py-24 bg-gradient-to-br from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-slate-900">Como entregamos</h2>
          <p className="text-slate-600 mt-2">Metodologia pragmática, orientada a resultado.</p>
        </div>
        <div className="grid md:grid-cols-5 gap-4">
          {steps.map((s, i) => (
            <div key={i} className="rounded-2xl border border-slate-200 p-6 bg-white">
              <div className="text-xs font-semibold text-cyanpv mb-2">Etapa {i + 1}</div>
              <div className="text-lg font-bold text-slate-900">{s.title}</div>
              <div className="text-slate-600 mt-2 text-sm">{s.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
