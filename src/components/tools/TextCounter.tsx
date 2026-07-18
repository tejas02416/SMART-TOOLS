import React, { useState } from 'react';
import { Type, Hash, AlignLeft, Clock, Copy, Trash2 } from 'lucide-react';

export default function TextCounter() {
  const [text, setText] = useState('');

  const stats = {
    characters: text.length,
    words: text.trim() ? text.trim().split(/\s+/).length : 0,
    lines: text.trim() ? text.split(/\r\n|\r|\n/).length : 0,
    readingTime: Math.ceil(text.trim().split(/\s+/).length / 200) // Avg 200 wpm
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(text);
    alert('Text copied to clipboard!');
  };

  const clearText = () => {
    if (confirm('Clear all text?')) setText('');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 py-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatItem icon={Hash} label="Characters" value={stats.characters} />
        <StatItem icon={Type} label="Words" value={stats.words} />
        <StatItem icon={AlignLeft} label="Lines" value={stats.lines} />
        <StatItem icon={Clock} label="Reading Time" value={`${stats.readingTime} min`} />
      </div>

      <div className="relative group">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Start typing your masterpiece..."
          className="w-full h-64 bg-[#242F49]/40 backdrop-blur-md border-2 border-[#384358]/20 rounded-[40px] p-8 outline-none focus:border-[#B51A2B]/40 transition-all text-[#FFA586] font-medium leading-relaxed resize-none shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)]"
        />
        <div className="absolute top-4 right-4 flex flex-col gap-2">
          <button 
            onClick={copyToClipboard}
            className="p-4 bg-[#101E2E] text-[#FFA586] rounded-3xl hover:bg-[#B51A2B] hover:text-white transition-all shadow-2xl border border-[#384358]/30"
            title="Copy Text"
          >
            <Copy size={20} />
          </button>
          <button 
            onClick={clearText}
            className="p-4 bg-[#101E2E] text-[#B51A2B] rounded-3xl hover:bg-[#B51A2B] hover:text-white transition-all shadow-2xl border border-[#384358]/30"
            title="Clear Text"
          >
            <Trash2 size={20} />
          </button>
        </div>
      </div>

      <div className="p-8 bg-[#B51A2B]/5 border border-[#B51A2B]/10 rounded-[40px] flex items-center justify-between">
        <div className="flex items-center gap-5">
          <div className="p-4 bg-[#B51A2B] text-white rounded-[24px] shadow-[0_15px_30px_rgba(181,26,43,0.3)]">
            <Type size={28} />
          </div>
          <div>
            <p className="text-white font-black uppercase tracking-[0.2em] text-[10px]">Active Insight System</p>
            <p className="text-[#FFA586]/40 text-sm font-semibold italic">Processing your input in real-time.</p>
          </div>
        </div>
        <div className="hidden lg:block text-right">
          <p className="text-[#B51A2B]/20 font-mono text-[9px] font-black uppercase tracking-[0.4em]">NEO-ANALYTICS CORE ST-X</p>
        </div>
      </div>
    </div>
  );
}

function StatItem({ icon: Icon, label, value }: { icon: any, label: string, value: number | string }) {
  return (
    <div className="bg-[#242F49] border border-[#384358]/40 p-6 rounded-[28px] shadow-2xl hover:border-[#FFA586]/40 transition-all group">
      <div className="flex items-center gap-3 mb-2 text-[#FFA586]/40 group-hover:text-[#FFA586] transition-colors">
        <Icon size={16} />
        <span className="text-[10px] font-black uppercase tracking-[0.2em]">{label}</span>
      </div>
      <div className="text-3xl font-black text-[#FFA586] tabular-nums tracking-tighter drop-shadow-md">
        {value}
      </div>
    </div>
  );
}
