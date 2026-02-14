import React from 'react';
import { Terminal, Calendar, Layers, CreditCard, Shield } from 'lucide-react';

export default function Navbar() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-4 py-4 pointer-events-none">
      <div className="pointer-events-auto glass-panel rounded-full max-w-4xl mx-auto px-6 py-3 flex justify-between items-center">
        <div className="font-mono font-bold text-cyber-primary tracking-tighter text-lg">
          ICACSET<span className="text-white">_2K26</span>
        </div>
        
        <div className="hidden md:flex gap-8">
          {[
            { id: 'home', icon: Terminal, label: 'Home' },
            { id: 'tracks', icon: Layers, label: 'Tracks' },
            { id: 'dates', icon: Calendar, label: 'Timeline' },
            { id: 'register', icon: CreditCard, label: 'Access' },
          ].map((item) => (
            <button 
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-slate-400 hover:text-cyber-primary transition-colors"
            >
              <item.icon size={12} />
              {item.label}
            </button>
          ))}
        </div>

        <button onClick={() => scrollTo('admin')} className="text-slate-500 hover:text-cyber-accent transition-colors">
          <Shield size={16} />
        </button>
      </div>
    </nav>
  );
}
