'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { Bot, FileText, Users, BarChart3, MessageSquare, Zap } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function Solutions() {
  const solutions = [
    { icon: Bot, title: 'Automação de Processos', description: 'RPA inteligente que elimina tarefas repetitivas e reduz erros operacionais em até 95%.', metrics: ['75% redução de custos', '10x mais rápido'] },
    { icon: FileText, title: 'Análise Documental', description: 'OCR avançado e processamento de documentos com IA para extrair dados com 99.8% de precisão.', metrics: ['99.8% precisão', 'Milhares de docs/dia'] },
    { icon: MessageSquare, title: 'Chatbots Inteligentes', description: 'Assistentes virtuais que entendem contexto e resolvem 85% das solicitações sem intervenção humana.', metrics: ['85% resolução automática', '24/7 disponível'] },
    { icon: BarChart3, title: 'Analytics Preditivos', description: 'Machine learning para prever tendências, demandas e otimizar decisões estratégicas.', metrics: ['Previsão 92% acurada', 'Insights em tempo real'] },
    { icon: Users, title: 'CRM com IA', description: 'Gestão inteligente de clientes com recomendações automáticas e scoring preditivo.', metrics: ['35% mais conversões', 'ROI em 4 meses'] },
    { icon: Zap, title: 'Integrações Enterprise', description: 'Conectamos sua IA com qualquer sistema: ERP, CRM, APIs e bancos de dados legados.', metrics: ['100+ integrações', 'Setup em dias'] }
  ];

  return (
    <div id="solucoes" className="bg-gradient-to-br from-slate-50 to-white py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-16">
          <div className="inline-block px-4 py-2 rounded-full bg-cyan-50 text-cyanpv text-sm font-semibold mb-4">Soluções Enterprise</div>
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">Transforme cada processo com IA</h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">Tecnologia de ponta que se adapta ao seu negócio, não o contrário</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {solutions.map((solution, idx) => (
            <motion.div key={idx} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: idx * 0.1 }}>
              <Card className="h-full hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300 group hover:-translate-y-1 cursor-pointer">
                <CardContent className="p-8">
                  <div className="w-14 h-14 bg-gradient-to-br from-cyanpv to-indigo-700 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <solution.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{solution.title}</h3>
                  <p className="text-slate-600 mb-6 leading-relaxed">{solution.description}</p>
                  <div className="space-y-2">
                    {solution.metrics.map((metric, metricIdx) => (
                      <div key={metricIdx} className="flex items-center gap-2 text-sm">
                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                        <span className="text-slate-700 font-medium">{metric}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
