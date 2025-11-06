'use client';
import React from 'react';
import { motion } from 'framer-motion';

export default function ClientLogos() {
  const clients = ['TechCorp', 'GlobalBank', 'MegaRetail', 'HealthPlus', 'LogiTrans', 'FinanceHub'];
  return (
    <div className="bg-white py-16 border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-12">
          <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">Confiança de empresas líderes</p>
          <h2 className="text-3xl font-bold text-slate-900">Quem transforma com a gente</h2>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
          {clients.map((client, idx) => (
            <motion.div key={idx} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: idx * 0.1 }} className="flex items-center justify-center">
              <div className="px-6 py-4 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors duration-200 w-full flex items-center justify-center">
                <span className="text-lg font-bold text-slate-400 hover:text-slate-600 transition-colors">{client}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
