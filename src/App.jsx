import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Sponsors from './components/Sponsors';
import AdminPanel from './components/AdminPanel';
import Submission from './components/Submission';
import Registration from './components/Registration';
import { conferenceData } from './data/content';
import { Check, Mail, MapPin, Download, FileText } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-cyber-bg text-slate-300 font-sans selection:bg-cyber-primary/30">
      <Navbar />
      <Hero />
      <Sponsors />

      <main className="max-w-7xl mx-auto px-6 py-24 space-y-32">
        {/* ABOUT */}
        <section id="about" className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">ABOUT</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">{conferenceData.about.excerpt}</p>
        </section>

        <Submission />

        {/* COMMITTEES */}
        <section id="committees" className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-6">COMMITTEES</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h3 className="text-sm font-mono text-slate-400 mb-2">Conference Chairs</h3>
              <ul className="text-slate-300 text-sm">
                {conferenceData.committees.conference_chairs.map((c,i)=> <li key={i}>{c}</li>)}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-mono text-slate-400 mb-2">Organizing Committee</h3>
              <ul className="text-slate-300 text-sm">
                {conferenceData.committees.organizing_committee.map((c,i)=> <li key={i}>{c}</li>)}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-mono text-slate-400 mb-2">Technical Program Committee</h3>
              <ul className="text-slate-300 text-sm">
                {conferenceData.committees.tpc.map((c,i)=> <li key={i}>{c}</li>)}
              </ul>
            </div>
          </div>
          <div className="mt-8">
            <Registration />
          </div>
        </section>

        {/* CALL FOR PAPERS */}
        <section id="cfp" className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-4">CALL FOR PAPERS</h2>
          <p className="text-slate-400 mb-4">{conferenceData.cfp.authors_guidelines}</p>
          <div className="flex gap-4">
            {conferenceData.cfp.templates.map((t,i)=> (
              <a key={i} href={t.href} className="px-4 py-2 border border-white/10 text-xs rounded">{t.type} Template</a>
            ))}
            <a href={conferenceData.submission.portal} className="px-4 py-2 bg-cyber-primary text-black rounded">Submit Paper</a>
          </div>
        </section>

        {/* existing TRACKS SECTION [cite: 33-34] */}

      
        {/* TRACKS SECTION [cite: 33-34] */}
        <section id="tracks">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">RESEARCH DOMAINS</h2>
              <p className="text-cyber-primary font-mono text-xs">/ SELECT_TRACK_FOR_SUBMISSION</p>
            </div>
            <div className="flex gap-2">
               <button className="flex items-center gap-2 px-4 py-2 border border-white/10 text-xs hover:border-cyber-primary hover:text-cyber-primary transition-all">
                 <FileText size={12}/> Word Template
               </button>
               <button className="flex items-center gap-2 px-4 py-2 border border-white/10 text-xs hover:border-cyber-primary hover:text-cyber-primary transition-all">
                 <FileText size={12}/> LaTeX Template
               </button>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {conferenceData.tracks.map((track, i) => (
              <div key={i} className="group p-6 glass-panel rounded-xl border-glow transition-all cursor-pointer">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-[10px] font-mono text-slate-500">{track.code}</span>
                  <div className="w-1 h-1 bg-cyber-primary rounded-full group-hover:animate-ping" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{track.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{track.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* TIMELINE SECTION [cite: 25-32] */}
        <section id="dates" className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold text-white mb-6">CRITICAL TIMELINE</h2>
            <div className="space-y-8 border-l border-white/10 pl-8 ml-4">
              {conferenceData.timeline.map((item) => (
                <div key={item.id} className="relative group">
                  <div className={`absolute -left-[37px] top-1 w-3 h-3 rounded-full border-2 border-cyber-bg ${item.status === 'passed' ? 'bg-slate-700' : 'bg-cyber-primary shadow-[0_0_10px_#06b6d4]'}`} />
                  <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-1">{item.date}</p>
                  <p className={`text-lg font-bold ${item.status === 'active' ? 'text-cyber-primary' : 'text-white'}`}>
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="p-8 glass-panel rounded-2xl border border-dashed border-white/10">
            <h3 className="text-white font-bold mb-4">LATEST UPDATES</h3>
            <ul className="space-y-4 text-xs text-slate-400">
              <li className="flex gap-3"><span className="text-cyber-primary">›</span> Submission portal is now OPEN.</li>
              <li className="flex gap-3"><span className="text-cyber-primary">›</span> Keynote speaker Dr. Aris confirmed.</li>
              <li className="flex gap-3"><span className="text-cyber-primary">›</span> Student grants available.</li>
            </ul>
          </div>
        </section>

        {/* REGISTRATION SECTION [cite: 45-50] */}
        <section id="register">
          <h2 className="text-3xl font-bold text-center text-white mb-16">ACCESS TIERS</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {conferenceData.pricing.map((tier, i) => (
              <div key={i} className={`relative p-8 rounded-2xl border ${i === 1 ? 'border-cyber-primary bg-cyber-primary/5' : 'border-white/10 bg-cyber-glass'} transition-transform hover:-translate-y-1`}>
                {i === 1 && <div className="absolute top-0 right-0 bg-cyber-primary text-black text-[10px] font-bold px-2 py-1">RECOMMENDED</div>}
                <h3 className="text-slate-400 font-mono text-xs uppercase tracking-widest mb-4">{tier.type}</h3>
                <p className="text-4xl font-bold text-white mb-6">{tier.price}</p>
                <ul className="space-y-3 mb-8">
                  {tier.perks.map((p, j) => (
                    <li key={j} className="flex items-center gap-3 text-xs text-slate-300">
                      <Check size={12} className="text-cyber-primary" /> {p}
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-3 text-xs font-bold uppercase tracking-widest border rounded transition-all ${i === 1 ? 'bg-cyber-primary text-black border-cyber-primary hover:bg-white' : 'border-white/20 text-white hover:bg-white hover:text-black'}`}>
                  Initialize
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* ADMIN SECTION [cite: 91-96] */}
        <section id="admin" className="max-w-xl mx-auto pt-10 border-t border-white/5">
          <p className="text-center text-[10px] text-slate-600 font-mono mb-8 uppercase tracking-widest">Authorized Personnel Only</p>
          <AdminPanel />
        </section>

        {/* SPEAKERS */}
        <section id="speakers" className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-6">SPEAKERS</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {conferenceData.speakers.map((s,i)=> (
              <div key={i} className="p-4 bg-black/40 rounded border border-white/5">
                <h3 className="text-white font-bold">{s.name}</h3>
                <p className="text-slate-400 text-sm">{s.title} — {s.affiliation}</p>
                <p className="text-slate-300 text-xs mt-2">{s.bio}</p>
              </div>
            ))}
          </div>
        </section>

        {/* PROGRAM / SCHEDULE */}
        <section id="program" className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-6">PROGRAM</h2>
          <div className="space-y-6">
            {conferenceData.schedule.map((d,i)=> (
              <div key={i} className="p-4 bg-black/20 rounded">
                <h4 className="text-white font-bold">{d.day} — {d.date}</h4>
                <ul className="text-slate-300 text-sm mt-2">
                  {d.sessions.map((s,j)=> <li key={j}>{s.time} — {s.title}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* VENUE */}
        <section id="venue" className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-white mb-4">VENUE & TRAVEL</h2>
          <p className="text-slate-400">{conferenceData.venue.name} — {conferenceData.venue.address}</p>
        </section>

        {/* FAQ */}
        <section id="faq" className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-4">FAQ</h2>
          <div className="space-y-4 text-slate-300">
            {conferenceData.faq.map((f,i)=> (
              <details key={i} className="bg-black/20 p-4 rounded">
                <summary className="font-mono text-white">{f.q}</summary>
                <p className="mt-2 text-slate-300 text-sm">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      {/* FOOTER [cite: 97-105] */}
      <footer className="border-t border-white/10 bg-black/20 py-12 text-xs">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8">
          <div>
            <h4 className="text-white font-bold mb-4">ICACSET_2K26</h4>
            <p className="text-slate-500 leading-relaxed">
              Advancing the boundaries of technology through global collaboration.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">CONTACT</h4>
            <p className="flex items-center gap-2 text-slate-500 mb-2"><Mail size={12}/> {conferenceData.contact.email}</p>
            <p className="flex items-center gap-2 text-slate-500"><MapPin size={12}/> {conferenceData.contact.address}</p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">LEGAL</h4>
            <ul className="space-y-2 text-slate-500">
              <li><a href="#" className="hover:text-cyber-primary">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-cyber-primary">Terms of Use</a></li>
              <li><a href="#" className="hover:text-cyber-primary">Anti-Plagiarism</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">DOWNLOADS</h4>
            <a href="#" className="flex items-center gap-2 text-slate-500 hover:text-white mb-2"><Download size={12}/> Brochure (.pdf)</a>
            <a href="#" className="flex items-center gap-2 text-slate-500 hover:text-white"><Download size={12}/> Certificate</a>
          </div>
        </div>
        <div className="text-center text-[10px] text-slate-700 mt-12 font-mono uppercase">
          System Status: Operational // © 2026 International Conference
        </div>
      </footer>
    </div>
  );
}

export default App;
