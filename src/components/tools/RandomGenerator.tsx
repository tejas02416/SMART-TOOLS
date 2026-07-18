import React, { useState } from 'react';
import { Dice6, Hash, HelpCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function RandomGenerator() {
  const [min, setMin] = useState(1);
  const [max, setMax] = useState(100);
  const [result, setResult] = useState<number | null>(null);

  const generate = () => {
    const num = Math.floor(Math.random() * (max - min + 1)) + min;
    setResult(num);
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-8 py-8">
      <div className="w-48 h-48 bg-amber-500 rounded-3xl flex items-center justify-center shadow-xl shadow-amber-500/20 text-black text-6xl font-bold border-4 border-amber-400">
        {result ?? '?'}
      </div>

      <div className="grid grid-cols-2 gap-4 w-full max-w-xs">
        <div className="space-y-1">
          <label className="text-xs text-slate-500 dark:text-amber-500/40 uppercase font-bold">Min</label>
          <input 
            type="number" 
            value={min} 
            onChange={(e) => setMin(parseInt(e.target.value))}
            className="w-full bg-slate-100 dark:bg-neutral-800 border-none rounded-xl px-4 py-2 outline-none dark:text-amber-100"
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs text-slate-500 dark:text-amber-500/40 uppercase font-bold">Max</label>
          <input 
            type="number" 
            value={max} 
            onChange={(e) => setMax(parseInt(e.target.value))}
            className="w-full bg-slate-100 dark:bg-neutral-800 border-none rounded-xl px-4 py-2 outline-none dark:text-amber-100"
          />
        </div>
      </div>

      <button 
        onClick={generate}
        className="w-full max-w-xs py-4 bg-amber-500 text-black rounded-2xl font-bold text-lg flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform shadow-lg shadow-amber-500/20"
      >
        <Hash size={20} />
        Generate Random
      </button>

      <div className="flex gap-4">
        <button 
          onClick={() => { setMin(1); setMax(6); generate(); }}
          className="flex flex-col items-center gap-2 text-slate-400 hover:text-amber-500 transition-colors"
        >
          <div className="p-3 bg-slate-100 dark:bg-neutral-800 rounded-xl dark:border dark:border-amber-900/20"><Dice6 size={24} /></div>
          <span className="text-xs font-bold uppercase tracking-widest">Dice</span>
        </button>
        <button 
           onClick={() => { setMin(0); setMax(1); generate(); }}
           className="flex flex-col items-center gap-2 text-slate-400 hover:text-amber-500 transition-colors"
        >
          <div className="p-3 bg-slate-100 dark:bg-neutral-800 rounded-xl dark:border dark:border-amber-900/20"><HelpCircle size={24} /></div>
          <span className="text-xs font-bold uppercase tracking-widest">Coin</span>
        </button>
      </div>
    </div>
  );
}
