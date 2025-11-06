'use client';
import React from 'react';
import { Sparkles, Mail, Phone, Globe, Linkedin, Github } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0A0D14] text-slate-300 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-9 h-9 bg-gradient-to-br from-cyanpv to-indigo-700 rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-white">PrimeVector</span>
            </div>
            <p className="text-sm text-slate-400">Inteligência Artificial com precisão executiva.</p>
          </div>
          <div>
            <div className="text-white font-semibold mb-3">Empresa</div>
            <ul className="space-y-2 text-sm">
              <li><a className="hover:text-white" href="#solucoes">Soluções</a></li>
              <li><a className="hover:text-white" href="#cases">Cases</a></li>
              <li><a className="hover:text-white" href="#processo">Processo</a></li>
            </ul>
          </div>
          <div>
            <div className="text-white font-semibold mb-3">Contato</div>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2"><Mail className="w-4 h-4"/> contato@primevector.ai</li>
              <li className="flex items-center gap-2"><Phone className="w-4 h-4"/> +55 (67) 9 9999-9999</li>
              <li className="flex items-center gap-2"><Globe className="w-4 h-4"/> www.primevector.ai</li>
            </ul>
          </div>
          <div>
            <div className="text-white font-semibold mb-3">Social</div>
            <div className="flex items-center gap-3 text-slate-300">
              <a href="#" className="hover:text-white"><Linkedin className="w-5 h-5"/></a>
              <a href="#" className="hover:text-white"><Github className="w-5 h-5"/></a>
            </div>
          </div>
        </div>
        <div className="border-t border-slate-800 mt-8 pt-6 text-xs text-slate-500">© {new Date().getFullYear()} PrimeVector Intelligence. Todos os direitos reservados.</div>
      </div>
    </footer>
  );
}
