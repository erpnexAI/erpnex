import { useLanguage } from '@/lib/LanguageContext';
import { 
  TrendingUp, 
  AlertCircle, 
  Package, 
  Factory, 
  Users, 
  ArrowUpRight, 
  ArrowDownRight 
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Line, 
  LineChart, 
  ResponsiveContainer, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid 
} from 'recharts';
import { cn } from '@/lib/utils';

const data = [
  { name: 'Mon', value: 400 },
  { name: 'Tue', value: 300 },
  { name: 'Wed', value: 600 },
  { name: 'Thu', value: 800 },
  { name: 'Fri', value: 500 },
  { name: 'Sat', value: 900 },
  { name: 'Sun', value: 700 },
];

export function Dashboard() {
  const { t, language } = useLanguage();

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-light tracking-tight text-foreground font-mono uppercase">{t.dashboard.title}</h1>
          <div className="flex items-center gap-3 mt-2">
            <div className="flex items-center gap-1.5 bg-indigo-500/10 text-indigo-400 px-2 py-0.5 rounded border border-indigo-500/20 text-[9px] font-bold tracking-widest uppercase">
              <TrendingUp className="w-2.5 h-2.5" />
              Executive AI: Active
            </div>
            <div className="flex gap-4 text-[10px] font-bold text-muted-foreground tracking-[0.2em] uppercase">
              <span className="text-indigo-400">{t.dashboard.layer}</span>
              <span className="opacity-40 tracking-widest italic">{t.dashboard.scanning}</span>
            </div>
          </div>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="border-border bg-accent/50 text-foreground hover:bg-accent text-xs font-bold uppercase tracking-widest px-6 h-10">
            {t.dashboard.audit_log}
          </Button>
          <Button className="bg-indigo-600 text-white hover:bg-indigo-500 text-xs font-bold uppercase tracking-widest shadow-[0_0_20px_rgba(79,70,229,0.2)] px-6 h-10">
            {t.dashboard.system_scan}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title={t.dashboard.revenue} 
          value="$1.2M" 
          change="+12.5%" 
          trend="up" 
          icon={TrendingUp} 
        />
        <StatCard 
          title={t.dashboard.production} 
          value="24" 
          change="-2" 
          trend="down" 
          icon={Factory} 
        />
        <StatCard 
          title={t.dashboard.inventory_alerts} 
          value="8" 
          change={language === 'id' ? "Kritis" : "Critical"} 
          trend="danger" 
          icon={Package} 
        />
        <StatCard 
          title={t.dashboard.headcount} 
          value="156" 
          change="+4" 
          trend="up" 
          icon={Users} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[400px]">
        <Card className="lg:col-span-2 glass-card rounded-none border-none relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500/50 group-hover:bg-indigo-500 transition-colors" />
          <div className="absolute inset-0 indigo-gradient pointer-events-none" />
          <CardHeader>
            <CardTitle className="text-[10px] font-bold text-indigo-400 uppercase tracking-[0.3em]">
              {language === 'id' ? "Indeks Proyeksi Efisiensi" : "Efficiency Projection Index"}
            </CardTitle>
          </CardHeader>
          <CardContent className="h-[280px] pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.03)" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#475569', fontSize: 10, fontWeight: 'bold' }} 
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#475569', fontSize: 10, fontWeight: 'bold' }} 
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderRadius: '4px', border: '1px solid rgba(255,255,255,0.1)', boxShadow: 'none' }}
                  itemStyle={{ fontSize: '10px', color: '#fff' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#4f46e5" 
                  strokeWidth={2} 
                  dot={{ r: 3, fill: '#4f46e5', strokeWidth: 0 }} 
                  activeDot={{ r: 5, fill: '#fff', stroke: '#4f46e5', strokeWidth: 2 }} 
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="glass-card rounded-none border-none relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-1 h-full bg-amber-500/50 group-hover:bg-amber-500 transition-colors" />
          <CardHeader>
            <CardTitle className="text-[10px] font-bold text-amber-400 uppercase tracking-[0.3em]">{t.dashboard.ai_insight}</CardTitle>
            <CardDescription className="text-[9px] font-mono text-muted-foreground uppercase">{t.dashboard.certainty}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <InsightItem 
              type="warning" 
              text={language === 'id' 
                ? "Thermal Press Unit 07: pelumasan preventif diperlukan dalam 4.2 jam." 
                : "Thermal Press Unit 07: preventative lubrication required within 4.2 hours."} 
            />
            <InsightItem 
              type="success" 
              text={language === 'id'
                ? "Lini produksi #4 yang dioptimalkan telah mencapai puncak indeks efisiensi +18.2%."
                : "Optimized production line #4 has reached peak efficiency index +18.2%."} 
            />
            <InsightItem 
              type="info" 
              text={language === 'id'
                ? "Penggunaan energi diprediksi melonjak besok. Sarankan penjadwalan ulang tugas."
                : "Energy usage predicted to spike tomorrow. Suggest task rescheduling."} 
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function StatCard({ title, value, change, trend, icon: Icon }: any) {
  return (
    <Card className="glass-card rounded-none border-none group hover:bg-accent/10 transition-all cursor-default">
      <CardContent className="pt-6 relative">
        <div className="flex items-center justify-between">
          <div className="p-2.5 bg-accent/30 rounded border border-border group-hover:border-indigo-500/30 group-hover:bg-indigo-600/10 transition-all">
            <Icon className="w-4 h-4 text-muted-foreground group-hover:text-indigo-400" />
          </div>
          <div className={cn(
            "text-[10px] font-bold font-mono tracking-tighter px-2 py-1 rounded",
            trend === 'up' ? "text-emerald-500 bg-emerald-500/10" : trend === 'danger' ? "text-red-500 bg-red-500/10" : "text-muted-foreground bg-accent/30"
          )}>
            {change}
          </div>
        </div>
        <div className="mt-5">
          <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em]">{title}</p>
          <h3 className="text-2xl font-light tracking-widest text-foreground mt-1 font-mono">{value}</h3>
        </div>
      </CardContent>
    </Card>
  );
}

function InsightItem({ type, text }: { type: 'warning' | 'success' | 'info'; text: string }) {
  const styles = {
    warning: "border-amber-500/20 bg-amber-500/10 text-amber-600 dark:text-amber-200",
    success: "border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-200",
    info: "border-indigo-500/20 bg-indigo-500/10 text-indigo-600 dark:text-indigo-200",
  };

  return (
    <div className={cn("p-4 rounded border flex gap-3 text-[11px] font-medium leading-relaxed italic", styles[type])}>
      <div className="shrink-0 pt-0.5">
        <AlertCircle className="w-3 h-3 opacity-60" />
      </div>
      <p>{text}</p>
    </div>
  );
}
