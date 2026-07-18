import React, { useState } from 'react';
import { RotateCcw, ChevronLeft, Award } from 'lucide-react';

interface BallRecord {
  runs: number;
  isWicket: boolean;
  isExtra: boolean;
  extraType?: 'W' | 'NB';
}

export default function CricketScorer() {
  const [runs, setRuns] = useState(0);
  const [wickets, setWickets] = useState(0);
  const [balls, setBalls] = useState(0);
  const [history, setHistory] = useState<BallRecord[]>([]);

  const addBall = (r: number, isWicket = false, isExtra = false, extraType?: 'W' | 'NB') => {
    if (wickets >= 10 && !isExtra) return;

    const newBall: BallRecord = { runs: r, isWicket, isExtra, extraType };
    setHistory([newBall, ...history]);
    
    setRuns(prev => prev + r + (isExtra ? 1 : 0));
    if (isWicket) setWickets(prev => prev + 1);
    if (!isExtra) setBalls(prev => prev + 1);
  };

  const undo = () => {
    if (history.length === 0) return;
    const last = history[0];
    const newHistory = history.slice(1);
    setHistory(newHistory);

    setRuns(prev => prev - last.runs - (last.isExtra ? 1 : 0));
    if (last.isWicket) setWickets(prev => prev - 1);
    if (!last.isExtra) setBalls(prev => prev - 1);
  };

  const reset = () => {
    if (confirm('Reset match score?')) {
      setRuns(0);
      setWickets(0);
      setBalls(0);
      setHistory([]);
    }
  };

  const getOvers = (b: number) => {
    const ov = Math.floor(b / 6);
    const bl = b % 6;
    return `${ov}.${bl}`;
  };

  const runButtons = [0, 1, 2, 3, 4, 6];

  return (
    <div className="flex flex-col items-center space-y-10 py-6">
      {/* Scoreboard */}
      <div className="w-full max-w-md bg-[#242F49] rounded-[50px] p-10 shadow-[0_30px_60px_rgba(0,0,0,0.6)] border border-[#384358]/30 relative overflow-hidden group">
        <div className="flex justify-between items-center mb-8 relative z-10">
          <span className="text-[#FFA586]/40 font-black uppercase tracking-[0.3em] text-[10px]">Match Performance</span>
          <Award className="text-[#B51A2B] animate-bounce" size={24} />
        </div>
        <div className="text-center relative z-10">
          <div className="text-9xl font-black text-[#FFA586] mb-4 tabular-nums tracking-tighter drop-shadow-2xl">
            {runs}<span className="text-4xl text-[#B51A2B] mx-2 opacity-50">/</span><span className="text-6xl text-[#FFA586]/40">{wickets}</span>
          </div>
          <div className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#541A2E]/40 rounded-[20px] border border-[#B51A2B]/20 text-xs font-black tracking-[0.2em] text-[#FFA586] uppercase">
            <span className="w-2 h-2 rounded-full bg-[#B51A2B] animate-pulse shadow-[0_0_10px_#B51A2B]" />
            Overs {getOvers(balls)}
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="w-full max-w-md space-y-6">
        <div className="grid grid-cols-3 gap-4">
          {runButtons.map(r => (
            <button
              key={r}
              onClick={() => addBall(r)}
              className="h-20 bg-[#e0e5ec] dark:bg-[#1a1c20] shadow-[8px_8px_16px_#b8b9be,-8px_-8px_16px_#ffffff] dark:shadow-[8px_8px_16px_rgba(0,0,0,0.3)] rounded-[28px] text-3xl font-black text-slate-700 dark:text-blue-400 hover:scale-105 active:shadow-inner transition-all border border-white/40 dark:border-white/5"
            >
              {r}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-4">
          <button
            onClick={() => addBall(0, true)}
            className="h-16 bg-red-500 text-white rounded-[24px] text-sm font-black tracking-widest shadow-[0_10px_20px_rgba(239,68,68,0.3)] hover:scale-105 active:scale-95 transition-all"
          >
            WICKET
          </button>
          <button
            onClick={() => addBall(0, false, true, 'W')}
            className="h-16 bg-white dark:bg-white/5 rounded-[24px] text-sm font-black tracking-widest text-slate-600 dark:text-slate-300 shadow-[6px_6px_12px_#b8b9be,-6px_-6px_12px_#ffffff] dark:shadow-none hover:scale-105 transition-all border border-white dark:border-white/10"
          >
            WIDE
          </button>
          <button
            onClick={() => addBall(0, false, true, 'NB')}
            className="h-16 bg-white dark:bg-white/5 rounded-[24px] text-sm font-black tracking-widest text-slate-600 dark:text-slate-300 shadow-[6px_6px_12px_#b8b9be,-6px_-6px_12px_#ffffff] dark:shadow-none hover:scale-105 transition-all border border-white dark:border-white/10"
          >
            NB
          </button>
        </div>

        <div className="flex gap-4">
          <button
            onClick={undo}
            disabled={history.length === 0}
            className="flex-1 h-14 bg-white/60 dark:bg-white/5 rounded-[22px] flex items-center justify-center gap-2 text-slate-400 font-black uppercase tracking-widest text-[10px] disabled:opacity-20 shadow-inner"
          >
            <ChevronLeft size={16} />
            Undo Delivery
          </button>
          <button
            onClick={reset}
            className="w-14 h-14 bg-white dark:bg-white/5 rounded-[22px] flex items-center justify-center text-red-500/40 hover:text-red-500 transition-colors shadow-[4px_4px_10px_#b8b9be,-4px_-4px_10px_#ffffff] dark:shadow-none"
          >
            <RotateCcw size={20} />
          </button>
        </div>
      </div>

      {/* Recent Balls */}
      <div className="w-full max-w-md">
        <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.3em] mb-4 px-4">Timeline</p>
        <div className="flex gap-3 overflow-x-auto pb-4 px-4 scrollbar-hide">
          {history.length > 0 ? history.map((b, i) => (
            <div 
              key={i} 
              className={`flex-shrink-0 w-12 h-12 rounded-[18px] flex items-center justify-center font-black text-sm shadow-[4px_4px_8px_#b8b9be,-4px_-4px_8px_#ffffff] dark:shadow-none border border-white/50 dark:border-white/10 ${
                b.isWicket ? 'bg-red-500 text-white shadow-red-500/20' : 
                b.isExtra ? 'bg-blue-600 text-white' : 
                'bg-white dark:bg-neutral-800 text-slate-700 dark:text-white'
              }`}
            >
              {b.isWicket ? 'W' : b.isExtra ? b.extraType : b.runs}
            </div>
          )) : (
            <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest py-2">Waiting for first delivery...</span>
          )}
        </div>
      </div>
    </div>
  );
}
