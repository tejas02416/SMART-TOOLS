import React, { useState, useEffect } from 'react';
import { Battery, BatteryLow, BatteryMedium, BatteryFull, RefreshCw } from 'lucide-react';

export default function BatteryStatus() {
  const [battery, setBattery] = useState<any>(null);

  useEffect(() => {
    // @ts-ignore
    if (navigator.getBattery) {
      // @ts-ignore
      navigator.getBattery().then(bat => {
        setBattery(bat);
        const update = () => setBattery({ ...bat });
        bat.addEventListener('levelchange', update);
        bat.addEventListener('chargingchange', update);
      });
    }
  }, []);

  if (!battery) return (
    <div className="text-center py-12 text-slate-500">
      Battery API not supported in this browser.
    </div>
  );

  const level = Math.round(battery.level * 100);
  const isCharging = battery.charging;

  return (
    <div className="flex flex-col items-center justify-center space-y-8">
      <div className="relative">
        {level > 80 ? <BatteryFull size={120} className={isCharging ? 'text-amber-500' : 'text-slate-400 dark:text-amber-500/40'} /> :
         level > 20 ? <BatteryMedium size={120} className={isCharging ? 'text-amber-500' : 'text-slate-400 dark:text-amber-500/40'} /> :
         <BatteryLow size={120} className={isCharging ? 'text-amber-500' : 'text-red-500'} />}
        {isCharging && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <RefreshCw className="text-black animate-spin" size={32} />
          </div>
        )}
      </div>

      <div className="text-center">
        <p className="text-6xl font-bold mb-2 dark:text-amber-500">{level}%</p>
        <p className={`text-xl font-medium ${isCharging ? 'text-amber-500' : 'text-slate-500 dark:text-amber-500/20'}`}>
          {isCharging ? 'Charging' : 'Discharging'}
        </p>
      </div>

      <div className="w-full max-w-xs grid grid-cols-2 gap-4">
        <div className="bg-slate-50 dark:bg-neutral-900 p-4 rounded-xl border border-slate-100 dark:border-amber-900/20">
          <p className="text-xs text-slate-400 dark:text-amber-500/40 uppercase font-bold">Time to empty</p>
          <p className="font-mono dark:text-amber-100">{battery.dischargingTime === Infinity ? 'N/A' : `${Math.round(battery.dischargingTime / 60)} min`}</p>
        </div>
        <div className="bg-slate-50 dark:bg-neutral-900 p-4 rounded-xl border border-slate-100 dark:border-amber-900/20">
          <p className="text-xs text-slate-400 dark:text-amber-500/40 uppercase font-bold">Time to full</p>
          <p className="font-mono dark:text-amber-100">{battery.chargingTime === Infinity ? 'N/A' : `${Math.round(battery.chargingTime / 60)} min`}</p>
        </div>
      </div>
    </div>
  );
}
