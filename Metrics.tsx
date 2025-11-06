'use client';
import React from 'react';

export default function Metrics() {
  const stats = [
    { label: 'Redução de custos', value: '-75%', desc: 'Descompressão de OPEX com automação + IA' },
    { label: 'Produtividade', value: '+3.2x', desc: 'Ganho médio por squad após 90 dias' },
    { label: 'Precisão preditiva', value: '92%', desc: 'Forecasts e modelos supervisionados' },
    { label: 'SLA de suporte', value: '< 1h', desc: 'Tempo médio de resposta' },
  ];
  return (
    <section id="metricas" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <div key={i} className="rounded-2xl border border-slate-200 p-6 bg-gradient-to-b from-white to-slate-50">
              <div className="text-sm text-slate-500 mb-1">{s.label}</div>
              <div className="text-3xl font-extrabold tracking-tight text-slate-900">{s.value}</div>
              <div className="text-slate-600 mt-2 text-sm">{s.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
