import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, Plus, Minus } from 'lucide-react';

export default function Metronome() {
  const [bpm, setBpm] = useState(120);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioContext = useRef<AudioContext | null>(null);
  const timer = useRef<any>(null);

  const playClick = () => {
    if (!audioContext.current) audioContext.current = new AudioContext();
    const osc = audioContext.current.createOscillator();
    const envelope = audioContext.current.createGain();

    osc.frequency.value = 880;
    envelope.gain.value = 1;
    envelope.gain.exponentialRampToValueAtTime(1, audioContext.current.currentTime + 0.001);
    envelope.gain.exponentialRampToValueAtTime(0.001, audioContext.current.currentTime + 0.05);

    osc.connect(envelope);
    envelope.connect(audioContext.current.destination);

    osc.start(audioContext.current.currentTime);
    osc.stop(audioContext.current.currentTime + 0.05);
  };

  useEffect(() => {
    if (isPlaying) {
      timer.current = setInterval(playClick, (60 / bpm) * 1000);
    } else {
      clearInterval(timer.current);
    }
    return () => clearInterval(timer.current);
  }, [isPlaying, bpm]);

  return (
    <div className="flex flex-col items-center justify-center space-y-12 py-8">
      <div className="relative w-48 h-48 flex items-center justify-center">
        <div className={`absolute inset-0 border-8 border-slate-100 dark:border-amber-900/10 rounded-full ${isPlaying ? 'animate-pulse' : ''}`} />
        <div className="text-center">
          <p className="text-6xl font-bold font-mono dark:text-amber-500">{bpm}</p>
          <p className="text-slate-500 dark:text-amber-500/40 font-bold uppercase tracking-widest text-sm">BPM</p>
        </div>
      </div>

      <div className="flex items-center gap-8">
        <button 
          onClick={() => setBpm(Math.max(40, bpm - 1))}
          className="p-4 bg-slate-100 dark:bg-neutral-800 rounded-full hover:bg-slate-200 dark:text-amber-500"
        >
          <Minus size={24} />
        </button>
        <button 
          onClick={() => setIsPlaying(!isPlaying)}
          className={`p-8 rounded-full shadow-xl transition-all ${isPlaying ? 'bg-amber-600 scale-110 shadow-amber-600/30' : 'bg-amber-500 shadow-amber-500/30'}`}
        >
          {isPlaying ? <Pause size={48} className="text-black" /> : <Play size={48} className="text-black" />}
        </button>
        <button 
          onClick={() => setBpm(Math.min(240, bpm + 1))}
          className="p-4 bg-slate-100 dark:bg-neutral-800 rounded-full hover:bg-slate-200 dark:text-amber-500"
        >
          <Plus size={24} />
        </button>
      </div>

      <input 
        type="range" 
        min="40" 
        max="240" 
        value={bpm} 
        onChange={(e) => setBpm(parseInt(e.target.value))}
        className="w-full max-w-xs h-2 bg-slate-200 dark:bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
      />
    </div>
  );
}
