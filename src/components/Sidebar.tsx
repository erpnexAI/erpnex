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
  Dna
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
    { id: 'accounting', name: t.sidebar.accounting, icon: DollarSign, category: t.sidebar.finance },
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
    <div className="w-64 border-r border-border h-screen bg-[var(--sidebar-bg)] flex flex-col shrink-0">
      <div className="p-8 pb-6 flex items-center gap-3">
        <div className="w-8 h-8 bg-indigo-600 rounded-sm rotate-45 flex items-center justify-center transform transition-transform hover:rotate-0">
          <Factory className="text-white w-4 h-4 -rotate-45" />
        </div>
        <span className="font-bold text-lg tracking-tighter text-foreground">NEXUS<span className="opacity-30 text-[10px] ml-1 uppercase letter-spacing-widest">BOS</span></span>
      </div>

      <div className="px-6 mb-4">
        <DropdownMenu>
          <DropdownMenuTrigger className={cn(buttonVariants({ variant: "ghost" }), "w-full justify-between bg-accent/50 border border-border h-10 px-3 hover:bg-accent text-muted-foreground")}>
            <div className="flex items-center gap-2 overflow-hidden">
              <Building2 className="w-3.5 h-3.5 shrink-0" />
              <span className="text-[10px] font-bold uppercase tracking-widest truncate">Aether Global Corp</span>
            </div>
            <ChevronDown className="w-3 h-3 shrink-0 opacity-40" />
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-52 bg-card border-border text-card-foreground rounded-lg">
            <DropdownMenuLabel className="text-[9px] uppercase tracking-widest text-muted-foreground font-bold">Select Organization</DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-border" />
            <DropdownMenuItem className="text-xs focus:bg-indigo-600">Aether Global Corp</DropdownMenuItem>
            <DropdownMenuItem className="text-xs focus:bg-indigo-600 opacity-50">Nova Dynamics [Staging]</DropdownMenuItem>
            <DropdownMenuSeparator className="bg-border" />
            <DropdownMenuItem className="text-xs font-bold text-indigo-400">Add Organization+</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      
      <nav className="flex-1 px-6 space-y-8 overflow-y-auto pt-2 pb-8 scrollbar-hide">
        {categories.map(cat => (
          <div key={cat} className="space-y-2">
            <div className="text-[9px] uppercase font-bold text-slate-600 tracking-[0.3em] mb-3 pl-1">{cat}</div>
            {moduleList.filter(m => m.category === cat).map((mod) => (
              <button
                key={mod.id}
                onClick={() => setModule(mod.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-semibold tracking-wide transition-all group",
                  currentModule === mod.id 
                    ? "bg-indigo-600/20 text-white border border-indigo-500/30 shadow-[0_0_15px_rgba(79,70,229,0.1)]" 
                    : "text-slate-500 hover:text-slate-200"
                )}
              >
                <mod.icon className={cn(
                  "w-4 h-4",
                  currentModule === mod.id ? "text-indigo-400" : "text-slate-600 group-hover:text-slate-400"
                )} />
                {mod.name.toUpperCase()}
              </button>
            ))}
          </div>
        ))}
      </nav>

      <div className="p-6 border-t border-border bg-accent/10">
        <div className="flex items-center gap-3 px-2">
          <div className="w-8 h-8 rounded-full border border-border flex items-center justify-center bg-accent relative">
            <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full shadow-[0_0_8px_rgba(99,102,241,0.5)]" />
            <div className="absolute inset-0 rounded-full border border-indigo-500/20 animate-ping" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider truncate">Operator 01</p>
            <p className="text-[9px] text-emerald-500 font-mono truncate tracking-tight uppercase">SECURE LINK: ACTIVE</p>
          </div>
          <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground transition-colors h-8 w-8">
            <LogOut className="w-3 h-3" />
          </Button>
        </div>
      </div>
    </div>
  );
}
