import { useLanguage } from '@/lib/LanguageContext';
import { 
  Dna, 
  Play, 
  Activity, 
  Zap, 
  RefreshCcw, 
  AlertTriangle,
  Layers,
  ArrowRight
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import { toast } from 'sonner';

export function DigitalTwinModule() {
  const [isSimulating, setIsSimulating] = useState(false);
  const { t, language } = useLanguage();

  const startSimulation = () => {
    setIsSimulating(true);
    const msg = language === 'id' 
      ? "NEXUS AI: Memulai Simulasi Digital Twin Monte Carlo..." 
      : "NEXUS AI: Initiating Digital Twin Monte Carlo Simulation...";
    const desc = language === 'id' 
      ? "Menjalankan 10.000 skenario stres rantai pasok." 
      : "Running 10,000 supply chain stress scenarios.";
    
    toast.info(msg, { description: desc });
    
    setTimeout(() => {
      setIsSimulating(false);
      const successMsg = language === 'id' 
        ? "Simulasi Selesai: Strategi pemesanan ulang optimal teridentifikasi." 
        : "Simulation Complete: Optimal reordering strategy identified.";
      toast.success(successMsg);
    }, 4000);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-light tracking-tighter text-foreground font-mono uppercase italic leading-none">
            {t.digital_twin.title}
          </h1>
          <p className="mt-3 text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em]">{t.digital_twin.predictive_engine}</p>
        </div>
        <Button 
          onClick={startSimulation}
          disabled={isSimulating}
          className="bg-indigo-600 text-white hover:bg-indigo-500 h-11 px-8 text-xs font-bold uppercase tracking-widest shadow-[0_0_40px_rgba(79,70,229,0.4)]"
        >
          {isSimulating ? <RefreshCcw className="w-4 h-4 animate-spin mr-2" /> : <Play className="w-4 h-4 mr-2" />}
          {t.digital_twin.stress_test}
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 border-none bg-card/40 rounded-none shadow-xl relative overflow-hidden flex flex-col items-center justify-center min-h-[500px]">
          <div className="absolute top-0 left-0 w-1 h-full bg-indigo-600" />
          
          {/* Futuristic Simulation Visual Placeholder */}
          <div className="relative w-full h-full flex items-center justify-center">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(79,70,229,0.1)_0%,transparent_70%)] animate-pulse" />
            <div className="relative z-10 space-y-6 text-center">
              <div className="flex justify-center">
                <Dna className={cn("w-32 h-32 text-indigo-500/20", isSimulating && "animate-spin duration-[3000ms]")} />
              </div>
              <div>
                <p className="text-[11px] font-mono font-bold text-indigo-400 uppercase tracking-[0.3em] mb-2">
                  {isSimulating ? t.digital_twin.simulating : t.digital_twin.idle}
                </p>
                <div className="flex items-center gap-3 justify-center">
                  <Badge variant="outline" className="border-indigo-500/20 text-indigo-400/50">W_HOUSE_ALPHA</Badge>
                  <ArrowRight className="w-3 h-3 text-indigo-500/30" />
                  <Badge variant="outline" className="border-indigo-500/20 text-indigo-400">DEMAND_SPIKE_SCENARIO</Badge>
                </div>
              </div>
            </div>
            
            {/* Simulation Grid Data Points */}
            <div className="absolute inset-0 grid grid-cols-20 grid-rows-20 pointer-events-none opacity-20">
              {Array.from({ length: 400 }).map((_, i) => (
                <div key={i} className={cn(
                  "border-[0.5px] border-indigo-500/10",
                  isSimulating && i % 47 === 0 && "bg-indigo-500/20"
                )} />
              ))}
            </div>
          </div>
        </Card>

        <div className="space-y-6">
          <div className="p-6 bg-card/40 border border-border rounded-none space-y-6">
            <h3 className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest border-b border-border pb-3">{t.digital_twin.scenario_tuning}</h3>
            
            <TuningOption label={language === 'id' ? "Deviasi Waktu Tunggu Pemasok" : "Supplier Lead Time Deviation"} value="+12 Days" />
            <TuningOption label={language === 'id' ? "Lonjakan Permintaan Pasar" : "Market Demand Surge"} value="+45%" />
            <TuningOption label={language === 'id' ? "Faktor Gangguan Logistik" : "Logistical Disruption Factor"} value="0.42" />
            <TuningOption label={language === 'id' ? "Cadangan Likuiditas" : "Liquidity Buffer"} value="15%" />
          </div>

          <div className="p-6 bg-indigo-600/10 border border-indigo-500/20 rounded-none space-y-4">
            <div className="flex items-center gap-2 text-indigo-400">
              <Activity className="w-3 h-3" />
              <span className="text-[10px] font-bold uppercase tracking-widest">{t.digital_twin.insights}</span>
            </div>
            <div className="space-y-4">
              <InsightMetric label={language === 'id' ? "Risiko Stok Habis Terprediksi" : "Predicted Stockout Risk"} value="4.2%" trend="Stable" />
              <InsightMetric label={language === 'id' ? "Potensi Optimasi Laba" : "Profit Optimization Potential"} value="+$42k/mo" trend="High" />
            </div>
          </div>

          <div className="p-6 border border-red-500/20 bg-red-500/5 rounded-none space-y-2">
            <div className="flex items-center gap-2 text-red-500">
              <AlertTriangle className="w-3 h-3" />
              <span className="text-[10px] font-bold uppercase tracking-widest">{t.digital_twin.alert_vector}</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed italic">
              {language === 'id' 
                ? "Simulasi berkelanjutan menunjukkan probabilitas 82% penguncian inventaris jika pemasok Tier 2 di segmen Asia Tenggara gagal audit."
                : "Continuous simulation indicates 82% probability of inventory lock-up if Tier 2 suppliers in Southeast segment fail audits."
              }
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TuningOption({ label, value }: any) {
  return (
    <div className="flex justify-between items-center">
      <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-tight">{label}</span>
      <span className="text-xs font-bold font-mono text-indigo-400">{value}</span>
    </div>
  );
}

function InsightMetric({ label, value, trend }: any) {
  return (
    <div className="space-y-1">
      <p className="text-[9px] text-muted-foreground uppercase font-bold tracking-tight">{label}</p>
      <div className="flex items-end justify-between border-b border-white/5 pb-1">
        <span className="text-xl font-light font-mono text-foreground tracking-tighter">{value}</span>
        <Badge className="text-[8px] h-4 uppercase font-bold bg-indigo-600/20 text-indigo-400 border-none">{trend}</Badge>
      </div>
    </div>
  );
}
