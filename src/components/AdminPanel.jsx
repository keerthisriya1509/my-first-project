import React, { useState } from 'react';
import { Lock, CheckCircle, Database } from 'lucide-react';

export default function AdminPanel() {
  const [auth, setAuth] = useState(false);
  const [pass, setPass] = useState('');

  if (!auth) {
    return (
      <div className="p-8 border border-white/10 rounded-xl bg-black/40 max-w-sm mx-auto text-center backdrop-blur-md">
        <Lock className="mx-auto text-cyber-accent mb-4" size={24} />
        <h3 className="text-sm font-mono text-white mb-4 tracking-widest">RESTRICTED AREA</h3>
        <input 
          type="password" 
          placeholder="Access Key (admin123)" 
          className="w-full bg-cyber-bg border border-white/20 p-2 rounded text-white mb-4 text-center focus:border-cyber-primary outline-none"
          value={pass}
          onChange={(e) => setPass(e.target.value)}
        />
        <button 
          onClick={() => pass === 'admin123' ? setAuth(true) : alert('INVALID KEY')}
          className="w-full bg-cyber-primary/20 text-cyber-primary border border-cyber-primary/50 py-2 rounded hover:bg-cyber-primary hover:text-black transition-all font-mono text-xs"
        >
          AUTHORIZE
        </button>
      </div>
    );
  }

  return (
    <div className="p-6 border border-cyber-primary/30 rounded-xl bg-cyber-primary/5 backdrop-blur-md">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-cyber-primary font-mono text-lg">ADMIN_CONSOLE</h3>
        <button onClick={() => setAuth(false)} className="text-[10px] text-red-400 hover:text-red-300">DISCONNECT</button>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="p-4 bg-black/40 rounded border border-white/5">
          <p className="text-slate-500 text-[10px] uppercase mb-1">Registrations</p>
          <p className="text-xl font-bold text-white">1,248</p>
        </div>
        <div className="p-4 bg-black/40 rounded border border-white/5">
          <p className="text-slate-500 text-[10px] uppercase mb-1">Revenue</p>
          <p className="text-xl font-bold text-cyber-success">$84k</p>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between p-2 bg-black/20 rounded">
          <span className="text-xs text-slate-300 flex items-center gap-2"><Database size={10}/> Database</span>
          <span className="text-cyber-success text-[10px] font-mono">CONNECTED</span>
        </div>
        <div className="flex items-center justify-between p-2 bg-black/20 rounded">
          <span className="text-xs text-slate-300 flex items-center gap-2"><CheckCircle size={10}/> Payments</span>
          <span className="text-cyber-success text-[10px] font-mono">ACTIVE</span>
        </div>
      </div>
    </div>
  );
}
