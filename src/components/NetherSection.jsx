import React, { useState } from 'react';
import { Flame, Code, BookOpen, Layers, Database, FolderGit, Cpu, Settings } from 'lucide-react';

const SKILLS_DATA = [
  { name: 'C Language', category: 'Language', icon: Code, level: 35, status: 'Learning (Syntax & Algorithms)', qty: 'Lv. 1' },
  { name: 'C++', category: 'Language', icon: Code, level: 50, status: 'Learning (OOP & DSA Practice)', qty: 'Lv. 2' },
  { name: 'Python', category: 'Language', icon: Cpu, level: 55, status: 'Learning (ML model training)', qty: 'Lv. 2' },
  { name: 'JavaScript', category: 'Language', icon: Code, level: 45, status: 'Learning (Interactive UI engines)', qty: 'Lv. 1' },
  
  { name: 'HTML5', category: 'Web Dev', icon: Layers, level: 60, status: 'Developing (Semantic structures)', qty: 'Lv. 3' },
  { name: 'CSS3', category: 'Web Dev', icon: Layers, level: 50, status: 'Developing (Modern layouts & CSS grids)', qty: 'Lv. 2' },
  
  { name: 'Data Structures', category: 'Core CS', icon: Database, level: 45, status: 'Active Study (Arrays, lists, structures)', qty: 'Lv. 2' },
  { name: 'OOP', category: 'Core CS', icon: Settings, level: 40, status: 'Active Study (Classes & encapsulation)', qty: 'Lv. 1' },
  { name: 'Problem Solving', category: 'Core CS', icon: BookOpen, level: 50, status: 'Active Practice (Fundamentals)', qty: 'Lv. 2' },
  
  { name: 'Git', category: 'Tools', icon: FolderGit, level: 55, status: 'Actively Using (Commit loops)', qty: 'Lv. 2' },
  { name: 'GitHub', category: 'Tools', icon: FolderGit, level: 60, status: 'Actively Using (Host repositories)', qty: 'Lv. 3' },
  
  { name: 'Machine Learning', category: 'Specialty', icon: Cpu, level: 30, status: 'Learning (Foundations & Model Training)', qty: 'Lv. 1' }
];

const EDUCATION_BLOCKS = [
  {
    level: 'LEVEL 3',
    title: 'Bachelor of Technology',
    institution: 'Lovely Professional University (LPU)',
    spec: 'Computer Science & Engineering (Artificial Intelligence & Machine Learning)',
    period: '2025 – 2029',
    desc: 'Currently pursuing a B.Tech degree with a focus on Computer Science fundamentals, Artificial Intelligence, and Machine Learning. Active in 3rd Semester.',
    type: 'Bedrock block'
  },
  {
    level: 'LEVEL 2',
    title: 'Senior Secondary Education',
    institution: 'Army Public School, Gorakhpur',
    spec: 'Class 12 Board Examination',
    period: 'Passing Year: 2025',
    desc: 'Completed senior secondary education with a strong academic foundation.',
    grade: 'Score: 90%',
    type: 'Obsidian block'
  },
  {
    level: 'LEVEL 1',
    title: 'Secondary Education',
    institution: 'Army Public School, Gorakhpur',
    spec: 'Class 10 Board Examination',
    period: 'Passing Year: 2023',
    desc: 'Built a strong foundation in academics and developed an early interest in technology and problem-solving.',
    grade: 'Score: 94.6%',
    type: 'Netherrack block'
  }
];

