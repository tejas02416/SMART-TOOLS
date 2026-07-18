import React, { useState } from 'react';

export default function Protractor() {
  const [angle, setAngle] = useState(0);

  const handleMouseMove = (e: React.MouseEvent | React.TouchEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.bottom; // Protractor base is at the bottom
    
    let clientX, clientY;
    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    const dx = clientX - centerX;
    const dy = clientY - centerY;
    
    // Calculate angle in degrees
    let rad = Math.atan2(-dy, dx);
    let deg = rad * (180 / Math.PI);
    
    if (deg < 0) deg = 0;
    if (deg > 180) deg = 180;
    
    setAngle(Math.round(deg));
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-8">
      <div 
        className="relative w-80 h-40 bg-slate-100 dark:bg-neutral-900 rounded-t-full border-b-4 border-slate-300 dark:border-amber-900/20 overflow-hidden cursor-crosshair"
        onMouseMove={handleMouseMove}
        onTouchMove={handleMouseMove}
      >
        {/* Tick marks */}
        {[...Array(19)].map((_, i) => (
          <div 
            key={i} 
            className="absolute bottom-0 left-1/2 w-px origin-bottom"
            style={{ 
              height: i % 9 === 0 ? '100%' : i % 3 === 0 ? '20px' : '10px',
              transform: `translateX(-50%) rotate(${(i * 10) - 90}deg)`,
              backgroundColor: i % 9 === 0 ? 'rgba(245, 158, 11, 0.2)' : 'currentColor'
            }}
          >
             {i % 3 === 0 && (
               <span className="absolute top-6 left-1/2 -translate-x-1/2 text-[10px] font-mono dark:text-amber-500/60" style={{ transform: `rotate(${-((i * 10) - 90)}deg)` }}>
                 {i * 10}
               </span>
             )}
          </div>
        ))}

        {/* Needle */}
        <div 
          className="absolute bottom-0 left-1/2 w-1 bg-amber-500 origin-bottom transition-transform duration-75"
          style={{ height: '90%', transform: `translateX(-50%) rotate(${90 - angle}deg)` }}
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 bg-amber-500 rounded-full shadow-lg shadow-amber-500/20" />
        </div>
      </div>

      <div className="text-center">
        <p className="text-xs text-slate-400 dark:text-amber-500/40 uppercase font-bold tracking-widest mb-1">Measured Angle</p>
        <p className="text-5xl font-mono font-bold text-amber-500">{angle}°</p>
      </div>

      <p className="text-sm text-slate-500 max-w-xs text-center">
        Move your mouse or finger over the protractor to measure angles from the base.
      </p>
    </div>
  );
}
