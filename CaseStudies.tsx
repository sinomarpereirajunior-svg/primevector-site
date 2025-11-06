'use client';
import React from 'react';
import { Building2 } from 'lucide-react';

export default function CaseStudies() {
  const cases = [
    { company: 'GlobalBank', title: 'Automação KYC + OCR', impact: ['-68% TMA de análise', '+41% produtividade', 'Compliance sem retrabalho'], description: 'Pipeline de OCR + extração semântica + validações com agentes. Integração core banking.' },
    { company: 'MegaRetail', title: 'Previsão de demanda omnichannel', impact: ['-22% ruptura', '+15% margem', 'Reposição inteligente'], description: 'Modelos de séries temporais e otimização de estoque multi-CD com replanejamento dinâmico.' },
  ];
  return (
    <section id="cases" className="py-24 bg-gradient-to-br from-white to-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-slate-900">Cases de Impacto</h2>
          <p className="text-slate-600 mt-2">Resultados mensuráveis, governança e escala.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {cases.map((c, i) => (
            <div key={i} className="rounded-2xl border border-slate-200 p-8 bg-white hover:shadow-lg transition-all">
              <div className="flex items-center gap-3 mb-4">
                <Building2 className="w-5 h-5 text-cyanpv" />
                <span className="text-sm font-semibold text-slate-500 uppercase tracking-wider">{c.company}</span>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">{c.title}</h3>
              <p className="text-slate-600 mb-4">{c.description}</p>
              <ul className="space-y-2">
                {c.impact.map((m, j) => (
                  <li key={j} className="flex items-center gap-2 text-sm text-slate-700">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                    {m}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
