'use client';
import React from 'react';
import { Shield, Award, Lock } from 'lucide-react';

export default function TopBar() {
  return (
    <div className="bg-slate-900 text-slate-200 py-2.5 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between text-xs sm:text-sm">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-cyanpv" />
              <span className="font-medium">ISO 27001</span>
            </div>
            <div className="hidden sm:flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-cyanpv" />
              <span className="font-medium">SOC 2 Type II</span>
            </div>
            <div className="hidden md:flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-cyanpv" />
              <span className="font-medium">LGPD Compliant</span>
            </div>
          </div>
          <div className="text-slate-400">
            🏆 <span className="font-medium text-slate-200">Top AI Solutions</span>
          </div>
        </div>
      </div>
    </div>
  );
}
