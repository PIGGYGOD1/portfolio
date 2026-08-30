import React from 'react';
import { Github, BarChart3, Database, Cpu, FileSpreadsheet, ExternalLink } from 'lucide-react';

export default function ProjectCard({ title, description, tags, githubUrl, iconType, iconColor }) {
  const getIcon = () => {
    switch (iconType) {
      case 'barchart':
        return <BarChart3 className="w-5 h-5" style={{ color: iconColor || '#f97316' }} />;
      case 'database':
        return <Database className="w-5 h-5" style={{ color: iconColor || '#10b981' }} />;
      case 'cpu':
        return <Cpu className="w-5 h-5" style={{ color: iconColor || '#10b981' }} />;
      case 'spreadsheet':
        return <FileSpreadsheet className="w-5 h-5" style={{ color: iconColor || '#10b981' }} />;
      default:
        return <Database className="w-5 h-5" style={{ color: iconColor || '#8b5cf6' }} />;
    }
  };

  const getIconBg = () => {
    // Return a soft background based on iconColor
    if (iconColor === '#f97316') return 'bg-orange-50';
    if (iconColor === '#10b981' || iconColor === '#059669') return 'bg-emerald-50';
    return 'bg-violet-50';
  };

  return (
    <div className="bg-white border border-slate-100/80 rounded-2xl p-6 shadow-md shadow-slate-150/40 hover:shadow-lg transition-all duration-300 flex flex-col justify-between">
      <div>
        {/* Project Icon */}
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${getIconBg()}`}>
          {getIcon()}
        </div>

        {/* Title */}
        <h3 className="text-base font-extrabold text-slate-800 leading-snug mb-2">
          {title}
        </h3>

        {/* Description */}
        <p className="text-xs text-slate-500 leading-relaxed mb-4">
          {description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {tags.map((tag, idx) => (
            <span key={idx} className="px-2.5 py-0.5 text-[10px] font-bold text-slate-500 bg-slate-50 border border-slate-100 rounded-md">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* GitHub Link */}
      {githubUrl && (
        <a 
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-bold text-violet-600 hover:text-violet-700 mt-2 self-start"
        >
          <Github className="w-4 h-4" />
          <span>View on GitHub</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      )}
    </div>
  );
}