export default function NetherSection() {
  const [activeSlot, setActiveSlot] = useState(null);

  return (
    <div className="space-y-16">
      
      {/* ── SKILLS BOX (MODERN GLASS TABLET CHEST) ─────────── */}
      <section className="glass-card hover:translate-y-0 p-6 md:p-8 rounded-2xl border border-[#C0392B]/20 relative overflow-hidden">
        {/* Subtle orange lava backglow */}
        <div className="absolute top-0 right-0 w-1.5 h-full flowing-lava opacity-40" />
        <div className="absolute top-0 left-0 w-1.5 h-full flowing-lava opacity-40" />

        <div className="mb-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Flame className="w-5 h-5 text-nether-red animate-pulse" />
            <h3 className="font-sans text-lg font-black uppercase text-white tracking-wide">
              Active Skills Chest
            </h3>
          </div>
          <span className="font-mono text-[8px] border border-red-500/30 text-nether-red bg-red-950/20 px-2 py-0.5 rounded-full">
            Dim: Nether
          </span>
        </div>

        <p className="font-sans text-xs text-slate-400 max-w-xl mb-6 leading-relaxed">
          Hover over an inventory slot to display my skills and learning details. These represent technologies I am currently learning and developing.
        </p>

        {/* The Chest Grid layout */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
          {SKILLS_DATA.map((skill, index) => {
            const IconComponent = skill.icon;
            const isHovered = activeSlot === index;
            
            return (
              <div 
                key={index}
                onMouseEnter={() => setActiveSlot(index)}
                onMouseLeave={() => setActiveSlot(null)}
                className={`minecraft-slot w-full aspect-square flex flex-col items-center justify-center p-3 relative cursor-help rounded-lg ${isHovered ? 'active scale-105' : ''}`}
              >
                <span className="absolute bottom-1 right-2 font-mono text-[9px] text-[#A855F7] font-black z-20">
                  {skill.qty}
                </span>

                <IconComponent className={`w-8 h-8 ${isHovered ? 'text-amber-400' : 'text-slate-400'} mb-1 transition-colors`} />
                <span className="text-[8px] font-black font-mono text-slate-400 text-center truncate max-w-full">
                  {skill.name.split(' ')[0]}
                </span>

                {/* Chest Hover Tooltip popup */}
                {isHovered && (
                  <div className="absolute z-50 bottom-[105%] left-1/2 -translate-x-1/2 w-64 bg-[#141414] border border-white/10 text-white p-3.5 text-[10px] shadow-25 rounded-md font-mono pointer-events-none space-y-1.5 animate-fadeIn">
                    <p className="text-amber-450 font-extrabold text-[12px] uppercase">
                      {skill.name}
                    </p>
                    <p className="text-[8px] text-zinc-500 font-bold border-b border-white/5 pb-1">
                      Type: {skill.category}
                    </p>
                    <p className="font-sans text-zinc-300">
                      Learn Tracker: {skill.status}
                    </p>
                    <div className="pt-1 flex items-center gap-1.5">
                      <span className="text-zinc-500 text-[8.5px]">PROGRESS:</span>
                      <div className="flex-grow bg-zinc-900 h-2 border border-zinc-800 rounded-sm overflow-hidden relative">
                        <div 
                          className="bg-gradient-to-r from-nether-red to-orange-400 h-full"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                      <span className="text-amber-400 text-[8.5px]">{skill.level}%</span>
                    </div>
                  </div>
                )}

              </div>
            );
          })}
        </div>
      </section>

      {/* ── EDUCATION TIMELINE (MODERN QUEST LOG) ────────── */}
      <section className="glass-card hover:translate-y-0 p-6 md:p-10 rounded-2xl border border-white/10 relative">
        <span className="font-mono text-[9px] text-[#C0392B] uppercase tracking-wider mb-2 block">
          ✦ quest levels
        </span>
        <h2 className="font-sans text-xl md:text-2xl font-black uppercase text-white mb-8 bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
          My Academic Quest Log
        </h2>

        {/* Dynamic Card Layers */}
        <div className="space-y-6">
          {EDUCATION_BLOCKS.map((block, index) => (
            <div 
              key={index}
              className="bg-black/30 border border-white/5 p-5 md:p-6 rounded-xl hover:border-[#C0392B]/50 transition-colors group flex flex-col md:flex-row md:items-center justify-between gap-4 py-6"
            >
              <div>
                <span className="font-mono text-[8px] bg-red-950/20 text-[#C0392B] border border-[#C0392B]/35 px-2.5 py-0.5 rounded-full font-black uppercase tracking-wider mb-2 inline-block">
                  {block.level} • {block.type}
                </span>

                <h3 className="font-sans text-sm md:text-base font-extrabold text-white group-hover:text-red-400 transition-colors uppercase">
                  {block.title}
                </h3>
                
                <p className="font-sans text-xs text-zinc-400 mt-1">
                  {block.institution}
                </p>

                {block.spec && (
                  <p className="font-sans text-xs text-[#7CB95A] font-bold mt-1.5">
                    {block.spec}
                  </p>
                )}

                <p className="font-sans text-xs text-slate-350 mt-3 leading-relaxed max-w-xl">
                  {block.desc}
                </p>
              </div>

              <div className="flex flex-col items-start md:items-end justify-between font-mono text-[10px] md:text-right border-t border-white/5 md:border-0 pt-3 md:pt-0 mt-3 md:mt-0 gap-2 shrink-0">
                <span className="text-amber-400 font-extrabold bg-[#1A1A1A] border border-white/10 flex items-center gap-1.5 px-3 py-1 rounded-md">
                  ⏱ {block.period}
                </span>
                {block.grade && (
                  <span className="text-emerald-400 font-extrabold bg-[#1A1A1A] border border-white/10 px-3 py-1 rounded-md">
                    📊 {block.grade}
                  </span>
                )}
              </div>

            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
