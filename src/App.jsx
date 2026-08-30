import React, { useState, useEffect } from 'react';
import { Moon, Sun, Heart, Code2 } from 'lucide-react';

import OverworldSection from './components/OverworldSection';
import NetherSection from './components/NetherSection';
import EndSection from './components/EndSection';
import CraftingContact from './components/CraftingContact';

export default function App() {
  const [dimension, setDimension] = useState('overworld'); // 'overworld' | 'nether' | 'end'
  const [darkMode, setDarkMode] = useState(true);
  const [portalActive, setPortalActive] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [ringPos, setRingPos] = useState({ x: 0, y: 0 });
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Background gradient configuration based on dimension
  const DIMENSION_CONFIGS = {
    overworld: {
      name: 'OVERWORLD',
      themeClass: 'theme-overworld',
      portalBg: 'radial-gradient(circle, rgba(124, 185, 90, 0.95) 0%, rgba(93, 138, 60, 0.9) 60%, rgba(9, 9, 11, 1) 100%)',
      badge: '☀ DAY',
      bgGlows: [
        { color: 'bg-emerald-500/20', position: 'top-10 left-10 w-96 h-96' },
        { color: 'bg-green-500/15', position: 'bottom-20 right-10 w-80 h-80' },
        { color: 'bg-yellow-500/10', position: 'top-1/3 right-1/4 w-72 h-72' }
      ]
    },
    nether: {
      name: 'NETHER',
      themeClass: 'theme-nether',
      portalBg: 'radial-gradient(circle, rgba(230, 126, 34, 0.95) 0%, rgba(192, 57, 43, 0.9) 60%, rgba(9, 9, 11, 1) 100%)',
      badge: '🔥 NETHER',
      bgGlows: [
        { color: 'bg-red-500/20', position: 'top-10 left-10 w-96 h-96' },
        { color: 'bg-orange-500/20', position: 'bottom-20 right-10 w-80 h-80' },
        { color: 'bg-amber-600/15', position: 'top-1/3 right-1/4 w-72 h-72' }
      ]
    },
    end: {
      name: 'THE END',
      themeClass: 'theme-end',
      portalBg: 'radial-gradient(circle, rgba(168, 85, 247, 0.95) 0%, rgba(125, 38, 205, 0.9) 60%, rgba(9, 9, 11, 1) 100%)',
      badge: '🌌 VOID',
      bgGlows: [
        { color: 'bg-purple-500/20', position: 'top-10 left-10 w-96 h-96' },
        { color: 'bg-violet-650/20', position: 'bottom-20 right-10 w-80 h-80' },
        { color: 'bg-indigo-500/15', position: 'top-1/3 right-1/4 w-72 h-72' }
      ]
    }
  };

  // Sync mode changes in main DOM doc class
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  // Track mouse coordinates for target cursor
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Delay ring cursor movement
  useEffect(() => {
    let timeout;
    const updateRing = () => {
      setRingPos((prev) => {
        const dx = mousePos.x - prev.x;
        const dy = mousePos.y - prev.y;
        return {
          x: prev.x + dx * 0.22,
          y: prev.y + dy * 0.22
        };
      });
      timeout = requestAnimationFrame(updateRing);
    };
    updateRing();
    return () => cancelAnimationFrame(timeout);
  }, [mousePos]);

  // Dimension Switch Portal Handler
  const transitionToDimension = (newDim) => {
    if (newDim === dimension) return;
    setPortalActive(true);
    setIsMobileMenuOpen(false);

    // Wait until portal fully blocks display before toggling DOM
    setTimeout(() => {
      setDimension(newDim);
    }, 455);

    // Fade out overlay rings
    setTimeout(() => {
      setPortalActive(false);
    }, 850);
  };

  const currentConfig = DIMENSION_CONFIGS[dimension];

  return (
    <div className="min-h-screen bg-[#09090b] text-[#fafafa] relative overflow-hidden pb-12 select-none">
      
      {/* ── AMBIENT GLOW CIRCLES (MODERN BACKGROUND ELEMENTS) ─ */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {currentConfig.bgGlows.map((glow, idx) => (
          <div 
            key={idx}
            className={`blur-node absolute ${glow.color} ${glow.position} transition-all duration-[1500ms]`}
          />
        ))}
      </div>

      {/* ── CUSTOM MOUSE CROSSHAIR ────────────────────────── */}
      <div 
        className="hidden md:block fixed pointer-events-none z-[9999] w-3.5 h-3.5 border border-black rounded-sm active:scale-90 transition-transform"
        style={{ 
          left: `${mousePos.x}px`, 
          top: `${mousePos.y}px`, 
          transform: 'translate(-50%, -50%)',
          backgroundColor: dimension === 'overworld' ? '#7CB95A' : dimension === 'nether' ? '#E67E22' : '#A855F7'
        }}
      />
      <div 
        className="hidden md:block fixed pointer-events-none z-[9998] w-6 h-6 border border-white/10 rounded-full transition-all duration-75"
        style={{ 
          left: `${ringPos.x}px`, 
          top: `${ringPos.y}px`, 
          transform: 'translate(-50%, -50%)'
        }}
      />

      {/* ── PORTAL TRANSITION OVERLAY ─────────────────────── */}
      <div className={`dimension-portal ${portalActive ? 'portal-active' : 'pointer-events-none'}`}>
        <div 
          className="portal-ring" 
          style={{ background: currentConfig.portalBg }}
        />
      </div>

      {/* ── HEADER NAVBAR (MODERN GLASS BAR) ────────────────── */}
      <header className="fixed top-0 left-0 right-0 z-50 h-20 bg-black/40 backdrop-blur-md border-b border-white/5 px-4 md:px-8 flex items-center justify-between">
        
        {/* Brand Logo with Minecraft chest-like block */}
        <button 
          onClick={() => transitionToDimension('overworld')}
          className="flex items-center gap-2.5 active:scale-95 transition-transform cursor-pointer"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-650 to-pink-500 p-0.5 border border-white/10 flex items-center justify-center font-mono text-[10px] font-black text-white shadow-lg">
            📦
          </div>
          <span className="font-sans text-sm font-black tracking-tight text-white uppercase bg-gradient-to-r from-white to-slate-450 bg-clip-text text-transparent">
            Prabal<span className="text-grass-light font-mono font-bold text-xs">[AI]</span>
          </span>
        </button>

        {/* Tab selector menu */}
        <nav className="hidden md:flex items-center gap-2">
          {Object.keys(DIMENSION_CONFIGS).map((dimKey) => {
            const conf = DIMENSION_CONFIGS[dimKey];
            const isActive = dimension === dimKey;
            
            return (
              <button
                key={dimKey}
                onClick={() => transitionToDimension(dimKey)}
                className={`minecraft-button px-4 py-2 font-mono text-[9px] font-black tracking-wide rounded-lg flex items-center gap-1.5 ${isActive ? 'bg-[#333] text-yellow-300 border-color-[#666] text-shadow-none' : 'bg-stone/20'}`}
              >
                <span>{conf.name}</span>
              </button>
            );
          })}
        </nav>

        {/* Action controls (Day/Night toggler & mobile panel) */}
        <div className="flex items-center gap-3">
          
          <button 
            onClick={() => setDarkMode(!darkMode)}
            className="flex items-center gap-1.5 bg-black/40 border border-white/10 hover:border-white/20 p-2 font-mono text-[9px] font-black text-white cursor-pointer rounded-lg active:scale-95 transition-transform"
          >
            {darkMode ? (
              <>
                <Moon className="w-3.5 h-3.5 text-indigo-400 fill-current animate-pulse" />
                <span className="hidden sm:inline">🌙 NIGHT</span>
              </>
            ) : (
              <>
                <Sun className="w-3.5 h-3.5 text-amber-400 fill-current animate-spin" style={{ animationDuration: '6s' }} />
                <span className="hidden sm:inline">☀ DAY</span>
              </>
            )}
          </button>

          {/* Mobile menu trigger */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden flex flex-col gap-1 cursor-pointer bg-black/40 border border-white/10 p-2 rounded-lg"
          >
            <span className={`w-5 h-0.5 bg-white transition-transform ${isMobileMenuOpen ? 'translate-y-1.5 rotate-45' : ''}`}></span>
            <span className={`w-5 h-0.5 bg-white ${isMobileMenuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`w-5 h-0.5 bg-white transition-transform ${isMobileMenuOpen ? '-translate-y-1.5 -rotate-45' : ''}`}></span>
          </button>

        </div>
      </header>

      {/* ── MOBILE MENU DRAWER ───────────────────────────── */}
      {isMobileMenuOpen && (
        <div className="fixed top-20 left-0 right-0 z-45 bg-[#09090b]/95 backdrop-blur-xl border-b border-white/5 p-6 flex flex-col gap-3 animate-slideDown max-h-[calc(100vh-80px)] overflow-y-auto">
          <p className="font-mono text-[8px] text-zinc-500 font-bold uppercase tracking-wider mb-2">Dimensions Menu</p>
          {Object.keys(DIMENSION_CONFIGS).map((dimKey) => {
            const conf = DIMENSION_CONFIGS[dimKey];
            const isActive = dimension === dimKey;
            
            return (
              <button
                key={dimKey}
                onClick={() => transitionToDimension(dimKey)}
                className={`minecraft-button w-full px-4 py-3 font-mono text-xs font-black tracking-wide rounded-lg ${isActive ? 'bg-[#333] text-yellow-300' : 'bg-[#e0e0e0]/10'}`}
              >
                {conf.name}
              </button>
            );
          })}
        </div>
      )}

      {/* ── MAIN CONTENT SCOPE ────────────────────────────── */}
      <main className="max-w-4xl mx-auto px-4 md:px-8 pt-28 pb-12 space-y-16 relative z-10">
        
        {/* Render Active Component */}
        {dimension === 'overworld' && <OverworldSection onNavigateToSection={transitionToDimension} />}
        {dimension === 'nether' && <NetherSection />}
        {dimension === 'end' && <EndSection />}

        {/* Bottom Contact Form */}
        <div className="mt-8 border-t border-white/5 pt-16">
          <CraftingContact />
        </div>

      </main>

      {/* ── FOOTER ───────────────────────────────────────── */}
      <footer className="max-w-4xl mx-auto px-4 md:px-8 mt-16 border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between text-center gap-4 relative z-10">
        
        <div className="font-mono text-[9px] text-[#A855F7]">
          <h4 className="text-white font-extrabold pb-0.5 uppercase tracking-wide">PRABAL PRATAP SINGH</h4>
          <p className="text-zinc-500 font-sans">B.Tech CSE (AI & ML) Student • Aspiring Software Engineer</p>
          <p className="text-zinc-600 font-sans mt-0.5">Building, learning, and evolving one project at a time.</p>
        </div>

        <div className="font-mono text-[8px] text-zinc-650">
          <p>© 2026 Prabal Pratap Singh. All rights reserved.</p>
          <p className="flex items-center gap-1 justify-center mt-1">
            Crafted with <Heart className="w-3.5 h-3.5 text-red-500 fill-current animate-pulse" /> and <Code2 className="w-3.5 h-3.5 text-grass-light" />
          </p>
        </div>

      </footer>

    </div>
  );
}
