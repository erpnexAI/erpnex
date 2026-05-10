import { useLanguage } from '@/lib/LanguageContext';
import { 
  Building2, 
  Users, 
  MapPin, 
  ArrowUpRight, 
  Clock, 
  Star, 
  ClipboardCheck, 
  Zap,
  TrendingDown,
  Globe,
  Plus
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { cn } from '@/lib/utils';

const suppliers = [
  { id: 'V-001', name: 'Aether Global Foundry', region: 'Taiwan', rating: 4.8, risk: 'Low', status: 'Platinum', leadTime: '12 Days' },
  { id: 'V-002', name: 'Nova Dynamics Logistics', region: 'Germany', rating: 3.9, risk: 'Medium', status: 'Silver', leadTime: '45 Days' },
  { id: 'V-003', name: 'Solo Micro-Parts Ltd', region: 'Indonesia', rating: 4.5, risk: 'Low', status: 'Gold', leadTime: '5 Days' },
];

export function SCMModule() {
  const { t, language } = useLanguage();

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-light tracking-tighter text-foreground font-mono uppercase italic leading-none">
            {t.scm.title}
          </h1>
          <div className="flex items-center gap-3 mt-3">
            <Badge variant="outline" className="bg-amber-500/5 text-amber-500 border-amber-500/20 font-mono text-[9px] uppercase tracking-widest h-5">
              <Zap className="w-2.5 h-2.5 mr-1" />
              SCM Agent: Analyzing Delays
            </Badge>
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em]">{t.scm.network_ops}</p>
          </div>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="gap-2 border-border bg-accent text-foreground hover:bg-accent/80 text-xs font-bold uppercase tracking-wider">
            <Globe className="w-4 h-4" />
            {t.scm.analytics}
          </Button>
          <Button className="bg-indigo-600 text-white gap-2 text-xs font-bold uppercase tracking-wider">
            <Plus className="w-4 h-4" />
            {t.scm.onboard}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <SCMMetric title={t.scm.active_vendors} value="142" trend="+3 New" />
        <SCMMetric title={t.scm.avg_lead_time} value="18.2 Days" trend="-2.1 Days (AI-Opt)" />
        <SCMMetric title={t.scm.po_fulfillment} value="98.4%" trend={t.scm.optimal} />
        <SCMMetric title={t.scm.risk_index} value="0.12" trend="Minimal" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 border-none bg-card/40 rounded-none shadow-xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-indigo-600" />
          <CardHeader className="bg-accent/10 border-b border-border">
            <CardTitle className="text-[11px] font-bold text-indigo-400 uppercase tracking-widest">{t.scm.supplier_matrix}</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-accent/5">
                <TableRow className="border-border">
                  <TableHead className="text-[10px] font-bold uppercase tracking-widest px-8">{t.scm.vendor_node}</TableHead>
                  <TableHead className="text-[10px] font-bold uppercase tracking-widest">{t.scm.strategic_value}</TableHead>
                  <TableHead className="text-[10px] font-bold uppercase tracking-widest text-center">Score</TableHead>
                  <TableHead className="text-[10px] font-bold uppercase tracking-widest text-center">{t.scm.risk_index}</TableHead>
                  <TableHead className="text-[10px] font-bold uppercase tracking-widest text-right px-8">{t.scm.lead_time}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {suppliers.map((sup) => (
                  <TableRow key={sup.id} className="group border-border hover:bg-accent/5 h-16">
                    <TableCell className="px-8">
                      <div className="text-xs font-bold text-foreground">{sup.name}</div>
                      <div className="text-[9px] font-mono text-muted-foreground uppercase italic opacity-50">{sup.id} — {sup.status}</div>
                    </TableCell>
                    <TableCell className="text-[10px] font-bold text-slate-400 uppercase">{sup.region}</TableCell>
                    <TableCell className="text-center">
                      <div className="flex items-center justify-center gap-1 text-xs font-bold font-mono text-indigo-400">
                        <Star className="w-3 h-3 fill-indigo-500" /> {sup.rating}
                      </div>
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge className={cn(
                        "text-[9px] uppercase tracking-tighter border-none font-bold",
                        sup.risk === 'Low' ? "bg-emerald-500/10 text-emerald-500" : "bg-amber-500/10 text-amber-500"
                      )}>
                        {sup.risk}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right px-8 font-mono text-xs text-slate-500">{sup.leadTime}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* AI Strategic Sourcing Agent */}
        <div className="space-y-6">
          <div className="p-6 bg-indigo-600/10 border border-indigo-500/20 rounded-none relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5">
              <Zap className="w-24 h-24 text-white" />
            </div>
            <h3 className="text-[11px] font-bold text-indigo-400 uppercase tracking-widest mb-4">{t.scm.ai_recommendation}</h3>
            <div className="space-y-4">
              <div className="p-3 bg-indigo-600/5 border border-indigo-500/20 italic text-[11px] text-slate-300 leading-relaxed">
                {language === 'id' ? (
                  <>Ditemukan pemasok alternatif untuk <span className="text-white">Mikroprosesor</span> di Segmen Indonesia. Pengurangan waktu tunggu: <span className="text-emerald-500 font-bold">7 hari</span>. Potensi kenaikan skor ESG: <span className="text-indigo-400 font-bold">+12%</span>.</>
                ) : (
                  <>"Found alternative supplier for <span className="text-white">Microprocessors</span> in Indonesia Segment. Lead time reduction: <span className="text-emerald-500 font-bold">7 days</span>. Potential ESG Score increase: <span className="text-indigo-400 font-bold">+12%</span>."</>
                )}
              </div>
              <Button size="sm" className="w-full bg-indigo-600 text-[10px] font-bold uppercase tracking-widest h-8 rounded-none">{t.scm.onboard}</Button>
            </div>
          </div>

          <div className="p-6 bg-card/40 border border-border rounded-none space-y-4">
            <h3 className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{t.scm.stability}</h3>
            <div className="space-y-4">
              <StabilityItem label={t.scm.diversify} status={t.scm.optimal} score={88} />
              <StabilityItem label={t.scm.lead_time} status={language === 'id' ? "Kritis di EU" : "Critical in EU"} score={34} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SCMMetric({ title, value, trend }: any) {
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

function StabilityItem({ label, status, score }: any) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-end">
        <div>
          <p className="text-[9px] text-muted-foreground uppercase font-bold tracking-tight">{label}</p>
          <p className={cn("text-[9px] font-bold mt-0.5", score < 50 ? "text-red-500" : "text-emerald-500")}>STATUS: {status}</p>
        </div>
        <span className="text-xs font-bold font-mono text-foreground">{score}%</span>
      </div>
      <div className="h-1 w-full bg-accent relative overflow-hidden">
        <div className={cn("h-full transition-all duration-1000", score < 50 ? "bg-red-500" : "bg-indigo-500")} style={{ width: `${score}%` }} />
      </div>
    </div>
  );
}
