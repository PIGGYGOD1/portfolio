import React from 'react';
import SectionHeader from './SectionHeader';

export default function AboutMe() {
  return (
    <div className="max-w-4xl mx-auto px-4 md:px-8 mt-16 scroll-mt-24" id="about">
      {/* Target Badge/Header */}
      <SectionHeader badgeText="ABOUT ME" headingText="Let me introduce myself" />

      {/* Grid: Text on left, image/decorative card on right info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mt-6">
        
        {/* Paragraph text */}
        <div className="space-y-4 text-xs font-semibold text-slate-500 leading-relaxed text-justify">
          <p>
            I am a passionate <strong className="text-slate-800">Computer Science Engineering student</strong> at Lovely Professional University, currently pursuing my B.Tech degree. My journey in tech has been driven by a deep curiosity for understanding how things work and a desire to create meaningful solutions.
          </p>
          <p>
            With a strong foundation in <strong className="text-slate-800">Data Structures and Algorithms</strong>, I enjoy solving complex problems and optimizing solutions. My interest in <strong className="text-slate-800">Artificial Intelligence & Machine Learning (AI/ML)</strong> has led me to work with neural networks, data modeling, and predictive systems to build intelligent applications and derive deep insights.
          </p>
          <p>
            I am constantly learning and exploring new technologies, with a strong focus on software development and data science. I believe in writing clean, efficient code and building user-centric interfaces.
          </p>
        </div>

        {/* Decorative graphic card */}
        <div className="flex justify-center md:justify-end">
          <div className="relative w-full max-w-[320px] aspect-square rounded-2xl bg-gradient-to-br from-violet-600 to-pink-500 p-8 text-white flex flex-col justify-end shadow-lg shadow-violet-200/50">
            {/* Top decorative chip */}
            <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold tracking-wider">
              &gt;_ Coding
            </div>
            
            {/* Code Symbol Icon */}
            <div className="flex-grow flex items-center justify-center">
              <span className="text-5xl font-extrabold select-none opacity-90">&lt;/&gt;</span>
            </div>

            {/* Sub-label text */}
            <div>
              <p className="text-xs uppercase font-extrabold tracking-widest opacity-85 mb-1">Portfolio Owner</p>
              <h4 className="text-lg font-bold truncate">Prabal Pratap Singh</h4>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
