import React, { useState, useEffect } from 'react';
import { Power } from 'lucide-react';

export default function Flashlight() {
  const [isOn, setIsOn] = useState(false);
  const [stream, setStream] = useState<MediaStream | null>(null);

  const toggleFlash = async () => {
    try {
      if (!isOn) {
        const mediaStream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment' }
        });
        const track = mediaStream.getVideoTracks()[0];
        // @ts-ignore
        const capabilities = track.getCapabilities();
        
        // @ts-ignore
        if (capabilities.torch) {
          // @ts-ignore
          await track.applyConstraints({ advanced: [{ torch: true }] });
          setStream(mediaStream);
          setIsOn(true);
        } else {
          alert('Flashlight not supported on this device. Using white screen fallback.');
          setIsOn(true);
        }
      } else {
        if (stream) {
          stream.getTracks().forEach(track => track.stop());
          setStream(null);
        }
        setIsOn(false);
      }
    } catch (err) {
      console.error(err);
      setIsOn(!isOn); // Fallback to white screen
    }
  };

  return (
    <div className={`flex flex-col items-center justify-center space-y-8 transition-colors duration-300 ${isOn ? 'fixed inset-0 z-50 bg-white dark:bg-amber-50' : ''}`}>
      <div className={isOn ? 'text-black' : ''}>
        <button 
          onClick={toggleFlash}
          className={`p-12 rounded-full border-4 transition-all ${isOn ? 'bg-amber-500 border-amber-400 text-black scale-110 shadow-[0_0_50px_rgba(245,158,11,0.5)]' : 'bg-slate-100 dark:bg-neutral-900 border-slate-200 dark:border-amber-900/20 text-slate-400 dark:text-amber-500/40'}`}
        >
          <Power size={64} />
        </button>
      </div>
      
      {!isOn ? (
        <div className="text-center">
          <p className="font-bold text-xl mb-2 dark:text-amber-500">Torch Power</p>
          <p className="text-slate-500 dark:text-amber-200/40">Tap to turn on camera flash or screen light</p>
        </div>
      ) : (
        <button 
          onClick={() => setIsOn(false)}
          className="px-6 py-2 bg-black text-amber-500 rounded-full font-bold fixed bottom-12 border border-amber-500/20"
        >
          Turn Off
        </button>
      )}
    </div>
  );
}
