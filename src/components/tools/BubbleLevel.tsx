import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function BubbleLevel() {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [permission, setPermission] = useState<string>('default');

  const requestPermission = async () => {
    // @ts-ignore
    if (typeof DeviceOrientationEvent.requestPermission === 'function') {
      try {
        // @ts-ignore
        const response = await DeviceOrientationEvent.requestPermission();
        setPermission(response);
        if (response === 'granted') {
          window.addEventListener('deviceorientation', handleOrientation);
        }
      } catch (err) {
        console.error(err);
      }
    } else {
      window.addEventListener('deviceorientation', handleOrientation);
      setPermission('granted');
    }
  };

  const handleOrientation = (event: DeviceOrientationEvent) => {
    setRotation({
      x: event.beta || 0, // In degree in the range [-180,180]
      y: event.gamma || 0 // In degree in the range [-90,90]
    });
  };

  useEffect(() => {
    return () => {
      window.removeEventListener('deviceorientation', handleOrientation);
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center space-y-8">
      {permission !== 'granted' ? (
        <div className="text-center space-y-4">
          <p className="text-slate-500 dark:text-amber-200/40">Bubble level requires accelerometer access.</p>
          <button 
            onClick={requestPermission}
            className="px-6 py-2 bg-amber-500 text-black rounded-full font-bold hover:bg-amber-600 transition-colors shadow-lg shadow-amber-500/20"
          >
            Enable Sensors
          </button>
        </div>
      ) : (
        <>
          <div className="relative w-64 h-64 border-4 border-slate-200 dark:border-amber-900/20 rounded-full flex items-center justify-center shadow-inner">
            {/* Center crosshair */}
            <div className="absolute w-full h-px bg-slate-200 dark:bg-amber-900/20" />
            <div className="absolute h-full w-px bg-slate-200 dark:bg-amber-900/20" />
            <div className="absolute w-12 h-12 border border-amber-500/30 rounded-full" />
            
            {/* The Bubble */}
            <motion.div 
              animate={{ 
                x: Math.max(-100, Math.min(100, rotation.y * 2)), 
                y: Math.max(-100, Math.min(100, rotation.x * 2)) 
              }}
              transition={{ type: 'spring', damping: 20, stiffness: 200 }}
              className="w-10 h-10 bg-amber-500 rounded-full shadow-lg shadow-amber-500/50 flex items-center justify-center"
            >
              <div className="w-3 h-3 bg-white/40 rounded-full blur-[1px]" />
            </motion.div>
          </div>

          <div className="grid grid-cols-2 gap-8 text-center">
            <div>
              <p className="text-xs text-slate-400 dark:text-amber-500/40 uppercase tracking-widest mb-1">X-Axis (Pitch)</p>
              <p className="text-3xl font-mono font-bold dark:text-amber-500">{rotation.x.toFixed(1)}°</p>
            </div>
            <div>
              <p className="text-xs text-slate-400 dark:text-amber-500/40 uppercase tracking-widest mb-1">Y-Axis (Roll)</p>
              <p className="text-3xl font-mono font-bold dark:text-amber-500">{rotation.y.toFixed(1)}°</p>
            </div>
          </div>

          {Math.abs(rotation.x) < 1 && Math.abs(rotation.y) < 1 && (
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="bg-amber-500 text-black px-4 py-1 rounded-full text-sm font-bold shadow-lg shadow-amber-500/20"
            >
              PERFECTLY LEVEL
            </motion.div>
          )}
        </>
      )}
    </div>
  );
}
