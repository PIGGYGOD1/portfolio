import React from 'react';
import { Award } from 'lucide-react';

export default function CertificationCard({ provider, title }) {
  return (
    <div className="bg-white border border-slate-100 rounded-xl p-5 shadow-sm shadow-slate-100/50 hover:shadow-md transition-all duration-300 flex items-start gap-4">
      <div className="flex-shrink-0 p-2 bg-violet-50 rounded-lg">
        <Award className="w-5 h-5 text-violet-600" />
      </div>
      <div>
        <span className="block text-xs font-bold text-violet-500 uppercase tracking-widest mb-1">
          {provider}
        </span>
        <h4 className="text-sm font-semibold text-slate-800 leading-tight">
          {title}
        </h4>
      </div>
    </div>
  );
}
