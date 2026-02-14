import React from 'react';
import { motion } from 'framer-motion';
import { conferenceData } from '../data/content';

export default function Sponsors() {
  return (
    <div className="w-full bg-cyber-glass border-y border-white/5 py-8 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 mb-4">
        <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">/ Strategic Partners</p>
      </div>
      
      <div className="flex">
        <motion.div 
          className="flex gap-16 items-center min-w-full px-8"
          animate={{ x: ["0%", "-100%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 20 }}
        >
          {[...conferenceData.sponsors, ...conferenceData.sponsors, ...conferenceData.sponsors].map((s, i) => (
            <div key={i} className="flex items-center gap-3 opacity-50 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 cursor-pointer">
              <div className="w-6 h-6 rounded-full" style={{ backgroundColor: s.color }} />
              <span className="text-xl font-bold font-mono text-white tracking-tighter">{s.name}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
