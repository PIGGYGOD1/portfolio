import React from 'react';
import { Compass, ArrowRight, Github } from 'lucide-react';

export default function OverworldSection({ onNavigateToSection }) {
  return (
    <div className="space-y-16">
      
      {/* ── HERO BANNER ─────────────────────────────────── */}
      <section className="relative overflow-hidden flex flex-col items-center text-center py-12 px-6 glass-card rounded-2xl border border-white/10">
        
        {/* Steve Avatar Frame (Based on original clean design, with premium Steve skin) */}
        <div className="relative mb-6 group">
          {/* Neon running border circle */}
          <div className="absolute inset-0 bg-gradient-to-tr from-pink-500 via-purple-500 to-grass-light rounded-full blur opacity-75 group-hover:opacity-100 transition-opacity animate-pulse" />
          <div className="relative w-28 h-28 bg-[#1e1e1e] rounded-full p-1.5 border border-white/20 overflow-hidden shadow-2xl flex items-center justify-center">
            <img 
              src="https://mc-heads.net/avatar/steve/120.png" 
              alt="Minecraft Steve Profile Avatar" 
              className="w-full h-full object-contain rounded-full border border-white/5 bg-zinc-900"
              onError={(e) => {
                // Return fallback minotar avatar if server goes down
                e.target.src = "https://minotar.net/helm/steve/120.png";
              }}
            />
          </div>
          {/* Small levels badge indicator */}
          <div className="absolute -bottom-1 -right-1 bg-grass border border-stone px-2 py-0.5 font-mono text-[8px] font-black text-white rounded-md tracking-wider">
            LVL 3
          </div>
        </div>

        {/* Small subtitle tag */}
        <span className="font-mono text-[9px] text-[#7CB95A] tracking-wider uppercase mb-3 flex items-center gap-1.5 bg-[#5D8A3C]/10 border border-[#5D8A3C]/30 px-3 py-1 rounded-full">
          <span className="w-1.5 h-1.5 bg-grass rounded-full animate-ping" />
          ✦ Status: Coding Overworld
        </span>

        {/* Brand large heading in clean font */}
        <h1 className="font-sans text-3xl md:text-5xl font-black tracking-tight text-white mb-6 uppercase leading-none max-w-2xl bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
          Building My Foundation.<br />
          <span className="bg-gradient-to-r from-grass-light to-emerald-400 bg-clip-text text-transparent">Creating What Comes Next.</span>
        </h1>

        <p className="font-sans text-sm md:text-base text-slate-300 max-w-2xl leading-relaxed mb-4">
          I’m <strong className="text-white font-semibold">Prabal Pratap Singh</strong>, a Computer Science student specializing in Artificial Intelligence and Machine Learning at Lovely Professional University. I’m currently learning, building, and exploring software engineering.
        </p>

        <p className="font-sans text-xs text-slate-400 max-w-xl leading-relaxed mb-8">
          Currently focused on strengthening fundamentals in programming, Data Structures & Algorithms, and machine learning. I believe in learning by building: every concept becomes a chance to construct something real.
        </p>

        <div className="flex flex-wrap gap-4 justify-center">
          <button
            onClick={() => onNavigateToSection('end')}
            className="minecraft-button flex items-center gap-2 px-6 py-3 font-mono text-xs font-black rounded-lg"
          >
            <Compass className="w-4 h-4" />
            <span>Explore Work Drops</span>
          </button>
          
          <a
            href="https://github.com/PIGGYGOD1"
            target="_blank"
            rel="noopener noreferrer"
            className="minecraft-button flex items-center gap-2 px-6 py-3 font-mono text-xs font-black bg-stone/30 border-stone hover:bg-stone/50 rounded-lg"
          >
            <Github className="w-4 h-4" />
            <span>View GitHub</span>
          </a>
        </div>
      </section>

      {/* ── ABOUT ME ────────────────────────────────────── */}
      <section className="glass-card p-6 md:p-10 rounded-2xl relative shadow-2xl">
        <span className="font-mono text-[9px] text-wood uppercase tracking-wider mb-2 block">
          ✦ Player Codex Inventory
        </span>
        <h2 className="font-sans text-xl md:text-2xl font-black uppercase text-white mb-6 tracking-wide bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
          A Student, Builder, and Explorer
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          
          <div className="md:col-span-2 space-y-4 font-sans text-sm text-slate-300 leading-relaxed">
            <p>
              My journey in technology is driven by curiosity. I enjoy understanding how software works, solving problems through code, and turning ideas into real projects. Currently, I am building a strong foundation in programming, Data Structures and Algorithms, web development, and machine learning.
            </p>
            <p>
              My interests extend beyond technology. I am also interested in <strong className="text-grass-light font-medium">business, entrepreneurship, and travel</strong>. I see technology not just as a career path, but as a powerful tool for creating opportunities, solving real problems, and building things that can make an impact.
            </p>
            <p>
              My goal is to continuously grow as a <strong className="text-white font-medium">software engineer and problem solver</strong>, while exploring fresh ideas and innovation at the crossroads of technology, entrepreneurship, and travel.
            </p>
          </div>

          {/* Voxel status inventory */}
          <div className="bg-black/40 px-5 py-6 border border-white/10 rounded-xl relative shadow-inner">
            <div className="absolute top-3 right-3 w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping" />
            <h4 className="font-mono text-[8px] text-zinc-400 font-bold uppercase tracking-wider mb-4">
              Status Inventory
            </h4>
            
            <div className="space-y-3.5 font-mono text-[10px] text-slate-350">
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-zinc-500">LEVEL:</span>
                <span className="text-grass-light font-black">Semester 3</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-zinc-500">BUILD:</span>
                <span className="text-white">CSE (AI & ML)</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-zinc-500">GUILD:</span>
                <span className="text-white">LPU</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-zinc-500">GRADUATION:</span>
                <span className="text-white">2029</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">HOMELAND:</span>
                <span className="text-white text-right">Punjab, IN</span>
              </div>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
