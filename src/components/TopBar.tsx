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
    <header className="h-16 border-b border-border bg-[var(--sidebar-bg)] px-8 flex items-center justify-between sticky top-0 z-10 transition-colors duration-300">
      <div className="flex items-center gap-6">
        <div className="flex gap-4 text-[10px] tracking-[0.2em] uppercase font-bold text-slate-500">
          <span className="text-indigo-400">{t.topbar.core_network}</span>
          <span className="opacity-30">{t.topbar.ai_active}</span>
          <span className="opacity-30">{t.topbar.encrypted}</span>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-1 border border-white/5 bg-white/5 p-1 rounded">
          <button 
            onClick={toggleTheme}
            className="px-2 py-1 text-slate-500 hover:text-indigo-400 transition-all flex items-center justify-center"
            title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
          >
            {theme === 'light' ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
          </button>
          <div className="w-px h-3 bg-white/10 mx-1" />
          <button 
            onClick={() => setLanguage('en')}
            className={cn(
              "px-2 py-1 text-[9px] font-bold uppercase transition-all",
              language === 'en' ? "bg-indigo-600 text-white" : "text-slate-500 hover:text-slate-300"
            )}
          >
            EN
          </button>
          <button 
            onClick={() => setLanguage('id')}
            className={cn(
              "px-2 py-1 text-[9px] font-bold uppercase transition-all",
              language === 'id' ? "bg-indigo-600 text-white" : "text-slate-500 hover:text-slate-300"
            )}
          >
            ID
          </button>
        </div>

        <div className="flex flex-col items-end mr-4">
          <span className="text-[10px] text-emerald-400 uppercase tracking-widest font-bold">{t.topbar.system_normal}</span>
          <span className="text-[9px] text-slate-500 font-mono">{t.topbar.latency} / 0.4ms</span>
        </div>
        
        <div className="h-4 w-px bg-white/5" />

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="relative text-slate-500 hover:text-white transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2.5 right-2.5 w-1.5 h-1.5 bg-red-500 rounded-full border border-[#0F0F12]" />
          </Button>
          <div className="w-8 h-8 rounded-full border border-white/10 bg-white/5 flex items-center justify-center">
            <Zap className="w-4 h-4 text-indigo-400" />
          </div>
        </div>
      </div>
    </header>
  );
}
