import React, { useState } from 'react';
import { Eye, Code, ArrowUpRight, Github, Award, Megaphone } from 'lucide-react';
import DigitCanvas from './DigitCanvas';

const PROJECTS_DATA = [
  {
    id: 'mnist',
    title: 'ML Number Prediction Model',
    subtitle: 'Machine Learning Project',
    desc: 'A machine learning project where I trained a model to predict a number drawn or selected by a user. This project explored model training, MNIST datasets, and classification confidence scores.',
    focus: ['Machine Learning', 'Python', 'Model Training', 'Prediction'],
    interactive: true,
    github: 'https://github.com/PIGGYGOD1'
  },
  {
    id: 'multiplayer',
    title: 'Multiplayer Game',
    subtitle: 'Interactive Multiplayer Project',
    desc: 'Developed a multiplayer game that allows multiple players to interact and play together. The project involved designing custom physics, server handshake, and game logic syncs.',
    focus: ['Programming', 'Game Logic', 'User Interaction', 'Multiplayer Systems'],
    interactive: false,
    github: 'https://github.com/PIGGYGOD1'
  },
  {
    id: 'gesture',
    title: 'Gesture-Controlled Module',
    subtitle: 'Computer Vision & Gesture Control',
    desc: 'Developed a Python-based gesture-controlled module that uses hand or body gestures as input for controlling computer actions dynamically via visual cameras.',
    focus: ['Python', 'Gesture Recognition', 'Computer Vision', 'Human-Computer Interaction'],
    interactive: false,
    github: 'https://github.com/PIGGYGOD1'
  }
];

