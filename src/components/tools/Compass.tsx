import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Compass() {
  const [heading, setHeading] = useState(0);
  const [permission, setPermission] = useState<string>('default');

  const requestPermission = async () => {
    // @ts-ignore
    if (typeof DeviceOrientationEvent.requestPermission === 'function') {
      try {
        // @ts-ignore
        const response = await DeviceOrientationEvent.requestPermission();
        setPermission(response);
        if (response === 'granted') {
          window.addEventListener('deviceorientationabsolute', handleOrientation, true);
        }
      } catch (err) {
        console.error(err);
      }
    } else {
      window.addEventListener('deviceorientationabsolute', handleOrientation, true);
      setPermission('granted');
    }
  };

  const handleOrientation = (event: any) => {
    let heading = 0;
    if (event.webkitCompassHeading) {
      heading = event.webkitCompassHeading;
    } else {
      heading = 360 - event.alpha;
    }
    setHeading(heading);
  };

  useEffect(() => {
    return () => {
      window.removeEventListener('deviceorientationabsolute', handleOrientation);
    };
  }, []);

  const getDirection = (deg: number) => {
    if (deg >= 337.5 || deg < 22.5) return 'N';
    if (deg >= 22.5 && deg < 67.5) return 'NE';
    if (deg >= 67.5 && deg < 112.5) return 'E';
    if (deg >= 112.5 && deg < 157.5) return 'SE';
    if (deg >= 157.5 && deg < 202.5) return 'S';
    if (deg >= 202.5 && deg < 247.5) return 'SW';
    if (deg >= 247.5 && deg < 292.5) return 'W';
    if (deg >= 292.5 && deg < 337.5) return 'NW';
    return 'N';
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-8">
      {permission !== 'granted' ? (
        <div className="text-center space-y-4">
          <p className="text-slate-500 dark:text-amber-200/40">Compass requires orientation sensors.</p>
          <button 
            onClick={requestPermission}
            className="px-6 py-2 bg-amber-500 text-black rounded-full font-bold hover:bg-amber-600 transition-colors shadow-lg shadow-amber-500/20"
          >
            Enable Sensors
          </button>
        </div>
      ) : (
        <>
          <div className="relative w-72 h-72">
            <motion.div 
              animate={{ rotate: -heading }}
              transition={{ type: 'spring', damping: 15, stiffness: 100 }}
              className="absolute inset-0 rounded-full border-8 border-slate-200 dark:border-amber-900/20"
            >
              <div className="absolute top-2 left-1/2 -translate-x-1/2 font-bold text-amber-500 text-xl">N</div>
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 font-bold text-slate-400 dark:text-amber-500/40 text-xl">S</div>
              <div className="absolute right-2 top-1/2 -translate-y-1/2 font-bold text-slate-400 dark:text-amber-500/40 text-xl">E</div>
              <div className="absolute left-2 top-1/2 -translate-y-1/2 font-bold text-slate-400 dark:text-amber-500/40 text-xl">W</div>
              
              {/* Tick marks */}
              {[...Array(36)].map((_, i) => (
                <div 
                  key={i} 
                  className={`absolute left-1/2 w-px origin-[0_144px] ${i % 9 === 0 ? 'h-4 bg-amber-500/50' : 'h-2 bg-amber-500/20'}`}
                  style={{ transform: `translateX(-50%) rotate(${i * 10}deg)` }}
                />
              ))}
            </motion.div>
            
            {/* Center indicator */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-1 h-32 bg-amber-500 rounded-full origin-bottom -translate-y-1/2" />
              <div className="w-4 h-4 bg-black border-2 border-amber-500 rounded-full z-10" />
            </div>
          </div>

          <div className="text-center">
            <p className="text-5xl font-mono font-bold dark:text-amber-500">{Math.round(heading)}°</p>
            <p className="text-2xl font-bold text-amber-600">{getDirection(heading)}</p>
          </div>
        </>
      )}
    </div>
  );
}
