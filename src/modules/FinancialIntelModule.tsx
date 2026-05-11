import { useState, useEffect } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { 
  BrainCircuit, 
  TrendingUp, 
  ShieldAlert, 
  Zap, 
  BarChart3, 
  PieChart as PieIcon, 
  Search, 
  ArrowUpRight, 
  ArrowDownRight,
  Target,
  Globe,
  Lock,
  Cpu,
  Fingerprint,
  Layers,
  History,
  PlayCircle
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as RechartsTooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  PieChart,
  Pie
} from 'recharts';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'motion/react';

const roiData = [
  { month: 'Jan', current: 12.5, predicted: 12.8 },
  { month: 'Feb', current: 13.2, predicted: 13.5 },
  { month: 'Mar', current: 11.8, predicted: 12.4 },
  { month: 'Apr', current: 14.5, predicted: 15.2 },
  { month: 'May', current: 15.8, predicted: 16.5 },
  { month: 'Jun', predicted: 17.8 },
  { month: 'Jul', predicted: 18.5 },
];

const exposureData = [
  { name: 'Market', value: 35, color: '#4f46e5' },
  { name: 'Credit', value: 25, color: '#ec4899' },
  { name: 'Operational', value: 20, color: '#f59e0b' },
  { name: 'Compliance', value: 15, color: '#10b981' },
  { name: 'Fraud', value: 5, color: '#ef4444' },
];

const auditTrail = [
  { id: 1, time: '2 mins ago', agent: 'Neural-Audit-1', event: 'Pattern Match: Split-Payment Fraud Attempt', confidence: '99.8%', action: 'BLOCKED' },
  { id: 2, time: '15 mins ago', agent: 'ROI-Optimus', event: 'Capital Allocation Shift: Line #4 to #12', gain: '+2.4%', action: 'RE-ALLOCATED' },
  { id: 3, time: '1 hr ago', agent: 'Tax-Vision', event: 'Reg-Shift Detection: Singapore 15% bracket change', action: 'HEDGED' },
];

