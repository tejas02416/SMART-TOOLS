import React, { useState, useEffect } from 'react';
import { MapPin, Navigation, Wind, Sun, CloudRain } from 'lucide-react';

export function GPSInfo() {
  const [coords, setCoords] = useState<GeolocationCoordinates | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!navigator.geolocation) {
      setError('Geolocation not supported');
      return;
    }

    const watchId = navigator.geolocation.watchPosition(
      (pos) => setCoords(pos.coords),
      (err) => setError(err.message),
      { enableHighAccuracy: true }
    );

    return () => navigator.geolocation.clearWatch(watchId);
  }, []);

  if (error) return <div className="text-red-500 p-4 bg-red-50 rounded-xl">{error}</div>;
  if (!coords) return <div className="text-center py-12 dark:text-amber-500">Fetching GPS data...</div>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <StatCard label="Latitude" value={coords.latitude.toFixed(6)} icon={MapPin} />
      <StatCard label="Longitude" value={coords.longitude.toFixed(6)} icon={MapPin} />
      <StatCard label="Altitude" value={coords.altitude ? `${coords.altitude.toFixed(1)}m` : 'N/A'} icon={Navigation} />
      <StatCard label="Accuracy" value={`${coords.accuracy.toFixed(1)}m`} icon={Wind} />
    </div>
  );
}

interface StatCardProps {
  label: string;
  value: string;
  icon: React.ComponentType<{ size: number }>;
}

function StatCard({ label, value, icon: Icon }: StatCardProps) {
  return (
    <div className="bg-[#242F49] p-8 rounded-[32px] border border-[#384358]/30 shadow-2xl group hover:border-[#FFA586]/30 transition-all">
      <div className="flex items-center gap-4 mb-3 text-[#FFA586]/40 group-hover:text-[#FFA586] transition-colors">
        <Icon size={20} />
        <span className="text-[10px] font-black uppercase tracking-[0.25em]">{label}</span>
      </div>
      <div className="text-3xl font-black text-white tabular-nums tracking-tighter drop-shadow-md">{value}</div>
    </div>
  );
}

export function Weather() {
  return (
    <div className="bg-gradient-to-br from-[#B51A2B] via-[#541A2E] to-[#101E2E] text-white p-10 rounded-[40px] shadow-2xl relative overflow-hidden group">
      <div className="flex justify-between items-start relative z-10">
        <div>
          <h3 className="text-6xl font-black mb-2 tracking-tighter tabular-nums drop-shadow-lg">22°C</h3>
          <p className="text-[#FFA586]/60 font-black uppercase tracking-[0.2em] text-[10px]">San Francisco, CA</p>
        </div>
        <Sun size={56} className="text-[#FFA586] animate-pulse" />
      </div>
      
      <div className="mt-12 grid grid-cols-3 gap-6 relative z-10">
        <WeatherStat icon={CloudRain} label="Rain" value="12%" />
        <WeatherStat icon={Wind} label="Wind" value="8km/h" />
        <WeatherStat icon={Sun} label="UV" value="Low" />
      </div>

      <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-[#FFA586]/5 rounded-full blur-3xl" />
    </div>
  );
}

function WeatherStat({ icon: Icon, label, value }: any) {
  return (
    <div className="text-center">
      <div className="p-3 bg-white/5 rounded-2xl mb-2 backdrop-blur-md border border-white/5 inline-block">
        <Icon size={18} className="text-[#FFA586]/60" />
      </div>
      <p className="text-[9px] font-black uppercase tracking-widest text-white/30 mb-1">{label}</p>
      <p className="text-xs font-black text-[#FFA586]">{value}</p>
    </div>
  );
}
