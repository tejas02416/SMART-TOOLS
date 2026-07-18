import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Moon, 
  Sun, 
  Heart, 
  Settings, 
  Grid, 
  Info,
  Menu,
  X,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSettings } from './hooks/useSettings';
import { tools } from './toolRegistry';
import { Category, Tool } from './types';

const categories: Category[] = [
  'Measurement', 'Construction', 'Direction', 'Utilities', 
  'Audio', 'Time', 'Environment', 'Extra'
];

export default function App() {
  const { darkMode, setDarkMode, favorites, toggleFavorite } = useSettings();
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<Category | 'All' | 'Favorites'>('All');
  const [selectedToolId, setSelectedToolId] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const filteredTools = useMemo(() => {
    return tools.filter((tool: Tool) => {
      const matchesSearch = tool.name.toLowerCase().includes(search.toLowerCase()) ||
                            tool.description.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = activeCategory === 'All' || 
                              (activeCategory === 'Favorites' && favorites.includes(tool.id)) ||
                              tool.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory, favorites]);

  const selectedTool = useMemo(() => 
    tools.find((t: Tool) => t.id === selectedToolId), 
  [selectedToolId]);

  return (
    <div className={`min-h-screen transition-colors duration-700 ${darkMode ? 'dark bg-[#101E2E] text-[#FFA586]' : 'bg-[#FFA586]/10 text-[#101E2E]'}`}>
      
      {/* Sunset Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#B51A2B]/20 via-[#384358]/10 to-[#101E2E]" />
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-[#B51A2B] rounded-full blur-[160px] opacity-20" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[50%] h-[50%] bg-[#FFA586] rounded-full blur-[140px] opacity-10" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-30 w-full bg-[#101E2E]/40 backdrop-blur-3xl border-b border-[#384358]/30 shadow-2xl">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setSidebarOpen(true)}
              className="p-3 bg-white/80 dark:bg-white/10 rounded-2xl shadow-[6px_6px_12px_#b8b9be,-6px_-6px_12px_#ffffff] dark:shadow-none lg:hidden active:shadow-inner transition-all"
            >
              <Menu size={22} />
            </button>
            <div 
              className="flex items-center gap-3 cursor-pointer group" 
              onClick={() => {setSelectedToolId(null); setActiveCategory('All');}}
            >
              <div className="bg-blue-600 p-2.5 rounded-[18px] shadow-[0_10px_20px_rgba(37,99,235,0.3)] group-hover:scale-110 transition-transform">
                <Grid className="text-white" size={22} />
              </div>
              <h1 className="font-black text-2xl hidden sm:block tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-400">NeoTools</h1>
            </div>
          </div>

          <div className="flex-1 max-w-lg relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#FFA586]/40" size={18} />
            <input 
              type="text"
              placeholder="Discover tools..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-[#242F49]/40 border border-[#384358]/30 rounded-3xl py-3.5 pl-12 pr-6 focus:ring-4 focus:ring-[#B51A2B]/20 outline-none transition-all placeholder:text-[#FFA586]/20 font-bold text-[10px] uppercase tracking-widest text-[#FFA586] shadow-inner backdrop-blur-md"
            />
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className="p-3.5 bg-white/80 dark:bg-white/10 rounded-[20px] shadow-[4px_4px_10px_#b8b9be,-4px_-4px_10px_#ffffff] dark:shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)] active:scale-95 transition-all text-blue-600 dark:text-blue-400"
              title="Toggle Appearance"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button 
              onClick={() => {
                const isPremium = localStorage.getItem('smarttools-premium') === 'true';
                localStorage.setItem('smarttools-premium', String(!isPremium));
                alert(isPremium ? 'Premium Plan Disabled' : 'Neo-Tactile Premium Enabled');
              }}
              className="p-3.5 bg-blue-600 text-white rounded-[20px] shadow-[0_8px_16px_rgba(37,99,235,0.25)] active:scale-95 transition-all hidden md:block"
              title="Premium Settings"
            >
              <Settings size={20} />
            </button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 flex gap-8">
        
        {/* Sidebar Nav (Desktop) */}
        <aside className="hidden lg:block w-64 flex-shrink-0">
          <nav className="space-y-1">
            <NavItem 
              icon={Grid} 
              label="All Tools" 
              active={activeCategory === 'All'} 
              onClick={() => {setActiveCategory('All'); setSelectedToolId(null);}} 
            />
            <NavItem 
              icon={Heart} 
              label="Favorites" 
              active={activeCategory === 'Favorites'} 
              onClick={() => {setActiveCategory('Favorites'); setSelectedToolId(null);}} 
            />
            <div className="my-4 border-t border-slate-200 dark:border-slate-800" />
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-3 mb-2">Categories</p>
            {categories.map(cat => (
              <NavItem 
                key={cat}
                label={cat} 
                active={activeCategory === cat} 
                onClick={() => {setActiveCategory(cat); setSelectedToolId(null);}} 
              />
            ))}
          </nav>
        </aside>

        {/* Mobile Sidebar */}
        <AnimatePresence>
          {sidebarOpen && (
            <>
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSidebarOpen(false)}
                className="fixed inset-0 bg-[#101E2E]/80 backdrop-blur-md z-40 lg:hidden"
              />
              <motion.aside
                initial={{ x: -280 }}
                animate={{ x: 0 }}
                exit={{ x: -280 }}
                className="fixed inset-y-0 left-0 w-[280px] bg-[#101E2E] border-r border-[#384358]/30 z-50 p-8 lg:hidden"
              >
                <div className="flex justify-between items-center mb-10">
                  <h2 className="font-black text-xl text-white tracking-tighter italic">Menu.</h2>
                  <button onClick={() => setSidebarOpen(false)} className="text-[#B51A2B]"><X /></button>
                </div>
                <nav className="space-y-4">
                   <NavItem 
                    icon={Grid} label="All Tools" 
                    active={activeCategory === 'All'} 
                    onClick={() => {setActiveCategory('All'); setSelectedToolId(null); setSidebarOpen(false);}} 
                  />
                  <div className="pt-4 border-t border-[#384358]/20">
                    <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#384358] mb-4">Categories</p>
                    {categories.map(cat => (
                      <NavItem 
                        key={cat} label={cat} 
                        active={activeCategory === cat} 
                        onClick={() => {setActiveCategory(cat); setSelectedToolId(null); setSidebarOpen(false);}} 
                      />
                    ))}
                  </div>
                </nav>
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        {/* Main Content */}
        <main className="flex-1 min-w-0">
          {selectedTool ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-[#242F49] rounded-[48px] p-10 shadow-[0_40px_100px_rgba(0,0,0,0.5)] border border-[#384358]/30 relative overflow-hidden"
            >
              <div className="flex items-center justify-between mb-12 relative z-10">
                <button 
                  onClick={() => setSelectedToolId(null)}
                  className="flex items-center gap-2 text-[#FFA586]/40 hover:text-[#FFA586] transition-all font-black uppercase text-[10px] tracking-[0.2em]"
                >
                  <ChevronRight className="rotate-180" size={18} />
                  <span>Return to Core</span>
                </button>
                <div className="flex items-center gap-3">
                   <button 
                    onClick={() => toggleFavorite(selectedTool.id)}
                    className={`p-4 rounded-3xl transition-all shadow-xl ${favorites.includes(selectedTool.id) ? 'bg-[#B51A2B] text-white' : 'bg-[#101E2E] text-[#384358] hover:text-[#B51A2B]'}`}
                  >
                    <Heart size={22} fill={favorites.includes(selectedTool.id) ? 'currentColor' : 'none'} />
                  </button>
                </div>
              </div>
              
              <div className="mb-10 relative z-10">
                <div className="flex items-center gap-6 mb-4">
                  <div className="p-5 bg-[#B51A2B] text-white rounded-[28px] shadow-[0_20px_40px_rgba(181,26,43,0.3)]">
                    <selectedTool.icon size={36} strokeWidth={2.5} />
                  </div>
                  <div>
                    <h2 className="text-4xl font-black text-white tracking-tighter drop-shadow-md">{selectedTool.name}</h2>
                    <p className="text-[#FFA586]/40 font-bold uppercase tracking-widest text-xs mt-1">{selectedTool.category}</p>
                  </div>
                </div>
              </div>

              <div className="min-h-[400px]">
                <selectedTool.component />
              </div>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {filteredTools.length > 0 ? (
                filteredTools.map((tool) => (
                  <ToolCard 
                    key={tool.id} 
                    tool={tool} 
                    isFavorite={favorites.includes(tool.id)}
                    onToggleFavorite={() => toggleFavorite(tool.id)}
                    onClick={() => setSelectedToolId(tool.id)}
                  />
                ))
              ) : (
                <div className="col-span-full py-20 text-center">
                  <div className="bg-slate-100 dark:bg-slate-900 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Search className="text-slate-400" />
                  </div>
                  <h3 className="text-lg font-semibold">No tools found</h3>
                  <p className="text-slate-500">Try adjusting your search or category filter.</p>
                </div>
              )}
            </div>
          )}
        </main>
      </div>

      {/* Premium Monetization */}
      <div className="container mx-auto px-6 py-12">
        <div className="bg-[#242F49] rounded-[32px] h-28 flex items-center justify-center text-[#FFA586]/20 border border-[#384358]/30 shadow-2xl relative overflow-hidden group">
          <div className="text-center relative z-10">
            <span className="text-[10px] font-black bg-[#B51A2B] text-white px-3 py-1 rounded-full mr-3 tracking-widest">PREMIUM</span>
            <span className="font-bold text-xs uppercase tracking-[0.2em]">Upgrade to unlock all analytics</span>
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#B51A2B]/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-[#384358]/20 py-12 mt-auto">
        <div className="container mx-auto px-6 text-center">
          <p className="text-[#384358] text-[10px] font-black uppercase tracking-[0.3em]">© 2026 NeoTools Ecosystem | <a href="#" className="text-[#B51A2B] hover:underline">Compliance & Privacy</a></p>
        </div>
      </footer>
    </div>
  );
}

import { useMotionValue, useSpring, useTransform } from 'framer-motion';

function NavItem({ icon: Icon, label, active, onClick }: { icon?: any, label: string, active: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-5 py-4 rounded-[24px] transition-all duration-300 ${
        active 
          ? 'bg-[#242F49] text-[#FFA586] font-bold shadow-2xl border border-[#384358]/50' 
          : 'text-[#384358] dark:text-[#FFA586]/40 hover:text-[#FFA586] hover:translate-x-2'
      }`}
    >
      {Icon && <Icon size={20} className={active ? 'text-[#FFA586]' : 'text-[#384358]'} />}
      <span className="tracking-tight uppercase text-xs font-black tracking-widest">{label}</span>
      {active && <div className="ml-auto w-2 h-2 rounded-full bg-[#B51A2B] shadow-[0_0_15px_#B51A2B]" />}
    </button>
  );
}

function ToolCard({ tool, isFavorite, onToggleFavorite, onClick }: { tool: Tool, isFavorite: boolean, onToggleFavorite: () => void, onClick: () => void }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 200, damping: 25 });
  const mouseYSpring = useSpring(y, { stiffness: 200, damping: 25 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -10 }}
      whileTap={{ scale: 0.96 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="group relative bg-[#242F49]/60 dark:bg-[#242F49]/80 rounded-[42px] p-10 cursor-pointer shadow-[0_30px_60px_rgba(0,0,0,0.4)] border border-[#384358]/30 backdrop-blur-2xl transition-all duration-500 overflow-hidden"
      onClick={onClick}
    >
      <div 
        style={{ transform: "translateZ(80px)" }}
        className="flex justify-between items-start mb-10"
      >
        <div className="p-5 rounded-[24px] bg-[#B51A2B] text-white shadow-[0_15px_40px_rgba(181,26,43,0.4)] transform-gpu group-hover:scale-110 transition-transform duration-500">
          <tool.icon size={28} strokeWidth={2.5} />
        </div>
        <button 
          onClick={(e) => { e.stopPropagation(); onToggleFavorite(); }}
          className={`p-3.5 rounded-2xl transition-all ${isFavorite ? 'text-[#FFA586] bg-[#541A2E]' : 'text-[#384358] opacity-0 group-hover:opacity-100 hover:text-[#B51A2B]'}`}
        >
          <Heart size={20} fill={isFavorite ? 'currentColor' : 'none'} />
        </button>
      </div>
      <div style={{ transform: "translateZ(50px)" }}>
        <h3 className="font-black text-2xl mb-3 text-[#FFA586] tracking-tight leading-none drop-shadow-md">{tool.name}</h3>
        <p className="text-white/40 text-[10px] font-black uppercase tracking-[0.25em] opacity-60 group-hover:opacity-100 transition-opacity leading-relaxed">{tool.category}</p>
        <p className="mt-4 text-[#FFA586]/30 text-sm font-semibold line-clamp-2 leading-relaxed">{tool.description}</p>
      </div>
      
      {/* Decorative Glow */}
      <div className="absolute inset-0 rounded-[42px] bg-gradient-to-br from-[#B51A2B]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
    </motion.div>
  );
}
