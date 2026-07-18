import React, { useState, useEffect } from 'react';

export default function Ruler() {
  const [unit, setUnit] = useState<'cm' | 'inch'>('cm');
  const [ppi, setPpi] = useState(96); // Default PPI

  // Try to estimate PPI if possible, though it's hard in browser
  // A common trick is to use a div with 1in width
  useEffect(() => {
    const div = document.createElement('div');
    div.style.width = '1in';
    document.body.appendChild(div);
    const calculatedPpi = div.offsetWidth;
    document.body.removeChild(div);
    if (calculatedPpi > 0) setPpi(calculatedPpi);
  }, []);

  const pixelsPerCm = ppi / 2.54;
  const pixelsPerInch = ppi;

  const marks = [];
  const totalLength = 1000; // Large enough for scroll

  if (unit === 'cm') {
    for (let i = 0; i <= 500; i++) {
      marks.push(
        <div 
          key={i} 
          className={`absolute flex flex-col items-center border-l border-slate-400 dark:border-slate-500 transition-all ${
            i % 10 === 0 ? 'h-12 w-px' : i % 5 === 0 ? 'h-8 w-px' : 'h-4 w-px'
          }`}
          style={{ left: `${i * (pixelsPerCm / 10)}px` }}
        >
          {i % 10 === 0 && (
            <span className="mt-14 text-xs font-mono">{i / 10}</span>
          )}
        </div>
      );
    }
  } else {
    for (let i = 0; i <= 200; i++) {
      marks.push(
        <div 
          key={i} 
          className={`absolute flex flex-col items-center border-l border-slate-400 dark:border-slate-500 transition-all ${
            i % 16 === 0 ? 'h-12 w-px' : i % 8 === 0 ? 'h-8 w-px' : i % 2 === 0 ? 'h-6 w-px' : 'h-4 w-px'
          }`}
          style={{ left: `${i * (pixelsPerInch / 16)}px` }}
        >
          {i % 16 === 0 && (
            <span className="mt-14 text-xs font-mono">{i / 16}</span>
          )}
        </div>
      );
    }
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex justify-between items-center mb-8">
        <div className="flex gap-2 p-2 bg-[#101E2E] border border-[#384358]/20 rounded-2xl">
          <button 
            onClick={() => setUnit('cm')}
            className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${unit === 'cm' ? 'bg-[#FFA586] text-[#101E2E] shadow-xl' : 'text-[#FFA586]/40 hover:text-[#FFA586]'}`}
          >
            Metric (cm)
          </button>
          <button 
            onClick={() => setUnit('inch')}
            className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${unit === 'inch' ? 'bg-[#FFA586] text-[#101E2E] shadow-xl' : 'text-[#FFA586]/40 hover:text-[#FFA586]'}`}
          >
            Imperial (in)
          </button>
        </div>
        <div className="text-[10px] text-[#B51A2B] font-black uppercase tracking-[0.2em] italic">
          *Precise Calibration
        </div>
      </div>

      <div className="relative h-40 bg-[#242F49] rounded-[32px] overflow-x-auto overflow-y-hidden border border-[#384358]/40 shadow-inner cursor-ew-resize select-none scrollbar-hide">
        <div className="relative h-full" style={{ width: unit === 'cm' ? '5000px' : '3200px' }}>
          {marks}
        </div>
      </div>
      
      <div className="mt-8 p-6 bg-[#B51A2B]/10 border border-[#B51A2B]/20 rounded-[32px]">
        <p className="text-sm text-[#FFA586] font-medium leading-relaxed">
          <span className="font-black uppercase tracking-widest text-xs block mb-1">How to measure:</span>
          Lay your device flat and align the object with the screen edges. Use the horizontal scroll for extended dimensions.
        </p>
      </div>
    </div>
  );
}
