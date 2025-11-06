'use client';
import React from 'react';
import { motion } from 'framer-motion';
import Button from '@/components/ui/button';
import { ArrowRight, CheckCircle2, Play } from 'lucide-react';

export default function Hero() {
  const whatsappUrl = 'https://wa.me/5567999999999?text=Olá!%20Gostaria%20de%20agendar%20uma%20demo%20executiva%20das%20soluções%20de%20IA.';

  const scrollToCases = () => {
    const element = document.getElementById('cases');
    if (element) element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-cyan-50/30 pt-16 pb-24">
      <div className="absolute top-0 right-0 w-96 h-96 bg-cyanpv/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-50 border border-cyanpv/30 text-cyanpv text-sm font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyanpv opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyanpv"></span>
              </span>
              Implementação em 30 dias • ROI garantido
            </div>

            <h1 className="text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight leading-tight">
              Automatize seu negócio com
              <span className="block mt-2 bg-gradient-to-r from-cyanpv to-indigo-700 bg-clip-text text-transparent">
                Inteligência Artificial
              </span>
            </h1>

            <p className="text-xl text-slate-600 leading-relaxed max-w-xl">
              Soluções enterprise de IA que reduzem custos operacionais em até <span className="font-bold text-slate-900">75%</span> e aumentam a produtividade exponencialmente.
            </p>

            <div className="space-y-3">
              {['Análise gratuita de processos', 'SLA de suporte em menos de 1 hora', 'Garantia de ROI em 6 meses'].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                  <span className="text-slate-700 font-medium">{item}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button onClick={() => window.open(whatsappUrl, '_blank')} className="px-8 py-6 text-lg rounded-xl">
                Agendar Demo Executiva
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <button onClick={scrollToCases} className="px-8 py-6 text-lg rounded-xl border-2 border-slate-200 hover:border-slate-300">
                <span className="inline-flex items-center"><Play className="w-5 h-5 mr-2" /> Ver Cases</span>
              </button>
            </div>

            <div className="flex items-center gap-8 pt-6 text-sm text-slate-500">
              <div>
                <div className="text-2xl font-bold text-slate-900">R$ 2.5M+</div>
                <div>Economizado para clientes</div>
              </div>
              <div className="w-px h-12 bg-slate-200" />
              <div>
                <div className="text-2xl font-bold text-slate-900">98%</div>
                <div>Taxa de satisfação (NPS)</div>
              </div>
              <div className="w-px h-12 bg-slate-200" />
              <div>
                <div className="text-2xl font-bold text-slate-900">50+</div>
                <div>Empresas atendidas</div>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.2 }} className="relative hidden lg:block">
            <div className="relative w-full aspect-square">
              <div className="absolute inset-0 bg-gradient-to-br from-cyanpv/20 to-indigo-700/20 rounded-3xl backdrop-blur-3xl" />
              <div className="absolute inset-4 bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl border border-slate-200/50 p-8">
                <div className="space-y-4">
                  <div className="h-4 bg-gradient-to-r from-cyanpv to-indigo-600 rounded-full w-1/3" />
                  <div className="space-y-3">
                    {[80, 95, 65, 88].map((width, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-slate-100 rounded-lg" />
                        <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-cyanpv to-indigo-600" style={{ width: `${width}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-4 pt-6">
                    {[{ label: 'Automação', value: '87%' }, { label: 'Eficiência', value: '92%' }].map((stat, idx) => (
                      <div key={idx} className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                        <div className="text-xs text-slate-500 mb-1">{stat.label}</div>
                        <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
