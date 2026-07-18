import React, { useState, useEffect, useRef } from 'react';

export default function SoundMeter() {
  const [db, setDb] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const audioContext = useRef<AudioContext | null>(null);
  const analyser = useRef<AnalyserNode | null>(null);
  const animationFrame = useRef<number | null>(null);

  const updateMeter = () => {
    if (!analyser.current) return;
    const dataArray = new Uint8Array(analyser.current.frequencyBinCount);
    analyser.current.getByteFrequencyData(dataArray);
    
    let sum = 0;
    for (let i = 0; i < dataArray.length; i++) {
      sum += dataArray[i];
    }
    const average = sum / dataArray.length;
    // Map average (0-255) to dB (approximate 0-100)
    setDb(Math.round((average / 255) * 100));
    
    animationFrame.current = requestAnimationFrame(updateMeter);
  };

  const startMeter = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioContext.current = new AudioContext();
      const source = audioContext.current.createMediaStreamSource(stream);
      analyser.current = audioContext.current.createAnalyser();
      analyser.current.fftSize = 256;
      source.connect(analyser.current);
      
      setIsActive(true);
      updateMeter();
    } catch (err) {
      alert('Microphone access denied');
    }
  };

  const stopMeter = () => {
    if (animationFrame.current !== null) cancelAnimationFrame(animationFrame.current);
    if (audioContext.current) audioContext.current.close();
    setIsActive(false);
    setDb(0);
  };

  useEffect(() => {
    return () => {
      if (animationFrame.current !== null) cancelAnimationFrame(animationFrame.current);
      if (audioContext.current) audioContext.current.close();
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center space-y-8">
      <div className="relative w-64 h-32 bg-slate-100 dark:bg-neutral-900 rounded-t-full overflow-hidden flex items-end justify-center pb-4 border-b-4 border-slate-200 dark:border-amber-900/20">
        <div 
          className="absolute bottom-0 left-0 h-full bg-amber-500/10 transition-all duration-100" 
          style={{ width: `${db}%` }} 
        />
        <div className="text-center z-10">
          <span className="text-5xl font-mono font-bold dark:text-amber-500">{db}</span>
          <span className="text-lg text-slate-500 dark:text-amber-500/40 ml-1 font-bold">dB</span>
        </div>
      </div>

      <div className="flex gap-4">
        {!isActive ? (
          <button 
            onClick={startMeter}
            className="px-8 py-3 bg-amber-500 text-black rounded-xl font-bold hover:bg-amber-600 transition-colors shadow-lg shadow-amber-500/20"
          >
            Start Listening
          </button>
        ) : (
          <button 
            onClick={stopMeter}
            className="px-8 py-3 bg-red-600 text-white rounded-xl font-bold hover:bg-red-700 transition-colors"
          >
            Stop
          </button>
        )}
      </div>

      <div className="w-full max-w-sm grid grid-cols-4 gap-2 text-[10px] text-center text-slate-400 dark:text-amber-500/40 font-bold uppercase tracking-widest">
        <div>30dB<br/>Whisper</div>
        <div>60dB<br/>Chat</div>
        <div>80dB<br/>Street</div>
        <div>100dB<br/>Concert</div>
      </div>
    </div>
  );
}
