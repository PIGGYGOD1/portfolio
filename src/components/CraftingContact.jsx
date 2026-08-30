import React, { useState } from 'react';
import { Send, CheckCircle, Mail, FileText, BookOpen, ArrowRight } from 'lucide-react';

export default function CraftingContact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const isFormValid =
    formData.name.trim() !== '' &&
    formData.email.trim() !== '' &&
    formData.message.trim() !== '';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isFormValid) return;

    setLoading(true);
    // Simulate sending via hopper/redstone
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
    }, 1505);
  };

  return (
    <section id="contact" className="glass-card hover:translate-y-0 p-6 md:p-10 rounded-2xl border border-white/10 relative shadow-2xl">
      <span className="font-mono text-[9px] text-[#7CB95A] uppercase tracking-wider mb-2 block animate-pulse">
        ✦ Interactive Station: Crafting Table
      </span>
      <h2 className="font-sans text-xl md:text-2xl font-black uppercase text-white mb-8 bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
        Craft A Message
      </h2>

      {submitted ? (
        <div className="bg-emerald-500/10 border border-emerald-500/30 p-8 rounded-xl flex flex-col items-center justify-center text-center py-12 max-w-xl mx-auto shadow-inner">
          <CheckCircle className="w-12 h-12 text-emerald-400 mb-4 animate-bounce" />
          <h3 className="font-mono text-xs font-black text-emerald-400 uppercase">Message Coupled &amp; Sent!</h3>
          <p className="font-sans text-xs text-slate-300 max-w-[320px] mt-2 leading-relaxed">
            Your message has been dropped into Prabal's hopper chest. You will receive a raven reply shortly!
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="minecraft-button px-4 py-2 font-mono text-[9px] font-black mt-6 rounded-lg"
          >
            Craft Another
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          
          {/* Crafting Grid Diagram */}
          <div className="flex flex-col items-center justify-center bg-black/40 border border-white/10 p-6 rounded-xl shadow-inner select-none relative">
            <p className="font-mono text-[8px] text-zinc-500 font-bold uppercase tracking-wider mb-6">Active Recipe Grid</p>
            
            <div className="flex items-center gap-4 md:gap-6">
              
              {/* 3x3 Grid */}
              <div className="grid grid-cols-3 gap-2">
                {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((slotIndex) => {
                  let isSlotActive = false;
                  let slotIcon = null;
                  let slotLabel = '';
                  
                  if (slotIndex === 1 && formData.name.trim() !== '') {
                    isSlotActive = true;
                    slotIcon = <BookOpen className="w-5 h-5 text-yellow-305" />;
                    slotLabel = 'Name Tag';
                  } else if (slotIndex === 3 && formData.email.trim() !== '') {
                    isSlotActive = true;
                    slotIcon = <Mail className="w-5 h-5 text-sky-400" />;
                    slotLabel = 'Sender Reddust';
                  } else if (slotIndex === 5 && formData.message.trim() !== '') {
                    isSlotActive = true;
                    slotIcon = <FileText className="w-5 h-5 text-emerald-450" />;
                    slotLabel = 'Message Scroll';
                  }

                  return (
                    <div 
                      key={slotIndex} 
                      className={`minecraft-slot w-12 h-12 md:w-13 md:h-13 flex items-center justify-center relative group rounded-md ${isSlotActive ? 'active' : ''}`}
                    >
                      {slotIcon}
                      {/* Tooltip on active grid items */}
                      {isSlotActive && (
                        <span className="absolute z-30 bottom-[105%] left-1/2 -translate-x-1/2 bg-zinc-950 border border-white/10 text-white font-mono text-[8px] px-2 py-1 rounded-[2px] whitespace-nowrap pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
                          {slotLabel}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Arrow */}
              <div className="text-zinc-600 flex flex-col items-center">
                <ArrowRight className={`w-6 h-6 ${isFormValid ? 'text-yellow-450 animate-pulse scale-110' : 'text-zinc-700'} transition-all duration-300`} />
                <span className="font-mono text-[6px] text-zinc-500 font-extrabold uppercase mt-1">CRAFT</span>
              </div>

              {/* Output Slot */}
              <button 
                type="submit"
                disabled={!isFormValid || loading}
                className={`minecraft-slot w-14 h-14 flex items-center justify-center relative outline-none focus:ring-0 rounded-md ${isFormValid ? 'active bg-[#333] border-yellow-450 cursor-pointer hover:scale-105' : 'cursor-not-allowed opacity-50'}`}
              >
                {isFormValid ? (
                  <div className="relative group/out flex flex-col items-center justify-center">
                    <Send className="w-6 h-6 text-yellow-350 animate-bounce" />
                    <div className="hidden group-hover/out:block absolute z-30 bottom-[105%] left-1/2 -translate-x-1/2 bg-zinc-950 border border-white/10 text-white font-mono text-[8.5px] p-2 rounded-[2px] whitespace-nowrap pointer-events-none line-normal">
                      <p className="text-yellow-300 font-extrabold">Sealed Letter (Quest)</p>
                      <p className="text-zinc-400">Click to craft message &amp; send!</p>
                    </div>
                  </div>
                ) : (
                  <span className="font-mono text-zinc-600 font-black text-sm">?</span>
                )}
              </button>

            </div>

            <div className="mt-8 text-center text-zinc-500 text-[10px] space-y-1 font-mono">
              <p>Recipe recipe: Name Tag (Top) + Sender Reddust (Left) + Scroll (Right)</p>
            </div>
          </div>

          {/* Form Inputs */}
          <div className="space-y-4 font-sans">
            <div>
              <label className="font-mono text-[9px] text-zinc-500 font-black uppercase mb-1 block">Ingredient 1: Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                placeholder="Write your name..."
                className="w-full bg-black/30 border border-white/10 p-3 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-grass-light rounded-lg transition-colors"
              />
            </div>

            <div>
              <label className="font-mono text-[9px] text-zinc-500 font-black uppercase mb-1 block">Ingredient 2: Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                placeholder="Write your email..."
                className="w-full bg-black/30 border border-white/10 p-3 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-grass-light rounded-lg transition-colors"
              />
            </div>

            <div>
              <label className="font-mono text-[9px] text-zinc-500 font-black uppercase mb-1 block">Ingredient 3: Message Scroll</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                required
                rows="4"
                placeholder="Write message details..."
                className="w-full bg-black/30 border border-white/10 p-3 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-grass-light rounded-lg transition-colors"
              />
            </div>

            <div className="pt-2 text-zinc-400 font-mono text-[10px] space-y-1">
              <div className="flex gap-2">
                <span className="text-zinc-500">✉ Email:</span>
                <a href="mailto:prabalpratapsingh41476@gmail.com" className="text-white hover:text-grass-light transition-colors">
                  prabalpratapsingh41476@gmail.com
                </a>
              </div>
              <div className="flex gap-2">
                <span className="text-zinc-500">📞 Phone:</span>
                <span className="text-white">+91 76520 22944</span>
              </div>
            </div>
          </div>

        </form>
      )}
    </section>
  );
}
