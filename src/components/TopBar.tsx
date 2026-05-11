import { Bell, Search, Zap, Sun, Moon } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/lib/LanguageContext';
import { useTheme } from '@/lib/ThemeContext';

export function TopBar() {
  const { language, setLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="h-16 border-b border-white/5 bg-slate-950/30 backdrop-blur-3xl px-8 flex items-center justify-between sticky top-0 z-30 transition-all duration-500">
      <div className="flex items-center gap-6">
        <div className="flex gap-4 text-[10px] tracking-[0.2em] uppercase font-bold text-indigo-400/50 italic">
          <span className="text-indigo-400 group flex items-center gap-2 cursor-default">
            <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(99,102,241,1)]" />
            {t.topbar.core_network}
          </span>
          <span className="opacity-40 hover:opacity-100 transition-opacity cursor-default">{t.topbar.ai_active}</span>
          <span className="opacity-40 hover:opacity-100 transition-opacity cursor-default">{t.topbar.encrypted}</span>
        </div>
      </div>

      <div className="flex items-center gap-8">
        <div className="flex items-center gap-1.5 bg-white/5 p-1 rounded-xl border border-white/10 shadow-inner">
          <button 
            onClick={toggleTheme}
            className="w-8 h-8 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-all flex items-center justify-center group"
            title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
          >
            {theme === 'light' ? <Moon className="w-4 h-4 group-hover:rotate-12 transition-transform" /> : <Sun className="w-4 h-4 group-hover:rotate-45 transition-transform" />}
          </button>
          <div className="w-px h-4 bg-white/10 mx-1" />
          <button 
            onClick={() => setLanguage('en')}
            className={cn(
              "px-3 py-1 text-[9px] font-bold uppercase transition-all rounded-lg",
              language === 'en' ? "bg-indigo-600 text-white shadow-[0_0_15px_rgba(79,70,229,0.3)]" : "text-slate-400 hover:text-white hover:bg-white/5"
            )}
          >
            EN
          </button>
          <button 
            onClick={() => setLanguage('id')}
            className={cn(
              "px-3 py-1 text-[9px] font-bold uppercase transition-all rounded-lg",
              language === 'id' ? "bg-indigo-600 text-white shadow-[0_0_15px_rgba(79,70,229,0.3)]" : "text-slate-400 hover:text-white hover:bg-white/5"
            )}
          >
            ID
          </button>
        </div>

        <div className="flex flex-col items-end">
          <span className="text-[10px] text-emerald-400 uppercase tracking-widest font-bold italic flex items-center gap-2">
            <div className="w-1 h-1 bg-emerald-500 rounded-full animate-ping" />
            {t.topbar.system_normal}
          </span>
          <span className="text-[9px] text-white/30 font-mono tracking-tighter uppercase">{t.topbar.latency} // 0.4ms</span>
        </div>
        
        <div className="h-6 w-px bg-white/10" />

        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" className="relative text-slate-400 hover:text-white hover:bg-white/10 rounded-xl transition-all h-10 w-10">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-pink-500 rounded-full border-2 border-slate-950 animate-pulse" />
          </Button>
          <div className="w-10 h-10 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center cursor-pointer transition-all hover:bg-white/10 hover:border-indigo-500/50 hover:shadow-[0_0_20px_rgba(99,102,241,0.2)]">
            <Zap className="w-5 h-5 text-indigo-400" />
          </div>
        </div>
      </div>
    </header>
  );
}