export function FinancialIntelModule() {
  const { t, language } = useLanguage();
  const [activeLayer, setActiveLayer] = useState<number>(1);

  return (
    <div className="space-y-8 animate-in fade-in zoom-in-95 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-4 mb-2">
            <div className="p-3 bg-indigo-600 rounded-2xl shadow-[0_0_30px_rgba(79,70,229,0.4)] animate-float">
              <BrainCircuit className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-4xl font-display font-bold tracking-tighter text-white uppercase italic leading-none">{t.finance_intel.title}</h1>
              <div className="flex items-center gap-3 mt-2 text-[10px] font-bold text-indigo-400 uppercase tracking-[0.3em] pl-0.5 italic opacity-80">
                <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(99,102,241,1)]" />
                Neural Finance Engine v9.4 // System Optimal
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-white/5 p-1.5 rounded-2xl border border-white/10 backdrop-blur-xl shadow-inner">
          <Button 
            variant={activeLayer === 1 ? "default" : "ghost"} 
            size="sm" 
            onClick={() => setActiveLayer(1)}
            className={cn(
              "text-[10px] font-bold uppercase tracking-widest h-9 px-6 rounded-xl transition-all", 
              activeLayer === 1 ? "bg-indigo-600 shadow-[0_0_20px_rgba(79,70,229,0.4)] text-white" : "text-white/40 hover:text-white"
            )}
          >
            Real-time Matrix
          </Button>
          <Button 
            variant={activeLayer === 2 ? "default" : "ghost"} 
            size="sm" 
            onClick={() => setActiveLayer(2)}
            className={cn(
              "text-[10px] font-bold uppercase tracking-widest h-9 px-6 rounded-xl transition-all", 
              activeLayer === 2 ? "bg-indigo-600 shadow-[0_0_20px_rgba(79,70,229,0.4)] text-white" : "text-white/40 hover:text-white"
            )}
          >
            Simulation Node
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* ROI Engine */}
        <Card className="lg:col-span-2 glass-card rounded-3xl border-none p-8 overflow-hidden relative group">
          <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity duration-500">
            <TrendingUp className="w-48 h-48 -rotate-12" />
          </div>
          <div className="flex items-center justify-between mb-10 relative z-10">
            <div className="space-y-1">
              <CardTitle className="text-sm font-bold uppercase tracking-[0.3em] text-indigo-400 italic">{t.finance_intel.roi_engine}</CardTitle>
              <CardDescription className="text-[11px] text-white/40 uppercase tracking-widest font-mono italic">Predictive yields vs Capital allocation drift</CardDescription>
            </div>
            <div className="flex flex-col items-end gap-1">
              <Badge variant="outline" className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20 font-mono text-[10px] uppercase tracking-widest h-6 px-3 rounded-full">
                Target: 18.2%
              </Badge>
              <span className="text-[9px] text-emerald-400/60 font-mono uppercase tracking-tighter">Confidence: 94.2%</span>
            </div>
          </div>

          <div className="h-[300px] w-full relative z-10">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={roiData}>
                <defs>
                  <linearGradient id="colorROI" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ec4899" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#ec4899" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                <XAxis 
                  dataKey="month" 
                  stroke="#ffffff10" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false}
                  tick={{ fill: 'rgba(255,255,255,0.3)', fontWeight: 'bold' }}
                />
                <YAxis 
                  stroke="#ffffff10" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false}
                  tickFormatter={(value) => `${value}%`}
                  tick={{ fill: 'rgba(255,255,255,0.3)', fontWeight: 'bold' }}
                />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', backdropFilter: 'blur(10px)', color: 'white' }}
                  itemStyle={{ color: 'white', fontSize: '11px', textTransform: 'uppercase', fontWeight: 'bold' }}
                  labelStyle={{ color: 'rgba(255,255,255,0.5)', fontSize: '10px', marginBottom: '4px', textTransform: 'uppercase' }}
                />
                <Area type="monotone" dataKey="current" stroke="#6366f1" fillOpacity={1} fill="url(#colorROI)" strokeWidth={4} animationDuration={2000} />
                <Area type="monotone" dataKey="predicted" stroke="#ec4899" fillOpacity={1} fill="url(#colorPredicted)" strokeDasharray="8 8" strokeWidth={2} animationDuration={2000} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Risk Exposure */}
        <Card className="glass-card rounded-3xl border-none p-8 flex flex-col h-full relative group overflow-hidden">
          <div className="absolute -top-12 -right-12 w-32 h-32 bg-amber-500/10 rounded-full blur-[60px] group-hover:bg-amber-500/20 transition-all duration-700" />
          <CardTitle className="text-sm font-bold uppercase tracking-[0.3em] text-amber-400 italic mb-10">{t.finance_intel.risk_exposure}</CardTitle>
          <div className="flex-1 flex flex-col items-center justify-center">
            <div className="h-[220px] w-full relative">
               <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                 <div className="flex flex-col items-center">
                   <ShieldAlert className="w-8 h-8 text-amber-400 opacity-20 mb-2" />
                   <span className="text-[10px] font-bold text-white/20 uppercase tracking-[0.2em]">Matrix</span>
                 </div>
               </div>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={exposureData}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={95}
                    paddingAngle={8}
                    dataKey="value"
                    stroke="none"
                  >
                    {exposureData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} opacity={0.8} className="hover:opacity-100 transition-opacity cursor-pointer" />
                    ))}
                  </Pie>
                  <RechartsTooltip 
                    contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', backdropFilter: 'blur(10px)' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-x-8 gap-y-4 w-full mt-10">
              {exposureData.map((item) => (
                <div key={item.name} className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full shadow-[0_0_10px_rgba(0,0,0,0.5)]" style={{ backgroundColor: item.color }} />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">{item.name}</span>
                  <span className="text-[10px] font-mono ml-auto text-white">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Fraud Neural Net Status */}
        <Card className="glass-card rounded-3xl border-none p-8 overflow-hidden group relative">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-red-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="flex items-center gap-4 mb-8">
            <div className="p-2.5 bg-red-500/10 rounded-xl relative">
              <Fingerprint className="w-6 h-6 text-red-500 animate-pulse" />
              <div className="absolute inset-0 bg-red-500/20 rounded-xl animate-ping opacity-20" />
            </div>
            <h3 className="text-sm font-bold uppercase tracking-[0.3em] text-red-500 italic">{t.finance_intel.fraud_neural}</h3>
          </div>
          <div className="space-y-8">
            <div className="p-5 bg-white/5 border border-white/10 rounded-2xl relative overflow-hidden backdrop-blur-md">
              <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 to-transparent pointer-events-none" />
              <div className="flex items-center justify-between mb-3 relative z-10">
                <span className="text-[11px] font-bold text-red-100 uppercase tracking-[0.2em]">Active Scanning</span>
                <span className="text-[10px] font-mono text-red-400 font-bold">99.9% SHIELD</span>
              </div>
              <Progress value={99.9} className="h-1.5 bg-white/5" indicatorClassName="bg-gradient-to-r from-red-600 to-red-400" />
            </div>
            
            <div className="space-y-4">
              {auditTrail.filter(l => l.action === 'BLOCKED').map(log => (
                <div key={log.id} className="flex gap-4 py-4 border-t border-white/5 animate-in slide-in-from-right duration-500 group/item">
                  <div className="p-1.5 rounded-lg bg-red-500/10 text-red-500 italic font-mono text-[9px] h-fit font-bold border border-red-500/10 group-hover/item:bg-red-500/20 transition-colors">EVENT</div>
                  <div>
                    <p className="text-[11px] text-white font-medium italic group-hover/item:text-red-400 transition-colors">"{log.event}"</p>
                    <p className="text-[9px] text-white/30 uppercase tracking-[0.2em] mt-1.5">{log.time} // {log.agent}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Global Tax Vectoring */}
        <Card className="glass-card rounded-3xl border-none p-8 overflow-hidden relative group">
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-indigo-500/10 rounded-full blur-[80px] group-hover:bg-indigo-500/20 transition-all duration-700" />
          <div className="flex items-center gap-4 mb-8">
            <div className="p-2.5 bg-indigo-500/10 rounded-xl">
              <Globe className="w-6 h-6 text-indigo-400 animate-spin-slow" />
            </div>
            <h3 className="text-sm font-bold uppercase tracking-[0.3em] text-indigo-400 italic">{t.finance_intel.tax_vector}</h3>
          </div>
          <div className="grid grid-cols-2 gap-4 relative z-10">
            <div className="p-4 bg-white/5 border border-white/10 rounded-2xl space-y-1.5 backdrop-blur-md hover:bg-white/10 transition-colors">
              <p className="text-[9px] font-bold uppercase tracking-widest text-indigo-400/60">Compliance Drift</p>
              <p className="text-sm font-mono text-emerald-400 font-bold">0.02%</p>
            </div>
            <div className="p-4 bg-white/5 border border-white/10 rounded-2xl space-y-1.5 backdrop-blur-md hover:bg-white/10 transition-colors">
              <p className="text-[9px] font-bold uppercase tracking-widest text-indigo-400/60">Optimization</p>
              <p className="text-sm font-mono text-indigo-400 font-bold">Stable</p>
            </div>
          </div>
          <div className="mt-10 space-y-5 relative z-10">
            <p className="text-xs text-white/50 italic leading-relaxed font-medium">
              "Tax-Vision AI mapping global treaty shifts in 142 jurisdictions. Recommendation: Relocate Node-B server billing to Tokyo entity prior to Q4."
            </p>
            <div className="flex gap-3">
              <Button size="sm" className="bg-indigo-600 hover:bg-indigo-500 text-[10px] font-bold uppercase tracking-[0.2em] h-10 px-6 rounded-xl shadow-[0_0_20px_rgba(79,70,229,0.3)] transition-all transform hover:scale-105">Execute Shift</Button>
              <Button size="sm" variant="ghost" className="text-[10px] font-bold uppercase tracking-[0.2em] h-10 px-6 text-white/40 hover:text-white hover:bg-white/5 rounded-xl">Full Report</Button>
            </div>
          </div>
        </Card>

        {/* Budget Optimization */}
        <Card className="glass-card rounded-3xl border-none p-8 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-10 transition-opacity duration-700">
            <Cpu className="w-32 h-32 text-emerald-500 scale-150 rotate-12" />
          </div>
          <div className="flex items-center gap-4 mb-8">
            <div className="p-2.5 bg-emerald-500/10 rounded-xl">
              <Cpu className="w-6 h-6 text-emerald-400" />
            </div>
            <h3 className="text-sm font-bold uppercase tracking-[0.3em] text-emerald-500 italic">{t.finance_intel.budget_opt}</h3>
          </div>
          <div className="space-y-8 relative z-10">
            <div>
              <div className="flex justify-between text-[11px] font-bold uppercase tracking-widest text-white/40 mb-3 italic">
                <span>Budget Utilization</span>
                <span className="text-emerald-400 font-mono">84.2%</span>
              </div>
              <Progress value={84.2} className="h-1.5 bg-white/5" indicatorClassName="bg-gradient-to-r from-indigo-600 to-indigo-400 shadow-[0_0_10px_rgba(99,102,241,0.5)]" />
            </div>
            <div className="p-6 bg-indigo-500/5 border border-indigo-500/20 rounded-2xl relative overflow-hidden backdrop-blur-xl group/hero">
               <div className="absolute -top-10 -left-10 w-24 h-24 bg-indigo-500/10 rounded-full blur-[40px] group-hover/hero:bg-indigo-500/20 transition-all" />
               <Zap className="absolute top-0 right-0 p-4 opacity-10 w-16 h-16 text-indigo-400" />
               <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-indigo-400 mb-2 italic">AI Recommendation</p>
               <p className="text-xs text-white/60 italic leading-relaxed font-medium">Sweep $42k from Idle Marketing Nodes to Operation Alpha for 12% yield boost.</p>
               <Button size="sm" className="mt-6 bg-white/10 hover:bg-white/20 text-white text-[10px] font-bold uppercase tracking-[0.2em] h-10 px-6 rounded-xl border border-white/10 transition-all">Instant Rebalance</Button>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pt-8 mt-4 border-t border-white/5 relative z-10">
        <FinanceMetric label={t.finance_intel.liquidity_ratio} value="1.42" trend="up" />
        <FinanceMetric label="Capital Velocity" value="0.85/d" trend="neutral" />
        <FinanceMetric label="Anomaly Suppression" value="Blocked 12" trend="up" />
        <FinanceMetric label="Strategic Reserve" value="$4.2M" trend="neutral" />
      </div>
    </div>
  );
}

function FinanceMetric({ label, value, trend }: { label: string; value: string; trend: 'up' | 'down' | 'neutral' }) {
  return (
    <motion.div 
      whileHover={{ scale: 1.05, y: -5 }}
      className="flex items-center gap-4 group p-5 bg-white/5 rounded-3xl border border-white/5 hover:bg-white/10 hover:border-white/20 transition-all cursor-default backdrop-blur-lg"
    >
      <div className="p-3 bg-white/5 rounded-2xl group-hover:bg-indigo-500/20 transition-all shadow-inner">
        <History className="w-5 h-5 text-indigo-400/40 group-hover:text-indigo-400 transition-colors" />
      </div>
      <div>
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30 mb-1 group-hover:text-indigo-400/60 transition-colors italic">{label}</p>
        <div className="flex items-center gap-3">
          <p className="text-lg font-mono font-bold text-white group-hover:scale-110 transition-transform origin-left">{value}</p>
          {trend === 'up' && <ArrowUpRight className="w-4 h-4 text-emerald-500 animate-bounce" />}
          {trend === 'neutral' && <div className="w-1.5 h-1.5 bg-indigo-500/40 rounded-full" />}
        </div>
      </div>
    </motion.div>
  );
}
