import { useLanguage } from '@/lib/LanguageContext';
import { 
  LineChart, 
  Settings, 
  Users, 
  Package, 
  Factory, 
  DollarSign, 
  Truck, 
  LayoutDashboard,
  LogOut,
  ChevronRight,
  Wrench,
  Briefcase,
  FileText,
  Building2,
  ChevronDown,
  Command,
  Warehouse,
  Dna,
  BrainCircuit,
  Link as LinkIcon
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button, buttonVariants } from '@/components/ui/button';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel
} from '@/components/ui/dropdown-menu';

interface SidebarProps {
  currentModule: string;
  setModule: (module: string) => void;
}

export function Sidebar({ currentModule, setModule }: SidebarProps) {
  const { t } = useLanguage();

  const moduleList = [
    { id: 'dashboard', name: t.sidebar.dashboard, icon: LayoutDashboard, category: t.sidebar.core },
    { id: 'autonomous', name: t.sidebar.autonomous, icon: Command, category: t.sidebar.core },
    { id: 'neural-gateway', name: t.sidebar.neural_gateway, icon: LinkIcon, category: t.sidebar.core },
    { id: 'accounting', name: t.sidebar.accounting, icon: DollarSign, category: t.sidebar.finance },
    { id: 'finance-intel', name: t.sidebar.finance_intel, icon: BrainCircuit, category: t.sidebar.finance },
    { id: 'inventory', name: t.sidebar.inventory, icon: Package, category: t.sidebar.supply_chain },
    { id: 'manufacturing', name: t.sidebar.manufacturing, icon: Factory, category: t.sidebar.operations },
    { id: 'maintenance', name: t.sidebar.maintenance, icon: Wrench, category: t.sidebar.operations },
    { id: 'scm', name: t.sidebar.scm, icon: Truck, category: t.sidebar.supply_chain },
    { id: 'digital-twin', name: t.sidebar.digital_twin, icon: Dna, category: t.sidebar.supply_chain },
    { id: 'hrm', name: t.sidebar.hrm, icon: Users, category: t.sidebar.hr },
    { id: 'crm', name: t.sidebar.crm, icon: LineChart, category: t.sidebar.sales },
    { id: 'projects', name: t.sidebar.projects, icon: Briefcase, category: t.sidebar.collaboration },
    { id: 'documents', name: t.sidebar.documents, icon: FileText, category: t.sidebar.knowledge },
    { id: 'settings', name: t.sidebar.settings, icon: Settings, category: t.sidebar.system },
  ];

  const categories = Array.from(new Set(moduleList.map(m => m.category)));

  return (
    <div className="w-64 border-r border-white/5 h-screen bg-slate-950/20 backdrop-blur-3xl flex flex-col shrink-0 relative z-40 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/5 to-transparent pointer-events-none" />
      <div className="p-8 pb-10 flex items-center gap-4 relative">
        <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center transform transition-all hover:scale-110 shadow-[0_0_20px_rgba(99,102,241,0.5)] cursor-pointer group">
          <Factory className="text-white w-5 h-5 group-hover:rotate-12 transition-transform" />
        </div>
        <div className="flex flex-col">
          <span className="font-display font-bold text-xl tracking-tighter text-white leading-none italic uppercase">NEXUS</span>
          <span className="text-[9px] font-bold text-indigo-400/60 uppercase tracking-[0.4em] leading-none mt-1">Sovereign OS</span>
        </div>
      </div>

      <div className="px-6 mb-8 relative">
        <DropdownMenu>
          <DropdownMenuTrigger className={cn(buttonVariants({ variant: "ghost" }), "w-full justify-between bg-white/5 border border-white/10 h-11 px-4 hover:bg-white/10 text-white rounded-xl transition-all hover:border-white/20 shadow-inner group")}>
            <div className="flex items-center gap-3 overflow-hidden">
              <Building2 className="w-4 h-4 shrink-0 text-indigo-400 group-hover:animate-pulse" />
              <span className="text-[10px] font-bold uppercase tracking-wider truncate">Aether Global Corp</span>
            </div>
            <ChevronDown className="w-3.5 h-3.5 shrink-0 opacity-40 group-hover:opacity-100 transition-opacity" />
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-52 bg-slate-900/90 backdrop-blur-xl border-white/10 text-white rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.5)]">
            <DropdownMenuLabel className="text-[9px] uppercase tracking-widest text-indigo-400 font-bold p-3">Select Organization</DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-white/10" />
            <DropdownMenuItem className="text-xs p-3 hover:bg-indigo-500/20 focus:bg-indigo-500/20 cursor-pointer">Aether Global Corp</DropdownMenuItem>
            <DropdownMenuItem className="text-xs p-3 hover:bg-indigo-500/20 opacity-50 cursor-not-allowed">Nova Dynamics [Staging]</DropdownMenuItem>
            <DropdownMenuSeparator className="bg-white/10" />
            <DropdownMenuItem className="text-xs font-bold text-indigo-400 p-3 hover:bg-indigo-500/10 cursor-pointer">Add Organization+</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      
      <nav className="flex-1 px-4 space-y-9 overflow-y-auto pt-2 pb-12 scrollbar-hide relative">
        {categories.map(cat => (
          <div key={cat} className="space-y-2">
            <div className="text-[10px] uppercase font-bold text-indigo-400/40 tracking-[0.3em] mb-4 pl-3 italic">{cat}</div>
            <div className="space-y-1.5">
              {moduleList.filter(m => m.category === cat).map((mod) => (
                <button
                  key={mod.id}
                  onClick={() => setModule(mod.id)}
                  className={cn(
                    "w-full flex items-center gap-3.5 px-4 py-2.5 rounded-xl text-[10px] font-bold tracking-[0.1em] transition-all group relative",
                    currentModule === mod.id 
                      ? "bg-indigo-600/20 text-white border border-indigo-500/30 shadow-[0_0_20px_rgba(79,70,229,0.15)] ring-1 ring-white/5" 
                      : "text-slate-400 hover:text-white hover:bg-white/5"
                  )}
                >
                  {currentModule === mod.id && (
                    <div className="absolute left-0 w-1 h-4 bg-indigo-500 rounded-r-full shadow-[0_0_10px_rgba(79,70,229,1)]" />
                  )}
                  <mod.icon className={cn(
                    "w-4 h-4 transition-colors",
                    currentModule === mod.id ? "text-indigo-400" : "text-slate-500 group-hover:text-indigo-400"
                  )} />
                  {mod.name.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        ))}
      </nav>

      <div className="p-6 border-t border-white/5 bg-black/20">
        <div className="flex items-center gap-4 px-2">
          <div className="w-10 h-10 rounded-xl border border-white/10 flex items-center justify-center bg-white/5 relative group cursor-pointer transition-all hover:bg-white/10">
            <div className="w-2 h-2 bg-indigo-500 rounded-full shadow-[0_0_12px_rgba(99,102,241,0.8)]" />
            <div className="absolute inset-0 rounded-xl border border-indigo-500/20 animate-ping opacity-50" />
            <Users className="w-4 h-4 text-white opacity-0 group-hover:opacity-100 absolute transition-opacity" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[10px] font-bold text-white uppercase tracking-wider truncate">Operator 01</p>
            <p className="text-[9px] text-emerald-400 font-mono truncate tracking-tight uppercase animate-pulse">SECURE LINK: ACTIVE</p>
          </div>
          <Button variant="ghost" size="icon" className="text-white/40 hover:text-white hover:bg-red-500/10 transition-all h-9 w-9 rounded-xl">
            <LogOut className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
