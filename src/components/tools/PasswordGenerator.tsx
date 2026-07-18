import React, { useState } from 'react';
import { Copy, RefreshCw, ShieldCheck, ShieldAlert } from 'lucide-react';

export default function PasswordGenerator() {
  const [length, setLength] = useState(16);
  const [password, setPassword] = useState('');
  const [options, setOptions] = useState({
    upper: true,
    lower: true,
    numbers: true,
    symbols: true
  });

  const generate = () => {
    const charset = {
      upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
      lower: 'abcdefghijklmnopqrstuvwxyz',
      numbers: '0123456789',
      symbols: '!@#$%^&*()_+~`|}{[]:;?><,./-='
    };
    
    let activeChars = '';
    if (options.upper) activeChars += charset.upper;
    if (options.lower) activeChars += charset.lower;
    if (options.numbers) activeChars += charset.numbers;
    if (options.symbols) activeChars += charset.symbols;
    
    if (!activeChars) return;
    
    let res = '';
    for (let i = 0; i < length; i++) {
      res += activeChars.charAt(Math.floor(Math.random() * activeChars.length));
    }
    setPassword(res);
  };

  const copy = () => {
    navigator.clipboard.writeText(password);
    alert('Password copied!');
  };

  return (
    <div className="max-w-md mx-auto space-y-8 py-4">
      <div className="relative group">
        <div className="w-full bg-neutral-900 border-2 border-amber-900/20 rounded-2xl p-6 pr-16 min-h-[80px] flex items-center break-all font-mono text-xl text-amber-100 selection:bg-amber-500 selection:text-black">
          {password || <span className="text-amber-500/20">Click generate...</span>}
        </div>
        <button 
          onClick={copy}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-amber-500 text-black rounded-xl hover:bg-amber-600 transition-all shadow-lg shadow-amber-500/20"
        >
          <Copy size={20} />
        </button>
      </div>

      <div className="space-y-6">
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-bold uppercase tracking-widest dark:text-amber-500/40">
            <span>Length</span>
            <span className="dark:text-amber-500">{length}</span>
          </div>
          <input 
            type="range" min="8" max="64" value={length} 
            onChange={(e) => setLength(parseInt(e.target.value))}
            className="w-full h-2 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          {Object.entries(options).map(([key, val]) => (
            <button
              key={key}
              onClick={() => setOptions({ ...options, [key]: !val })}
              className={`px-4 py-3 rounded-xl border font-bold uppercase tracking-widest text-xs transition-all ${
                val ? 'bg-amber-500/10 border-amber-500 text-amber-500' : 'bg-neutral-900 border-amber-900/20 text-amber-500/20'
              }`}
            >
              {key}
            </button>
          ))}
        </div>

        <button 
          onClick={generate}
          className="w-full py-4 bg-amber-500 text-black rounded-2xl font-bold text-lg flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform shadow-lg shadow-amber-500/20"
        >
          <RefreshCw size={20} />
          Generate Secure Password
        </button>
      </div>

      {password && (
        <div className={`p-4 rounded-2xl flex items-center gap-3 border ${length >= 12 ? 'bg-green-500/10 border-green-500/20 text-green-500' : 'bg-red-500/10 border-red-500/20 text-red-500'}`}>
          {length >= 12 ? <ShieldCheck size={20} /> : <ShieldAlert size={20} />}
          <span className="text-xs font-bold uppercase tracking-widest">
            {length >= 16 ? 'Extremely Strong' : length >= 12 ? 'Strong Password' : 'Weak Password'}
          </span>
        </div>
      )}
    </div>
  );
}
