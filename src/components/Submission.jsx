import React, { useState, useEffect } from 'react';
import { conferenceData } from '../data/content';
import { saveSubmission, getSubmissions } from '../utils/storage';

export default function Submission() {
  const [title, setTitle] = useState('');
  const [authors, setAuthors] = useState('');
  const [track, setTrack] = useState(conferenceData.tracks[0]?.code || '');
  const [abstract, setAbstract] = useState('');
  const [fileName, setFileName] = useState('');
  const [submissions, setSubmissions] = useState([]);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    setSubmissions(getSubmissions());
  }, []);

  const onSubmit = (e) => {
    e.preventDefault();
    if (!title || !authors) return setStatus('Please provide title and authors');
    const rec = saveSubmission({ title, authors, track, abstract, fileName });
    setSubmissions([rec, ...submissions]);
    setStatus('Submission received (mock).');
    setTitle(''); setAuthors(''); setAbstract(''); setFileName('');
  };

  return (
    <section id="submission" className="max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold text-white mb-4">Paper Submission (Mock)</h2>
      <form onSubmit={onSubmit} className="space-y-4">
        <input value={title} onChange={(e)=>setTitle(e.target.value)} placeholder="Paper Title" className="w-full p-2 rounded bg-cyber-bg border border-white/10" />
        <input value={authors} onChange={(e)=>setAuthors(e.target.value)} placeholder="Authors (comma-separated)" className="w-full p-2 rounded bg-cyber-bg border border-white/10" />
        <select value={track} onChange={(e)=>setTrack(e.target.value)} className="w-full p-2 rounded bg-cyber-bg border border-white/10">
          {conferenceData.tracks.map((t,i)=> <option key={i} value={t.code}>{t.code} — {t.title}</option>)}
        </select>
        <textarea value={abstract} onChange={(e)=>setAbstract(e.target.value)} placeholder="Short abstract" className="w-full p-2 rounded bg-cyber-bg border border-white/10" rows={4} />
        <input value={fileName} onChange={(e)=>setFileName(e.target.value)} placeholder="Upload filename (simulation)" className="w-full p-2 rounded bg-cyber-bg border border-white/10" />
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-cyber-primary text-black rounded">Submit (Mock)</button>
          <button type="button" onClick={()=>{ setTitle(''); setAuthors(''); setAbstract(''); setFileName(''); setStatus(null); }} className="px-4 py-2 border rounded">Reset</button>
        </div>
        {status && <div className="text-sm text-cyber-primary">{status}</div>}
      </form>

      <div className="mt-8">
        <h3 className="text-white font-bold mb-2">Recent Submissions (local)</h3>
        <ul className="space-y-2 text-slate-300">
          {submissions.map(s=> (
            <li key={s.id} className="p-2 bg-black/20 rounded">
              <div className="text-sm font-bold">{s.title}</div>
              <div className="text-xs text-slate-400">{s.authors} — {s.track}</div>
            </li>
          ))}
          {submissions.length === 0 && <li className="text-slate-500">No submissions yet.</li>}
        </ul>
      </div>
    </section>
  );
}
