import React, { useState, useEffect, useRef } from 'react';
import { Camera, RefreshCw } from 'lucide-react';

export default function Mirror() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);

  useEffect(() => {
    async function startCamera() {
      try {
        const s = await navigator.mediaDevices.getUserMedia({ 
          video: { facingMode: 'user' } 
        });
        setStream(s);
        if (videoRef.current) {
          videoRef.current.srcObject = s;
        }
      } catch (err) {
        console.error('Error accessing camera:', err);
      }
    }
    startCamera();
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center space-y-6">
      <div className="relative w-full max-w-md aspect-[3/4] bg-neutral-900 rounded-3xl overflow-hidden shadow-2xl border-4 border-slate-200 dark:border-amber-900/40">
        <video 
          ref={videoRef} 
          autoPlay 
          playsInline 
          muted 
          className="w-full h-full object-cover scale-x-[-1]" 
        />
        <div className="absolute inset-0 border-[20px] border-white/10 pointer-events-none" />
        <div className="absolute inset-0 bg-amber-500/5 pointer-events-none" />
      </div>
      
      <div className="flex gap-4">
        <button 
          onClick={() => {
             if (stream) stream.getTracks().forEach(track => track.stop());
             window.location.reload();
          }}
          className="p-4 bg-slate-100 dark:bg-neutral-800 rounded-full hover:bg-slate-200 dark:text-amber-500"
        >
          <RefreshCw size={24} />
        </button>
        <div className="p-4 bg-amber-500 text-black rounded-full shadow-lg shadow-amber-500/20">
          <Camera size={24} />
        </div>
      </div>
      
      <p className="text-sm text-slate-500 dark:text-amber-500/40 text-center font-bold uppercase tracking-widest">
        Mirror mode
      </p>
    </div>
  );
}
