import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import { conferenceData } from '../data/content';

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex flex-col justify-center items-center relative overflow-hidden pt-20">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-grid-pattern bg-[length:50px_50px] opacity-20 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyber-bg/80 to-cyber-bg pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="z-10 text-center px-4 max-w-4xl"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyber-primary/30 bg-cyber-primary/10 text-cyber-primary text-xs font-mono mb-6">
          <span className="w-2 h-2 rounded-full bg-cyber-primary animate-pulse" />
          SYSTEM_ONLINE // {conferenceData.meta.dates}
        </div>

        <h1 className="text-5xl md:text-8xl font-black text-white tracking-tighter mb-6 leading-tight">
          FUTURE <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-primary to-cyber-accent text-glow">
            PROTOCOLS
          </span>
        </h1>

        <p className="text-slate-400 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
          {conferenceData.meta.tagline} Join the global network in Hyderabad.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <a href="#register" className="px-8 py-4 bg-cyber-primary text-black font-bold uppercase tracking-widest hover:bg-white transition-all flex items-center gap-2">
            Register Now <ArrowRight size={18} />
          </a>
          <button className="px-8 py-4 border border-white/20 text-white font-bold uppercase tracking-widest hover:bg-white/5 transition-colors flex items-center gap-2">
            <Download size={18} /> Brochure
          </button>
        </div>
      </motion.div>
    </section>
  );
}
