'use client';
import React from 'react';
import Button from '@/components/ui/button';

export default function FinalCTA() {
  return (
    <section className="py-20 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Pronto para operar com precisão executiva?</h2>
        <p className="text-slate-300 mt-3">Vamos rodar seu MVP em 30 dias e medir o impacto nos seus KPIs.</p>
        <div className="mt-6">
          <Button className="px-6">Agendar conversa</Button>
        </div>
      </div>
    </section>
  );
}
