import React, { useState, useEffect } from 'react';
import { conferenceData } from '../data/content';
import { saveRegistration, getRegistrations } from '../utils/storage';

export default function Registration() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [affiliation, setAffiliation] = useState('');
  const [tier, setTier] = useState(conferenceData.pricing[0]?.type || '');
  const [processing, setProcessing] = useState(false);
  const [registrations, setRegistrations] = useState([]);
  const [receipt, setReceipt] = useState(null);

  useEffect(()=> setRegistrations(getRegistrations()), []);

  const onRegister = async (e) => {
    e.preventDefault();
    if (!name || !email) return alert('Name and email required');
    setProcessing(true);
    // Simulate payment delay
    setTimeout(()=>{
      const rec = saveRegistration({ name, email, affiliation, tier });
      setRegistrations([rec, ...registrations]);
      setReceipt(rec);
      setName(''); setEmail(''); setAffiliation(''); setTier(conferenceData.pricing[0]?.type || '');
      setProcessing(false);
    }, 900);
  };

  return (
    <div className="mt-8">
      <h3 className="text-white font-bold mb-4">Register (Mock)</h3>
      <form onSubmit={onRegister} className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <input value={name} onChange={e=>setName(e.target.value)} placeholder="Full Name" className="p-2 rounded bg-cyber-bg border border-white/10 col-span-1 md:col-span-3" />
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="p-2 rounded bg-cyber-bg border border-white/10 col-span-1 md:col-span-1" />
        <input value={affiliation} onChange={e=>setAffiliation(e.target.value)} placeholder="Affiliation" className="p-2 rounded bg-cyber-bg border border-white/10 col-span-1 md:col-span-1" />
        <select value={tier} onChange={e=>setTier(e.target.value)} className="p-2 rounded bg-cyber-bg border border-white/10 col-span-1 md:col-span-1">
          {conferenceData.pricing.map((p,i)=> <option key={i} value={p.type}>{p.type} — {p.price}</option>)}
        </select>
        <div className="col-span-1 md:col-span-3">
          <button className="px-4 py-2 bg-cyber-primary text-black rounded" disabled={processing}>{processing ? 'Processing...' : 'Pay (Mock)'}</button>
        </div>
      </form>

      {receipt && (
        <div className="mt-4 p-4 bg-black/20 rounded">
          <div className="text-slate-300">Registration successful (mock)</div>
          <div className="text-white font-bold">{receipt.name} — {receipt.tier}</div>
          <div className="text-slate-400 text-xs">Invoice: {receipt.invoice}</div>
        </div>
      )}

      <div className="mt-6">
        <h4 className="text-white font-bold mb-2">Recent Registrations</h4>
        <ul className="text-slate-300 space-y-2">
          {registrations.map(r=> (
            <li key={r.id} className="p-2 bg-black/20 rounded">{r.name} — {r.email} — {r.tier}</li>
          ))}
          {registrations.length === 0 && <li className="text-slate-500">No registrations yet.</li>}
        </ul>
      </div>
    </div>
  );
}
