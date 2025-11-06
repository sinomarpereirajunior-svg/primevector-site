'use client';
import React from 'react';
import Button from '@/components/ui/button';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function ContactSection() {
  return (
    <section id="contato-form" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Entre em contato</h2>
            <p className="text-slate-600 mb-6">Agende uma conversa executiva. Sem compromisso, com precisão.</p>
            <div className="space-y-3 text-slate-700">
              <div className="flex items-center gap-3"><Mail className="w-5 h-5 text-cyanpv"/> contato@primevector.ai</div>
              <div className="flex items-center gap-3"><Phone className="w-5 h-5 text-cyanpv"/> +55 (67) 9 9999-9999</div>
              <div className="flex items-center gap-3"><MapPin className="w-5 h-5 text-cyanpv"/> Campo Grande - MS</div>
            </div>
          </div>
          <form className="rounded-2xl border border-slate-200 p-6 bg-gradient-to-b from-white to-slate-50 space-y-4">
            <div>
              <label className="text-sm text-slate-600">Nome</label>
              <input className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-cyanpv" placeholder="Seu nome" />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-slate-600">Email</label>
                <input className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-cyanpv" placeholder="voce@empresa.com" />
              </div>
              <div>
                <label className="text-sm text-slate-600">Telefone</label>
                <input className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-cyanpv" placeholder="(xx) x xxxx-xxxx" />
              </div>
            </div>
            <div>
              <label className="text-sm text-slate-600">Mensagem</label>
              <textarea className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 h-28 focus:outline-none focus:ring-2 focus:ring-cyanpv" placeholder="Conte brevemente seu desafio" />
            </div>
            <Button className="px-6">Enviar</Button>
            <p className="text-xs text-slate-500">Ao enviar, você concorda com nossa Política de Privacidade.</p>
          </form>
        </div>
      </div>
    </section>
  );
}
