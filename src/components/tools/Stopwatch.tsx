import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Timer } from 'lucide-react';

export default function Stopwatch() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState<number[]>([]);
  const timerRef = useRef<any>(null);

  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        setTime(t => t + 10);
      }, 10);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [isRunning]);

  const formatTime = (ms: number) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const centiseconds = Math.floor((ms % 1000) / 10);
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${centiseconds.toString().padStart(2, '0')}`;
  };

  const handleLap = () => {
    setLaps([time, ...laps]);
  };

  const handleReset = () => {
    setIsRunning(false);
    setTime(0);
    setLaps([]);
  };

  return (
    <div className="flex flex-col items-center space-y-8">
      <div className="text-7xl font-mono font-bold tracking-tighter tabular-nums text-amber-500">
        {formatTime(time)}
      </div>

      <div className="flex gap-4">
        <button 
          onClick={handleReset}
          className="p-4 bg-slate-100 dark:bg-neutral-800 rounded-full hover:bg-slate-200 dark:hover:bg-neutral-700 transition-colors dark:text-amber-500"
        >
          <RotateCcw size={24} />
        </button>
        <button 
          onClick={() => setIsRunning(!isRunning)}
          className={`p-6 rounded-full transition-all ${isRunning ? 'bg-amber-600 shadow-amber-600/30' : 'bg-amber-500 shadow-amber-500/30'} shadow-lg text-black scale-110`}
        >
          {isRunning ? <Pause size={32} /> : <Play size={32} />}
        </button>
        <button 
          onClick={handleLap}
          disabled={!isRunning && time === 0}
          className="p-4 bg-slate-100 dark:bg-neutral-800 rounded-full hover:bg-slate-200 dark:hover:bg-neutral-700 transition-colors dark:text-amber-500 disabled:opacity-50"
        >
          <Timer size={24} />
        </button>
      </div>

      <div className="w-full max-w-sm space-y-2 h-48 overflow-y-auto pr-2">
        {laps.map((lap, index) => (
          <div key={index} className="flex justify-between items-center py-2 border-b border-slate-100 dark:border-amber-900/10">
            <span className="text-slate-400 dark:text-amber-500/40 font-mono">Lap {laps.length - index}</span>
            <span className="font-mono font-medium dark:text-amber-100">{formatTime(lap)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
