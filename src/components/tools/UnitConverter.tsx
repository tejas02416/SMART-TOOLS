import React, { useState, useMemo } from 'react';

const units = {
  Length: {
    Meter: 1,
    Kilometer: 1000,
    Centimeter: 0.01,
    Millimeter: 0.001,
    Inch: 0.0254,
    Foot: 0.3048,
    Yard: 0.9144,
    Mile: 1609.34
  },
  Weight: {
    Gram: 1,
    Kilogram: 1000,
    Milligram: 0.001,
    Ounce: 28.3495,
    Pound: 453.592,
    MetricTon: 1000000
  },
  Volume: {
    Liter: 1,
    Milliliter: 0.001,
    CubicMeter: 1000,
    Gallon: 3.78541,
    Cup: 0.236588
  },
  Speed: {
    'm/s': 1,
    'km/h': 0.277778,
    'mph': 0.44704,
    'knot': 0.514444
  }
};

export default function UnitConverter() {
  const [category, setCategory] = useState<keyof typeof units>('Length');
  const [value, setValue] = useState<string>('1');
  const [fromUnit, setFromUnit] = useState<string>('Meter');
  const [toUnit, setToUnit] = useState<string>('Centimeter');

  const result = useMemo(() => {
    const val = parseFloat(value);
    if (isNaN(val)) return '0';
    
    // @ts-ignore
    const baseValue = val * units[category][fromUnit];
    // @ts-ignore
    const converted = baseValue / units[category][toUnit];
    
    return converted.toLocaleString(undefined, { maximumFractionDigits: 6 });
  }, [value, category, fromUnit, toUnit]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {Object.keys(units).map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setCategory(cat as any);
              const firstUnit = Object.keys(units[cat as keyof typeof units])[0];
              const secondUnit = Object.keys(units[cat as keyof typeof units])[1] || firstUnit;
              setFromUnit(firstUnit);
              setToUnit(secondUnit);
            }}
            className={`px-4 py-3 rounded-[20px] text-[10px] font-black uppercase tracking-widest transition-all ${category === cat ? 'bg-[#FFA586] text-[#101E2E] shadow-2xl scale-105' : 'bg-[#242F49] text-[#FFA586]/40 border border-[#384358]/30 hover:text-[#FFA586]'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-amber-500/40">From</label>
          <div className="flex gap-2">
            <input
              type="number"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              className="flex-1 bg-slate-50 dark:bg-neutral-900 border border-slate-200 dark:border-amber-900/20 rounded-xl px-4 py-3 focus:ring-2 focus:ring-amber-500 outline-none dark:text-amber-100"
            />
            <select
              value={fromUnit}
              onChange={(e) => setFromUnit(e.target.value)}
              className="bg-slate-50 dark:bg-neutral-900 border border-slate-200 dark:border-amber-900/20 rounded-xl px-3 py-3 outline-none dark:text-amber-500"
            >
              {Object.keys(units[category]).map(u => (
                <option key={u} value={u}>{u}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-amber-500/40">To</label>
          <div className="flex gap-2">
            <div className="flex-1 bg-slate-100 dark:bg-neutral-800 border border-transparent dark:border-amber-900/10 rounded-xl px-4 py-3 font-bold text-lg overflow-hidden dark:text-amber-500 shadow-inner">
              {result}
            </div>
            <select
              value={toUnit}
              onChange={(e) => setToUnit(e.target.value)}
              className="bg-slate-50 dark:bg-neutral-900 border border-slate-200 dark:border-amber-900/20 rounded-xl px-3 py-3 outline-none dark:text-amber-500"
            >
              {Object.keys(units[category]).map(u => (
                <option key={u} value={u}>{u}</option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
