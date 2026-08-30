import React from 'react';
import { GraduationCap, FileText, Award } from 'lucide-react';

export default function EducationCard({ title, institution, dates, badgeText, isHighlighted, iconType }) {
  const IconComponent = () => {
    switch (iconType) {
      case 'graduation':
        return <GraduationCap className="w-6 h-6 text-white" />;
      case 'document':
        return <FileText className="w-6 h-6 text-violet-600" />;
      case 'award':
        return <Award className="w-6 h-6 text-violet-600" />;
      default:
        return <GraduationCap className="w-6 h-6 text-violet-600" />;
    }
  };

  return (
    <div className={`w-full bg-white border border-slate-100 rounded-2xl p-6 transition-all duration-300 ${
      isHighlighted 
        ? 'shadow-lg shadow-slate-200/80 border-slate-200/50' 
        : 'shadow-sm shadow-slate-100/50 border-slate-100'
    }`}>
      <div className="flex flex-col sm:flex-row items-start gap-4">
        {/* Icon Container */}
        <div className={`flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-xl ${
          isHighlighted 
            ? 'bg-gradient-to-br from-violet-600 to-pink-500' 
            : 'bg-slate-50 border border-slate-100'
        }`}>
          <IconComponent />
        </div>

        {/* Info Content */}
        <div className="flex-grow space-y-1">
          <h3 className="text-lg font-bold text-slate-800 leading-tight">
            {title}
          </h3>
          <p className="text-sm font-medium text-slate-500">
            {institution}
          </p>
          <p className="text-xs font-semibold text-slate-400">
            {dates}
          </p>
          
          {/* Badge */}
          <div className="pt-2">
            <span className="inline-block px-3 py-1 text-xs font-bold text-violet-600 bg-violet-50 rounded-lg">
              {badgeText}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
