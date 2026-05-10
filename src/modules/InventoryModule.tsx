import { useState, useEffect } from 'react';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Package, 
  Search, 
  Plus, 
  TrendingDown, 
  RefreshCcw, 
  Boxes, 
  ArrowDownRight, 
  BarChart3, 
  ShieldCheck, 
  TrendingUp, 
  BrainCircuit, 
  Filter, 
  MoreHorizontal, 
  Zap,
  Activity
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { firestoreService } from '@/services/firestoreService';
import { geminiService } from '@/services/geminiService';
import { InventoryItem } from '@/types';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

import { useLanguage } from '@/lib/LanguageContext';

export function InventoryModule() {
  const { t } = useLanguage();
  const [loading, setLoading] = useState(false);
  const [items] = useState<InventoryItem[]>([
    { id: '1', sku: 'SKU-7729', name: 'High-Precision Microchip A1', quantity: 1240, unit: 'Units', minStockLevel: 500, warehouse: 'Site Alpha', status: 'Healthy', ai_predict: 'Stable' },
    { id: '2', sku: 'SKU-8812', name: 'Lithium Core Battery V4', quantity: 85, unit: 'Units', minStockLevel: 100, warehouse: 'Site Beta', status: 'Low Stock', ai_predict: 'High Demand Impending' },
    { id: '3', sku: 'SKU-1022', name: 'Quantum Sensor G4', quantity: 420, unit: 'Units', minStockLevel: 200, warehouse: 'Site Gamma', status: 'Healthy', ai_predict: 'Seasonal Drop Expected' },
    { id: '4', sku: 'SKU-0992', name: 'Titanium Alloy Shield', quantity: 12, unit: 'Units', minStockLevel: 50, warehouse: 'Site Delta', status: 'Critical', ai_predict: 'Auto-Procurement Triggered' },
  ]);

  const triggerAIAnalysis = () => {
    setLoading(true);
    toast.info("NEXUS AI: Orchestrating global stock analysis...", {
      description: "Evaluating lead times, demand cycles, and logistics latency."
    });
    setTimeout(() => {
      setLoading(false);
      toast.success("Analysis Complete: 3 Smart Procurement recommendations ready.");
    }, 2000);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      {/* Header Strategy Row */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-light tracking-tighter text-foreground font-mono uppercase italic leading-none">
             {t.inventory.title}
          </h1>
          <div className="flex items-center gap-3 mt-3">
            <Badge variant="outline" className="bg-emerald-500/5 text-emerald-500 border-emerald-500/20 font-mono text-[9px] uppercase tracking-widest px-2 h-5">
              <Activity className="w-2.5 h-2.5 mr-1.5" />
              Inventory Agent: Active
            </Badge>
            <div className="flex gap-4 text-[10px] font-bold text-muted-foreground tracking-[0.2em] uppercase">
              <span className="flex items-center gap-1.5"><ShieldCheck className="w-3 h-3 text-emerald-500" /> {t.common.secure_node}</span>
              <span className="flex items-center gap-1.5"><BrainCircuit className="w-3 h-3 text-indigo-500" /> AI-Orchestrated</span>
            </div>
          </div>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={triggerAIAnalysis} disabled={loading} className="gap-2 border-border bg-accent/50 text-foreground hover:bg-accent h-11 px-6 text-xs font-bold uppercase tracking-widest transition-all">
            <RefreshCcw className={cn("w-4 h-4", loading && "animate-spin")} />
            {t.inventory.global_netting}
          </Button>
          <Button className="bg-indigo-600 text-white hover:bg-indigo-500 h-11 px-6 text-xs font-bold uppercase tracking-widest shadow-[0_0_30px_rgba(79,70,229,0.3)] transition-all active:scale-95">
            <Zap className="w-4 h-4 fill-white pr-2" />
            {t.inventory.provision}
          </Button>
        </div>
      </div>

      {/* High-Density Kpis */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <InventoryStat title={t.inventory.health} value="94.2%" trend="+0.5%" icon={Boxes} />
        <InventoryStat title={t.inventory.dead_stock} value="2.1%" trend="-1.2%" icon={ArrowDownRight} color="text-emerald-500" />
        <InventoryStat title={t.inventory.turnover} value="12.4x" trend="+2.1x" icon={TrendingUp} />
        <InventoryStat title={t.inventory.matrix_valuation} value="$12.8M" trend="+$450k" icon={BarChart3} />
        <InventoryStat title={t.inventory.fill_rate} value="99.9%" trend="Optimal" icon={ShieldCheck} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Main Inventory Matrix */}
        <Card className="lg:col-span-3 border-none bg-card/40 backdrop-blur-md rounded-none shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-indigo-600" />
          <CardHeader className="flex flex-row items-center justify-between border-b border-border bg-accent/10 px-8 py-5">
            <div className="flex items-center gap-4 flex-1">
              <div className="relative w-full max-w-sm">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder={t.inventory.search_placeholder} className="pl-10 h-10 bg-transparent border-none text-xs font-mono focus-visible:ring-0 placeholder:text-muted-foreground/30" />
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground hover:bg-indigo-600/10 hover:text-indigo-400"><Filter className="w-3 h-3 mr-2" /> Filter</Button>
              <Button variant="ghost" size="sm" className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground hover:bg-indigo-600/10 hover:text-indigo-400">Export CSV</Button>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-accent/5">
                <TableRow className="border-border hover:bg-transparent border-b">
                  <TableHead className="text-[10px] font-bold uppercase tracking-widest px-8 h-12">{t.inventory.identification}</TableHead>
                  <TableHead className="text-[10px] font-bold uppercase tracking-widest h-12">{t.inventory.category}</TableHead>
                  <TableHead className="text-[10px] font-bold uppercase tracking-widest h-12">{t.inventory.stock_volume}</TableHead>
                  <TableHead className="text-[10px] font-bold uppercase tracking-widest h-12">{t.inventory.status_node}</TableHead>
                  <TableHead className="text-[10px] font-bold uppercase tracking-widest h-12">{t.inventory.ai_prediction}</TableHead>
                  <TableHead className="text-right px-8"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {items.map((item) => (
                  <TableRow key={item.id} className="group border-border hover:bg-accent/5 transition-colors h-16">
                    <TableCell className="px-8">
                      <div className="text-xs font-bold text-foreground">{item.name}</div>
                      <div className="text-[9px] font-mono text-muted-foreground uppercase opacity-50">REF: {item.sku} // {item.warehouse}</div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="text-[9px] uppercase tracking-tighter border-muted-foreground/20 text-muted-foreground font-bold bg-accent/20">
                        SKU_ENTITY
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm font-light font-mono text-foreground">{item.quantity} <span className="text-[10px] text-muted-foreground uppercase">{item.unit}</span></div>
                    </TableCell>
                    <TableCell>
                       <Badge className={cn(
                          "text-[9px] uppercase tracking-tighter border-none font-bold",
                          item.status === 'Critical' ? "bg-red-500/20 text-red-500" : 
                          item.status === 'Low Stock' ? "bg-amber-500/20 text-amber-500" : "bg-emerald-500/20 text-emerald-500"
                        )}>
                          {item.status}
                        </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                         <div className={cn(
                          "w-1.5 h-1.5 rounded-full animate-pulse",
                          item.status === 'Critical' ? "bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]" : 
                          item.status === 'Low Stock' ? "bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]" : "bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]"
                        )} />
                        <span className="text-[10px] uppercase font-bold tracking-tight text-slate-400 italic">
                          {item.ai_predict}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right px-8">
                      <Button variant="ghost" size="icon" className="w-8 h-8 opacity-20 group-hover:opacity-100 transition-opacity">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* AI Insight Panel */}
        <div className="space-y-6">
          <div className="bg-[#111114] border border-indigo-500/20 p-6 space-y-4 rounded-none shadow-2xl relative group">
            <div className="absolute -top-3 -right-3 w-10 h-10 bg-indigo-600 flex items-center justify-center rounded uppercase font-bold text-[10px] text-white">AI</div>
            <h3 className="text-[11px] font-bold text-indigo-400 uppercase tracking-widest">Autonomous Procurement Node</h3>
            <div className="p-4 bg-indigo-600/5 border border-indigo-500/20 space-y-3">
              <p className="text-[11px] text-slate-300 leading-relaxed font-medium italic">
                "Detecting supply shock in microchip logistics. Current stock (SKU-7729) is optimal, but pricing fluctuates +12% next Q. Recommending strategic buy-ahead of 5,000 units."
              </p>
              <div className="flex justify-between items-center pt-2">
                <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Impact: -$12.4k Savings</span>
                <Button size="sm" className="h-6 bg-indigo-600 text-[9px] font-bold uppercase tracking-widest rounded-none">Execute Buy</Button>
              </div>
            </div>
          </div>

          <div className="bg-card/40 border border-border p-6 space-y-5 rounded-none">
            <h3 className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{t.inventory.distribution}</h3>
            <div className="space-y-4">
              <DistributionItem label={t.inventory.site_alpha} percentage={65} color="bg-indigo-500" />
              <DistributionItem label={t.inventory.site_beta} percentage={22} color="bg-emerald-500" />
              <DistributionItem label={t.inventory.site_gamma} percentage={13} color="bg-amber-500" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function InventoryStat({ title, value, trend, icon: Icon, color = "text-indigo-500" }: any) {
  return (
    <Card className="glass-card rounded-none border-none group hover:bg-accent/10 transition-colors">
      <CardContent className="p-5">
        <div className="flex justify-between items-start">
          <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{title}</p>
          <Icon className={cn("w-3.5 h-3.5 opacity-30 group-hover:opacity-100 transition-opacity", color)} />
        </div>
        <h3 className="text-xl font-light text-foreground mt-2 font-mono tracking-tighter">{value}</h3>
        <p className="text-[9px] font-bold mt-1 uppercase font-mono tracking-tight text-indigo-400/70 italic">{trend}</p>
      </CardContent>
    </Card>
  );
}

function DistributionItem({ label, percentage, color }: any) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-end">
        <span className="text-[9px] text-muted-foreground uppercase font-bold tracking-tight">{label}</span>
        <span className="text-[10px] font-mono text-foreground font-bold">{percentage}%</span>
      </div>
      <div className="h-1 w-full bg-accent relative overflow-hidden">
        <div className={cn("h-full transition-all duration-1000", color)} style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
}