export default function EndSection() {
  const [activeProject, setActiveProject] = useState('mnist');

  return (
    <div className="space-y-16">
      
      {/* ── PROJECTS LIST ────────────────────────────────── */}
      <section className="glass-card hover:translate-y-0 p-6 md:p-10 rounded-2xl border border-white/10 relative">
        <div className="absolute top-3 right-3 w-2.5 h-2.5 bg-end-light rounded-full animate-ping" />

        <div className="mb-6 flex justify-between items-center text-slate-205">
          <div>
            <span className="font-mono text-[9px] text-[#A855F7] uppercase tracking-wider mb-1 block">
              ✦ legendary assets
            </span>
            <h2 className="font-sans text-xl md:text-2xl font-black uppercase text-white tracking-wide bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
              Project Vault Drops
            </h2>
          </div>
          <span className="font-mono text-[8px] border border-purple-500/30 text-end-light bg-purple-950/20 px-2 py-0.5 rounded-full select-none self-start">
            Dim: The End
          </span>
        </div>

        <p className="font-sans text-xs text-slate-400 max-w-xl mb-8 leading-relaxed">
          Select an item from the inventory below. Projects include machine learning models, interactive multiplayer games, and CV gesture control modules.
        </p>

        {/* Tab Header Selector */}
        <div className="flex flex-wrap gap-2 mb-8 border-b border-white/5 pb-4">
          {PROJECTS_DATA.map((proj) => (
            <button
              key={proj.id}
              onClick={() => setActiveProject(proj.id)}
              className={`minecraft-button px-4 py-2 text-[10px] font-black rounded-lg ${activeProject === proj.id ? 'bg-[#7D26CD] text-white border-color-[#A855F7] text-shadow-none' : 'bg-stone/30'}`}
            >
              <span>{proj.title}</span>
            </button>
          ))}
        </div>

        {/* Selected Project Content */}
        {PROJECTS_DATA.map((proj) => {
          if (proj.id !== activeProject) return null;
          return (
            <div key={proj.id} className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start animate-fadeIn">
              
              {/* Info Column */}
              <div className="space-y-6">
                <div>
                  <span className="font-mono text-[8px] text-[#A855F7] tracking-widest uppercase">
                    {proj.subtitle}
                  </span>
                  <h3 className="font-sans text-base font-extrabold text-white mt-1 uppercase">
                    {proj.title}
                  </h3>
                </div>

                <p className="font-sans text-xs md:text-sm text-slate-300 leading-relaxed">
                  {proj.desc}
                </p>

                {/* Focus Areas */}
                <div>
                  <p className="font-mono text-[8px] text-zinc-550 font-bold uppercase tracking-wider mb-2">Focus Areas</p>
                  <div className="flex flex-wrap gap-2">
                    {proj.focus.map((tag, idx) => (
                      <span 
                        key={idx} 
                        className="font-mono text-[9px] bg-black/40 border border-white/5 text-slate-300 px-2.5 py-1 rounded-[2px]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* GitHub link button */}
                <div className="pt-4 flex gap-3">
                  <a
                    href={proj.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="minecraft-button inline-flex items-center gap-1.5 px-4 py-2 font-mono text-[10px] font-black rounded-lg"
                  >
                    <Github className="w-4 h-4" />
                    <span>Open GitHub Code</span>
                  </a>
                </div>
              </div>

              {/* Demo Sandbox Frame */}
              <div className="w-full">
                {proj.interactive ? (
                  <div className="space-y-3">
                    <p className="font-mono text-[8px] text-[#A855F7] font-black tracking-widest uppercase text-center md:text-left">
                      💡 Interactive Demo Playground
                    </p>
                    <div className="bg-black/20 rounded-xl overflow-hidden border border-white/5 shadow-inner p-1">
                      <DigitCanvas />
                    </div>
                  </div>
                ) : (
                  <div className="bg-black/30 w-full rounded-2xl border border-white/5 p-8 flex flex-col items-center justify-center text-center aspect-[5/3] shadow-inner">
                    <div className="w-12 h-12 bg-zinc-900 border border-white/10 rounded-xl flex items-center justify-center text-[#ffffa0] mb-4 font-mono text-sm shadow-md">
                      ❓
                    </div>
                    <h4 className="font-sans text-xs font-bold text-white uppercase">Interactive Demo</h4>
                    <p className="font-sans text-[11px] text-slate-400 max-w-[200px] mt-2 leading-relaxed">
                      Source code compiled and verified. Drawing playground active exclusively for the Neural Net Digit Model.
                    </p>
                  </div>
                )}
              </div>

            </div>
          );
        })}
      </section>

      {/* ── EXPERIENCE SECTION ───────────────────────────── */}
      <section className="glass-card hover:translate-y-0 p-6 md:p-10 rounded-2xl border border-white/10 relative">
        <span className="font-mono text-[9px] text-[#A855F7] uppercase tracking-wider mb-2 block">
          ✦ Campaign Quest
        </span>
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <h2 className="font-sans text-xl md:text-2xl font-black uppercase text-white tracking-wide bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
            Experience & Activities
          </h2>
          
          <div className="flex items-center gap-2 font-mono text-[9px] bg-slate-900 border border-white/5 px-3 py-1 text-slate-350 rounded-full self-start md:self-auto">
            <Megaphone className="w-3.5 h-3.5 text-[#A855F7]" />
            <span>Community Awareness Outreaching</span>
          </div>
        </div>

        <div className="bg-black/30 border border-white/5 p-5 md:p-6 rounded-xl hover:border-[#A855F7]/30 transition-colors">
          <span className="font-mono text-[8px] text-[#A855F7] block tracking-widest uppercase mb-1">
            Community Education & Environmental Awareness
          </span>
          <h3 className="font-sans text-sm md:text-base font-extrabold text-white">
            Environmental Awareness Campaign
          </h3>
          <p className="font-sans text-xs text-zinc-400 mt-1 uppercase">
            Gorakhpur, Uttar Pradesh, India • June 1 – July 31
          </p>

          <p className="font-sans text-xs md:text-sm text-slate-300 leading-relaxed mt-4">
            Participated in a multi-session environmental awareness initiative focused on educating locals about active pollution and its critical impacts on the ecosystem. Conducted approximately **6–7 awareness sessions**, with each session lasting around **2 hours**.
          </p>

          <div className="mt-6 border-t border-white/5 pt-4">
            <p className="font-mono text-[9px] text-zinc-550 font-black uppercase tracking-wider mb-3">Campaign Topics Covered</p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-slate-450 font-sans list-disc list-inside">
              <li>Importance of environmental protection</li>
              <li>Different types of pollution & footprints</li>
              <li>Impact of pollution on natural habitats</li>
              <li>Community-led local conservation</li>
              <li>Importance of taking immediate responsible actions</li>
            </ul>
          </div>
        </div>
      </section>

    </div>
  );
}
