import { 
  Wrench, 
  AlertTriangle, 
  History, 
  FastForward, 
  Activity, 
  Settings 
} from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const maintenanceLog = [
  { id: 'MT-042', machine: 'Bystronic Laser Cutter', task: 'Lens Calibration', priority: 'high', status: 'pending', date: '2026-05-11' },
  { id: 'MT-039', machine: 'Fanuc Assembly Robot #4', task: 'Joint Lubrication', priority: 'medium', status: 'completed', date: '2026-05-09' },
  { id: 'MT-038', machine: 'Thermal Press (Unit 07)', task: 'Hydraulic Seal Check', priority: 'critical', status: 'scheduled', date: '2026-05-10' },
];

export function MaintenanceModule() {
  const { t, language } = useLanguage();

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-light tracking-tight font-mono uppercase text-foreground italic">{t.maintenance.title}</h1>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2 border-border bg-accent text-foreground hover:bg-accent/80 text-xs font-bold uppercase tracking-wider">
            <Activity className="w-4 h-4" />
            {t.maintenance.sensor_health}
          </Button>
          <Button className="bg-indigo-600 text-white gap-2 text-xs font-bold uppercase tracking-wider shadow-[0_0_15px_rgba(79,70,229,0.2)]">
            <Wrench className="w-4 h-4" />
            {t.maintenance.new_ticket}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <MaintCard title={t.maintenance.mttf} value="482 hrs" trend={language === 'id' ? "-2% (Mengoptimalkan)" : "-2% (Optimizing)"} />
        <MaintCard title={t.maintenance.critical_spare} value="94%" trend={language === 'id' ? "Optimal" : "Optimal"} />
        <MaintCard title={t.maintenance.active_tickets} value="12" trend={language === 'id' ? "3 Kritis" : "3 Critical"} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 glass-card rounded-none border-none">
          <CardHeader className="flex flex-row items-center justify-between bg-accent/20 border-b border-border">
            <CardTitle className="text-[10px] font-bold text-indigo-400 uppercase tracking-[0.2em]">{t.maintenance.scheduled_service}</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-accent/10">
                <TableRow className="hover:bg-transparent border-border">
                  <TableHead className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Asset_ID</TableHead>
                  <TableHead className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                    {language === 'id' ? "Tugas Pemeliharaan" : "Maintenance Task"}
                  </TableHead>
                  <TableHead className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground text-center">Status</TableHead>
                  <TableHead className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground text-right">
                    {language === 'id' ? "Tanggal Target" : "Target Date"}
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {maintenanceLog.map((log) => (
                  <TableRow key={log.id} className="group border-border hover:bg-accent/5 transition-colors">
                    <TableCell>
                      <div className="text-foreground text-xs font-medium">{log.machine}</div>
                      <div className="text-[9px] font-mono text-muted-foreground mt-0.5 uppercase tracking-tighter italic">{log.id}</div>
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground font-medium italic">{log.task}</TableCell>
                    <TableCell className="text-center">
                      <Badge className={cn(
                        "text-[9px] uppercase tracking-tighter px-1.5 py-0.5 border-none font-bold",
                        log.priority === 'critical' ? "bg-red-500/20 text-red-500" : log.priority === 'high' ? "bg-amber-500/20 text-amber-500" : "bg-indigo-500/20 text-indigo-500"
                      )}>
                        {log.priority}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right font-mono text-[10px] text-muted-foreground">{log.date}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <div className="bg-card border border-border p-6 space-y-4 rounded-none relative overflow-hidden group shadow-sm transition-colors duration-300">
            <div className="absolute top-0 left-0 w-1 h-full bg-red-500" />
            <div className="flex items-center gap-2 text-[10px] font-bold text-red-500 uppercase tracking-widest">
              <AlertTriangle className="w-3 h-3" />
              PdM Prediction Node
            </div>
            <div className="space-y-4 pt-2">
              <p className="text-xs text-muted-foreground leading-relaxed italic">
                {language === 'id' 
                  ? <><span className="text-foreground">Getaran anomali</span> terdeteksi di Conveyor Line B. Probabilitas kegagalan bantalan motor: <span className="text-red-500 font-bold">92%</span> dalam 48 jam.</>
                  : <>"Anomalous vibration detected in <span className="text-foreground">Conveyor Line B</span>. Probability of motor bearing failure: <span className="text-red-500 font-bold">92%</span> within 48 hours."</>
                }
              </p>
              <Button size="sm" className="w-full bg-red-600 hover:bg-red-500 text-[10px] font-bold uppercase tracking-widest h-8 rounded-none text-white">
                {language === 'id' ? "Pengiriman Darurat" : "Emergency Dispatch"}
              </Button>
            </div>
          </div>

          <div className="bg-indigo-500/10 border border-indigo-500/20 p-6 space-y-4 rounded-none transition-colors duration-300">
            <h3 className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest transition-colors">
              {language === 'id' ? "Metrik Efisiensi" : "Efficiency Metrics"}
            </h3>
            <div className="space-y-4">
              <MetricItem label={language === 'id' ? "Rasio Preventif/Reaktif" : "Preventative/Reactive Ratio"} value="4.2:1" />
              <MetricItem label={language === 'id' ? "Kehilangan Dampak OEE" : "OEE Impact Loss"} value="0.2%" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MaintCard({ title, value, trend }: any) {
  return (
    <Card className="glass-card rounded-none border-none relative overflow-hidden group hover:bg-accent/10 transition-colors">
      <CardContent className="pt-6">
        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em]">{title}</p>
        <h3 className="text-2xl font-light tracking-widest text-foreground mt-1 font-mono">{value}</h3>
        <p className="text-[9px] text-indigo-500 mt-2 uppercase font-bold tracking-widest font-mono italic">{trend}</p>
      </CardContent>
    </Card>
  );
}

function MetricItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-end border-b border-border pb-2">
      <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">{label}</span>
      <span className="text-sm font-bold text-foreground font-mono">{value}</span>
    </div>
  );
}
