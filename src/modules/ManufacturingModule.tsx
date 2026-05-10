import { useState } from 'react';
import { useTheme } from '@/lib/ThemeContext';
import { useLanguage } from '@/lib/LanguageContext';
import { cn } from '@/lib/utils';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Factory, Play, CheckCircle2, FlaskRound as Flask, Settings2, Zap } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ProductionOrder } from '@/types';

function getStatusBadge(status: string, t: any) {
  switch (status) {
    case 'in_progress':
      return <Badge className="bg-indigo-500/10 text-indigo-500 border-indigo-500/20 uppercase text-[9px] font-bold">{t.manufacturing.active_node}</Badge>;
    case 'planned':
      return <Badge className="bg-slate-500/10 text-slate-400 border-slate-500/20 uppercase text-[9px] font-bold">{t.manufacturing.queue}</Badge>;
    case 'completed':
      return <Badge className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20 uppercase text-[9px] font-bold">{t.manufacturing.fulfilled}</Badge>;
    default:
      return <Badge variant="outline" className="uppercase text-[9px] font-bold">{status}</Badge>;
  }
}

const mockOrders: ProductionOrder[] = [
  { id: 'PO-1001', productId: 'PRD-X', productName: 'Smart Hub v2', quantity: 500, status: 'in_progress', startDate: '2026-05-08', endDate: '2026-05-15' },
  { id: 'PO-1002', productId: 'PRD-Y', productName: 'Edge Sensor', quantity: 1200, status: 'planned', startDate: '2026-05-12', endDate: '2026-05-20' },
  { id: 'PO-999', productId: 'PRD-Z', productName: 'Power Pack', quantity: 300, status: 'completed', startDate: '2026-05-01', endDate: '2026-05-05' },
];

export function ManufacturingModule() {
  const [orders] = useState<ProductionOrder[]>(mockOrders);
  const { theme } = useTheme();
  const { t } = useLanguage();

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-light tracking-tighter text-foreground font-mono uppercase italic leading-none">
            {t.manufacturing.title}
          </h1>
          <p className="mt-3 text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em]">{t.manufacturing.resource_tuning}</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="gap-2 border-border bg-accent text-foreground hover:bg-accent/80 text-xs font-bold uppercase tracking-wider h-11 px-6">
            <Flask className="w-4 h-4" />
            {t.manufacturing.recursive_bom}
          </Button>
          <Button className="bg-indigo-600 text-white gap-2 text-xs font-bold uppercase tracking-wider shadow-[0_0_15px_rgba(79,70,229,0.2)] h-11 px-6">
            <Play className="w-4 h-4" />
            {t.manufacturing.mrp}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MaintCard title={t.manufacturing.oee} value="88.4%" trend="+1.2%" />
        <MaintCard title={t.manufacturing.wip_valuation} value="$422.5k" trend="-$12k (Opt)" />
        <MaintCard title={t.manufacturing.yield_rate} value="99.2%" trend="Stable" />
        <MaintCard title={t.manufacturing.cycle_time} value="4.2h" trend="-15 min" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 border-none bg-card/40 rounded-none shadow-xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-indigo-600" />
          <CardHeader className="bg-accent/10 border-b border-border py-5 px-8 flex flex-row items-center justify-between">
            <CardTitle className="text-[11px] font-bold text-indigo-400 uppercase tracking-widest">{t.manufacturing.production_matrix}</CardTitle>
            <div className="flex gap-4">
               <span className="text-[10px] font-bold text-emerald-500 uppercase flex items-center gap-1.5 animate-pulse"><div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"/> 12 {t.manufacturing.active_lines}</span>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-accent/5">
                <TableRow className="border-border">
                  <TableHead className="text-[10px] font-bold uppercase tracking-widest px-8">{t.manufacturing.order_node}</TableHead>
                  <TableHead className="text-[10px] font-bold uppercase tracking-widest">{t.manufacturing.product_entity}</TableHead>
                  <TableHead className="text-[10px] font-bold uppercase tracking-widest">{t.manufacturing.volume}</TableHead>
                  <TableHead className="text-[10px] font-bold uppercase tracking-widest">{t.manufacturing.status_node}</TableHead>
                  <TableHead className="text-right px-8"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {orders.map((order) => (
                  <TableRow key={order.id} className="group border-border hover:bg-accent/5 h-16">
                    <TableCell className="px-8">
                      <div className="text-[10px] font-mono text-muted-foreground uppercase italic px-2 py-0.5 bg-accent/30 inline-block rounded-sm">{order.id}</div>
                      <div className="text-[9px] font-bold text-muted-foreground mt-1 uppercase opacity-50 tracking-tighter">{order.startDate} — {order.endDate}</div>
                    </TableCell>
                    <TableCell>
                      <div className="text-xs font-bold text-foreground">{order.productName}</div>
                      <div className="text-[9px] font-mono text-muted-foreground uppercase opacity-50">REF: {order.productId}</div>
                    </TableCell>
                    <TableCell className="font-mono text-xs text-foreground tracking-tighter">{order.quantity} Pcs</TableCell>
                    <TableCell>{getStatusBadge(order.status, t)}</TableCell>
                    <TableCell className="text-right px-8">
                      <Button variant="ghost" size="icon" className="h-8 w-8 opacity-20 group-hover:opacity-100">
                        <Settings2 className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <div className="space-y-6">
           <Card className="border-border shadow-none p-6 space-y-5 bg-card/40 rounded-none">
            <h3 className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest italic">{t.manufacturing.resource_tuning}</h3>
            <div className="space-y-5">
              <ResourceItem name="Line #4 (Optima Precision)" usage={92} />
              <ResourceItem name="Work Center B (QC Node)" usage={45} />
              <ResourceItem name="Line #1 (Main Core)" usage={78} />
            </div>
          </Card>

          <div className="bg-indigo-600/10 border border-indigo-500/20 p-6 space-y-4 rounded-none h-full min-h-[120px] flex flex-col justify-center">
            <div className="flex items-center gap-2 text-indigo-400">
              <Zap className="w-3 h-3 fill-indigo-400" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Predictive Maintenance Node</span>
            </div>
            <p className="text-[11px] text-slate-400 italic leading-relaxed">
              "Line #2 motor temperature trending +12°C. Probable cooling fail. Auto-scheduling maintenance window for 22:00."
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function MaintCard({ title, value, trend }: any) {
  return (
    <Card className="glass-card rounded-none border-none group hover:bg-accent/10 transition-colors">
      <CardContent className="p-5">
        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{title}</p>
        <h3 className="text-xl font-light text-foreground mt-2 font-mono tracking-tighter">{value}</h3>
        <p className="text-[9px] font-bold mt-1 uppercase font-mono tracking-tight text-indigo-400/70 italic">{trend}</p>
      </CardContent>
    </Card>
  );
}

function ResourceItem({ name, usage }: { name: string; usage: number }) {
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between text-xs font-medium">
        <span className="text-muted-foreground">{name}</span>
        <span className="text-foreground">{usage}%</span>
      </div>
      <div className="h-1.5 w-full bg-accent rounded-full overflow-hidden">
        <div 
          className={cn(
            "h-full rounded-full transition-all duration-1000",
            usage > 90 ? "bg-red-500" : usage > 70 ? "bg-amber-500" : "bg-emerald-500"
          )} 
          style={{ width: `${usage}%` }} 
        />
      </div>
    </div>
  );
}
