import React from 'react';
import { User, Code, Cpu, Briefcase, GraduationCap, Award, Sparkles, Mail } from 'lucide-react';

const navItems = [
  { label: 'ABOUT ME', target: 'about', icon: User, color: 'bg-violet-600' },
  { label: 'SKILLS', target: 'skills', icon: Code, color: 'bg-blue-500' },
  { label: 'ML LAB', target: 'mllab', icon: Cpu, color: 'bg-emerald-500' },
  { label: 'PROJECTS', target: 'projects', icon: Briefcase, color: 'bg-orange-500' },
  { label: 'EDUCATION', target: 'education', icon: GraduationCap, color: 'bg-pink-500' },
  { label: 'CERTIFICATIONS', target: 'certifications', icon: Award, color: 'bg-indigo-500' },
  { label: 'EXPERIENCE', target: 'experience', icon: Sparkles, color: 'bg-rose-500' },
  { label: 'CONTACT', target: 'contact', icon: Mail, color: 'bg-teal-500' }
];

export default function QuickNavigate() {
  const handleScroll = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-8 mt-12 mb-16">
      <h4 className="text-center text-[10px] font-extrabold tracking-widest text-slate-400 uppercase mb-8">
        QUICK NAVIGATE
      </h4>
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-4 justify-items-center">
        {navItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <button
              key={index}
              onClick={() => handleScroll(item.target)}
              className="flex flex-col items-center justify-center bg-white border border-slate-100 p-4 rounded-xl w-24 h-24 shadow-sm hover:shadow-md transition-all duration-300 group cursor-pointer"
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white mb-2 shadow-sm ${item.color} group-hover:scale-105 transition-transform duration-300`}>
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-[9px] font-black text-slate-500 text-center tracking-tight">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
