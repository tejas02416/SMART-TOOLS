import React, { useState } from 'react';
import QRCode from 'react-qr-code';
import { QrCode as QrIcon, Camera, Download, Copy, Trash2 } from 'lucide-react';

export default function QRCodeTool() {
  const [mode, setMode] = useState<'generate' | 'scan'>('generate');
  const [input, setInput] = useState('https://smarttools.app');
  
  return (
    <div className="space-y-8">
      <div className="flex gap-2 p-1 bg-slate-100 dark:bg-neutral-800 rounded-xl w-fit mx-auto">
        <button 
          onClick={() => setMode('generate')}
          className={`px-6 py-2 rounded-lg flex items-center gap-2 transition-all ${mode === 'generate' ? 'bg-white dark:bg-neutral-700 shadow-sm text-amber-500 font-bold' : 'text-slate-500 dark:text-amber-500/40'}`}
        >
          <QrIcon size={18} />
          <span>Generate</span>
        </button>
        <button 
          onClick={() => setMode('scan')}
          className={`px-6 py-2 rounded-lg flex items-center gap-2 transition-all ${mode === 'scan' ? 'bg-white dark:bg-neutral-700 shadow-sm text-amber-500 font-bold' : 'text-slate-500 dark:text-amber-500/40'}`}
        >
          <Camera size={18} />
          <span>Scan</span>
        </button>
      </div>

      {mode === 'generate' ? (
        <div className="flex flex-col items-center space-y-6">
          <div className="p-6 bg-white rounded-3xl shadow-xl border-8 border-slate-50">
            <QRCode value={input || ' '} size={200} />
          </div>
          
          <div className="w-full max-w-md space-y-4">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Enter text or URL..."
              className="w-full h-24 bg-slate-50 dark:bg-neutral-900 border border-slate-200 dark:border-amber-900/20 rounded-2xl px-4 py-3 focus:ring-2 focus:ring-amber-500 outline-none resize-none dark:text-amber-100"
            />
            
            <div className="flex gap-2">
              <button 
                onClick={() => {
                  navigator.clipboard.writeText(input);
                  alert('Copied to clipboard');
                }}
                className="flex-1 py-3 bg-slate-100 dark:bg-neutral-800 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-200 dark:text-amber-500"
              >
                <Copy size={18} />
                Copy Text
              </button>
              <button 
                onClick={() => setInput('')}
                className="p-3 bg-red-50 dark:bg-red-900/10 text-red-500 rounded-xl hover:bg-red-100"
              >
                <Trash2 size={20} />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center space-y-6">
          <div className="w-full max-w-sm aspect-square bg-slate-100 dark:bg-neutral-900 rounded-3xl overflow-hidden relative flex items-center justify-center border-2 border-dashed border-slate-300 dark:border-amber-900/20">
             <div className="text-center p-8">
               <Camera size={48} className="mx-auto mb-4 text-slate-300 dark:text-amber-500/20" />
               <p className="text-slate-500 dark:text-amber-500/40 font-bold">Scanner initialized</p>
               <p className="text-xs text-slate-400 mt-2">Requires camera permission</p>
             </div>
          </div>
          
          <button className="px-8 py-3 bg-amber-500 text-black rounded-xl font-bold shadow-lg shadow-amber-500/20">
            Open Camera
          </button>
        </div>
      )}
    </div>
  );
}
