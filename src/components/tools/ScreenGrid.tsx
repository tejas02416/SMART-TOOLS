import React, { useState } from 'react';
import { Grid, Eye, EyeOff } from 'lucide-react';

export default function ScreenGrid() {
  const [gridSize, setGridSize] = useState(40);
  const [showGrid, setShowGrid] = useState(true);
  const [opacity, setOpacity] = useState(0.2);

  return (
    <div className="flex flex-col items-center space-y-8 py-8">
      <div className="flex gap-4 p-2 bg-neutral-900 border border-amber-900/20 rounded-2xl shadow-xl">
        <button 
          onClick={() => setShowGrid(!showGrid)}
          className={`px-8 py-3 rounded-xl flex items-center gap-2 transition-all transform active:scale-95 ${showGrid ? 'bg-amber-500 text-black font-black shadow-lg shadow-amber-500/20' : 'text-amber-500/40 hover:text-amber-500'}`}
        >
          {showGrid ? <Eye size={20} /> : <EyeOff size={20} />}
          <span className="uppercase tracking-widest text-xs">{showGrid ? 'Disable Grid' : 'Enable Grid'}</span>
        </button>
      </div>

      <div className="w-full max-w-xs space-y-6">
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-bold uppercase tracking-widest dark:text-amber-500/40">
            <span>Grid Size</span>
            <span className="dark:text-amber-500">{gridSize}px</span>
          </div>
          <input 
            type="range" min="10" max="100" value={gridSize} 
            onChange={(e) => setGridSize(parseInt(e.target.value))}
            className="w-full h-2 bg-slate-200 dark:bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
          />
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-xs font-bold uppercase tracking-widest dark:text-amber-500/40">
            <span>Opacity</span>
            <span className="dark:text-amber-500">{Math.round(opacity * 100)}%</span>
          </div>
          <input 
            type="range" min="0.05" max="0.5" step="0.01" value={opacity} 
            onChange={(e) => setOpacity(parseFloat(e.target.value))}
            className="w-full h-2 bg-slate-200 dark:bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
          />
        </div>
      </div>

      {showGrid && (
        <div 
          className="fixed inset-0 pointer-events-none z-50 overflow-hidden"
          style={{
            backgroundImage: `linear-gradient(to right, rgba(245, 158, 11, ${opacity}) 1px, transparent 1px), linear-gradient(to bottom, rgba(245, 158, 11, ${opacity}) 1px, transparent 1px)`,
            backgroundSize: `${gridSize}px ${gridSize}px`
          }}
        />
      )}

      <div className="text-center p-6 bg-amber-50 dark:bg-amber-500/5 rounded-2xl border border-amber-100 dark:border-amber-900/20 max-w-sm">
        <Grid className="mx-auto mb-2 text-amber-500" size={32} />
        <p className="text-sm text-amber-800 dark:text-amber-500/60">
          This overlay grid helps with alignment and visual measurements. It stays visible even when you navigate the app!
        </p>
      </div>
    </div>
  );
}
