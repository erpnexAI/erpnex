import { useState, useEffect } from 'react';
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
import { 
  DollarSign, 
  FileText, 
  Download, 
  Wallet, 
  CreditCard, 
  Landmark, 
  CheckCircle,
  AlertOctagon,
  ShieldAlert,
  TrendingUp,
  BrainCircuit,
  Lock,
  ArrowUpRight,
  ArrowDownRight,
  Search,
  Zap,
  Activity,
  Filter
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as RechartsTooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import { Transaction } from '@/types';

const mockTransactions: Transaction[] = [
  { id: 'TX-5001', date: '2026-05-10', description: 'Raw Aluminum Purchase - V-042', amount: 4500, type: 'credit', account: 'Accounts Payable' },
  { id: 'TX-5002', date: '2026-05-09', description: 'Customer Invoice - Global Tech', amount: 12500, type: 'debit', account: 'Accounts Receivable' },
  { id: 'TX-5003', date: '2026-05-08', description: 'Payroll - May Week 1', amount: 28000, type: 'credit', account: 'Cash' },
  { id: 'TX-5004', date: '2026-05-07', description: 'Cloud Infrastructure - AWS', amount: 3200, type: 'credit', account: 'Cash' },
  { id: 'TX-5005', date: '2026-05-06', description: 'Equipment Leasing - Site Alpha', amount: 15000, type: 'credit', account: 'Accounts Payable' },
];

const forecastData = [
  { day: 'Mon', actual: 142000, forecast: 142000 },
  { day: 'Tue', actual: 145000, forecast: 146000 },
  { day: 'Wed', actual: 138000, forecast: 140000 },
  { day: 'Thu', actual: 142500, forecast: 142500 },
  { day: 'Fri', forecast: 148000 },
  { day: 'Sat', forecast: 155000 },
  { day: 'Sun', forecast: 152000 },
];

const forensicLogs = [
  { id: 1, type: 'Anomaly', score: 0.89, description: 'Duplicate invoice detected for V-042. Value match: 100%. Date match: 2 days.', status: 'blocked' },
  { id: 2, type: 'Compliance', score: 0.95, description: 'Tax residency shift detected for Global Tech. Adjusting PPN vector to 11%.', status: 'adjusted' },
  { id: 3, type: 'Risk', score: 0.72, description: 'High-frequency transaction burst from unverified node IP 192.168.1.45.', status: 'flagged' },
];

export function AccountingModule() {
  const [txs] = useState<Transaction[]>(mockTransactions);
  const { t, language } = useLanguage();
  const [activeTab, setActiveTab] = useState<'ledger' | 'forecast' | 'forensic'>('ledger');

  return (
    <div className="space-y-8 animate-in fade-in zoom-in-95 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-4 mb-2">
            <div className="p-3 bg-indigo-600 rounded-2xl shadow-[0_0_30px_rgba(79,70,229,0.4)] animate-float">
              <Landmark className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-4xl font-display font-bold tracking-tighter text-white uppercase italic leading-none">{t.accounting.title}</h1>
              <div className="flex items-center gap-3 mt-2">
                <Badge variant="outline" className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20 font-mono text-[10px] uppercase tracking-widest h-6 rounded-full px-3">
                  <CheckCircle className="w-3 h-3 mr-1.5" />
                  Finance Agent: Optimal
                </Badge>
                <div className="text-[10px] font-bold text-indigo-400/60 uppercase tracking-[0.2em] pl-1 font-mono italic">
                  Nexus Ledger Matrix v4.2.0 [Synced]
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex gap-3">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button variant="outline" className="gap-2 border-white/10 bg-white/5 text-white/70 hover:text-white hover:bg-white/10 hover:border-indigo-500/50 text-[10px] font-bold uppercase tracking-widest h-11 px-6 rounded-2xl transition-all shadow-inner group/btn">
              <Filter className="w-4 h-4 group-hover/btn:rotate-180 transition-transform duration-500" />
              Query Matrix
            </Button>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button className="bg-indigo-600 hover:bg-indigo-500 text-white gap-2 text-[10px] font-bold uppercase tracking-widest h-11 px-8 rounded-2xl shadow-[0_0_20px_rgba(79,70,229,0.3)] hover:shadow-[0_0_30px_rgba(79,70,229,0.5)] transition-all group/btn2">
              <FileText className="w-4 h-4 group-hover/btn2:animate-bounce" />
              {t.accounting.statement}
            </Button>
          </motion.div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <FinanceCard title={language === 'id' ? "Saldo Kas" : "Cash Balance"} value="$142,500.00" icon={Wallet} trend="+2.4%" color="indigo" />
        <FinanceCard title={t.accounting.outstanding_ar} value="$84,200.00" icon={ArrowUpRight} trend="+12.5%" color="emerald" />
        <FinanceCard title={t.accounting.outstanding_ap} value="$38,900.00" icon={ArrowDownRight} trend="-5.4%" color="amber" />
        <FinanceCard title={t.accounting.tax_strategy} value="Optimized" icon={ShieldAlert} trend="11.2% Eff" color="slate" />
      </div>

      <div className="flex items-center gap-2 p-1.5 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-xl w-fit shadow-inner">
        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
          <Button 
            variant={activeTab === 'ledger' ? 'default' : 'ghost'} 
            size="sm" 
            onClick={() => setActiveTab('ledger')}
            className={cn(
              "text-[10px] font-bold uppercase tracking-[0.2em] h-9 px-6 rounded-xl transition-all relative overflow-hidden", 
              activeTab === 'ledger' ? "bg-indigo-600 text-white shadow-[0_0_25px_rgba(79,70,229,0.4)]" : "text-white/40 hover:text-white hover:bg-white/5"
            )}
          >
            {activeTab === 'ledger' && (
              <motion.div layoutId="tab-glow" className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 via-transparent to-indigo-500/20 animate-pulse" />
            )}
            {t.accounting.ledger}
          </Button>
        </motion.div>
        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
          <Button 
            variant={activeTab === 'forecast' ? 'default' : 'ghost'} 
            size="sm" 
            onClick={() => setActiveTab('forecast')}
            className={cn(
              "text-[10px] font-bold uppercase tracking-[0.2em] h-9 px-6 rounded-xl transition-all relative overflow-hidden", 
              activeTab === 'forecast' ? "bg-indigo-600 text-white shadow-[0_0_25px_rgba(79,70,229,0.4)]" : "text-white/40 hover:text-white hover:bg-white/5"
            )}
          >
            {activeTab === 'forecast' && (
              <motion.div layoutId="tab-glow" className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 via-transparent to-indigo-500/20 animate-pulse" />
            )}
            {t.accounting.cash_flow_forecast}
          </Button>
        </motion.div>
        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
          <Button 
            variant={activeTab === 'forensic' ? 'default' : 'ghost'} 
            size="sm" 
            onClick={() => setActiveTab('forensic')}
            className={cn(
              "text-[10px] font-bold uppercase tracking-[0.2em] h-9 px-6 rounded-xl transition-all relative overflow-hidden", 
              activeTab === 'forensic' ? "bg-indigo-600 text-white shadow-[0_0_25px_rgba(79,70,229,0.4)]" : "text-white/40 hover:text-white hover:bg-white/5"
            )}
          >
            {activeTab === 'forensic' && (
              <motion.div layoutId="tab-glow" className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 via-transparent to-indigo-500/20 animate-pulse" />
            )}
            {t.accounting.forensic_audit}
            <Badge className="ml-2 bg-red-500 text-white border-none h-4 px-1.5 min-w-[16px] flex items-center justify-center text-[8px] animate-pulse">3</Badge>
          </Button>
        </motion.div>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'ledger' && (
          <motion.div
            key="ledger"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            <Card className="glass-card rounded-3xl border-none overflow-hidden relative group">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent group-hover:via-indigo-500/60 transition-all duration-500" />
              <CardHeader className="border-b border-white/5 flex flex-row items-center justify-between p-8">
                <div className="space-y-1">
                  <CardTitle className="text-sm font-bold uppercase tracking-[0.3em] text-indigo-400 italic">Ledger Entry Matrix</CardTitle>
                  <CardDescription className="text-[11px] text-white/30 uppercase tracking-widest font-mono italic">Real-time triple-entry distributed verification</CardDescription>
                </div>
                <div className="relative w-72">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                  <input 
                    placeholder="Query matrix..." 
                    className="w-full bg-white/5 border border-white/10 rounded-2xl pl-11 pr-4 py-3 text-[11px] text-white outline-none focus:border-indigo-500/50 transition-all font-mono"
                  />
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader className="bg-white/5 border-b border-white/5">
                    <TableRow className="hover:bg-transparent border-none">
                      <TableHead className="text-[10px] font-bold uppercase tracking-widest px-8 h-12 w-40 text-white/40 italic">DATE</TableHead>
                      <TableHead className="text-[10px] font-bold uppercase tracking-widest h-12 text-white/40 italic">DESCRIPTION</TableHead>
                      <TableHead className="text-[10px] font-bold uppercase tracking-widest h-12 text-white/40 italic">ACCOUNT</TableHead>
                      <TableHead className="text-[10px] font-bold uppercase tracking-widest h-12 text-white/40 italic">STATUS</TableHead>
                      <TableHead className="text-right text-[10px] font-bold uppercase tracking-widest px-8 h-12 text-white/40 italic">{t.accounting.amount}</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {txs.map((tx) => (
                      <TableRow key={tx.id} className="border-b border-white/5 hover:bg-white/5 group transition-colors cursor-default">
                        <TableCell className="font-mono text-[11px] text-white/30 px-8 py-5 italic">{tx.date}</TableCell>
                        <TableCell className="max-w-[400px]">
                          <div className="flex flex-col gap-1">
                            <span className="text-xs font-medium text-white group-hover:text-indigo-400 transition-colors uppercase tracking-tight">{tx.description}</span>
                            <span className="text-[9px] text-white/20 font-mono italic lowercase tracking-wider">ID: {tx.id} // SEC: SHA-256</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className="text-[9px] font-mono border-white/10 text-white/50 uppercase tracking-widest py-0.5 rounded-md">
                            {tx.account}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                            <span className="text-[10px] uppercase font-bold text-emerald-400 tracking-widest italic">AI-Verified</span>
                          </div>
                        </TableCell>
                        <TableCell className={cn(
                          "text-right font-mono font-bold text-sm px-8",
                          tx.type === 'debit' ? "text-emerald-400" : "text-white group-hover:text-indigo-400 transition-colors"
                        )}>
                          {tx.type === 'debit' ? '+' : '-'}${tx.amount.toLocaleString()}.00
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {activeTab === 'forecast' && (
          <motion.div
            key="forecast"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            <Card className="glass-card rounded-3xl border-none p-8 overflow-hidden group relative">
              <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-10 transition-opacity duration-700">
                <Activity className="w-48 h-48 text-indigo-500 rotate-12" />
              </div>
              <div className="flex items-center justify-between mb-10 relative z-10">
                <div className="space-y-1">
                  <h3 className="text-sm font-bold uppercase tracking-[0.3em] text-indigo-400 italic">{t.accounting.cash_flow_forecast}</h3>
                  <p className="text-[11px] text-white/30 uppercase tracking-widest font-mono italic">Predictive synthesis based on AP/AR vectors & seasonal cycles</p>
                </div>
                <Badge variant="outline" className="bg-indigo-500/10 text-indigo-400 border-indigo-500/20 text-[10px] font-mono h-7 px-4 rounded-full uppercase tracking-widest">MODEL: NEXUS-FIN-v2</Badge>
              </div>
              <div className="h-[350px] w-full relative z-10">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={forecastData}>
                    <defs>
                      <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorForecast" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ec4899" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#ec4899" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                    <XAxis 
                      dataKey="day" 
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
                      tickFormatter={(value) => `$${value/1000}k`}
                      tick={{ fill: 'rgba(255,255,255,0.3)', fontWeight: 'bold' }}
                    />
                    <RechartsTooltip 
                      contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', backdropFilter: 'blur(10px)' }}
                      itemStyle={{ color: 'white', fontSize: '11px', textTransform: 'uppercase', fontStyle: 'italic' }}
                    />
                    <Area type="monotone" dataKey="actual" stroke="#6366f1" fillOpacity={1} fill="url(#colorActual)" strokeWidth={4} animationDuration={2000} />
                    <Area type="monotone" dataKey="forecast" stroke="#ec4899" fillOpacity={1} fill="url(#colorForecast)" strokeDasharray="8 8" strokeWidth={2} animationDuration={2000} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </motion.div>
        )}

        {activeTab === 'forensic' && (
          <motion.div
            key="forensic"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          >
            <div className="lg:col-span-2 space-y-6">
              {forensicLogs.map((log) => (
                <motion.div
                  key={log.id}
                  whileHover={{ scale: 1.01, x: 5 }}
                  className="bg-white/5 border border-white/10 backdrop-blur-md rounded-3xl p-8 relative overflow-hidden group hover:border-red-500/40 transition-all cursor-default"
                >
                  <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                    <ShieldAlert className="w-16 h-16 text-red-500" />
                  </div>
                  <div className="flex items-center gap-4 mb-6">
                    <div className={cn(
                      "p-3 rounded-2xl shadow-inner",
                      log.status === 'blocked' ? "bg-red-500/10 text-red-500" : "bg-amber-500/10 text-amber-500"
                    )}>
                      <AlertOctagon className="w-5 h-5 anim-pulse" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white italic">{log.type} Risk Vector detected</h4>
                      <p className="text-[10px] font-mono text-white/30 uppercase tracking-widest mt-1">Insight certainty: {Math.round(log.score * 100)}% // SHIELD-v9</p>
                    </div>
                  </div>
                  <p className="text-xs text-white/50 leading-relaxed italic border-l-4 border-red-500/30 pl-6 py-2 mb-6 font-medium">
                    "{log.description}"
                  </p>
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className={cn(
                      "text-[10px] uppercase font-mono px-3 py-1 rounded-full border shadow-inner",
                      log.status === 'blocked' ? "text-red-400 bg-red-500/10 border-red-500/20" : "text-amber-400 bg-amber-500/10 border-amber-500/20"
                    )}>
                      {log.status}
                    </Badge>
                    <div className="flex gap-3">
                      <Button size="sm" variant="ghost" className="text-[10px] font-bold uppercase tracking-widest text-white/30 hover:text-white h-9 rounded-xl">Ignore</Button>
                      <Button size="sm" variant="outline" className="text-[10px] font-bold uppercase tracking-widest border-indigo-500/20 text-indigo-400 hover:bg-indigo-500/10 h-9 px-6 rounded-xl transition-all">Review Matrix</Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <Card className="glass-card rounded-3xl border-none p-8 h-fit sticky top-24 self-start relative overflow-hidden group">
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-indigo-500/10 rounded-full blur-[60px] group-hover:bg-indigo-500/20 transition-all duration-700" />
              <div className="flex items-center gap-4 mb-8">
                <div className="p-2.5 bg-indigo-500/10 rounded-xl relative">
                  <BrainCircuit className="w-6 h-6 text-indigo-400" />
                  <div className="absolute inset-0 bg-indigo-500/20 rounded-xl animate-ping opacity-20" />
                </div>
                <h3 className="text-sm font-bold uppercase tracking-[0.3em] text-indigo-400 italic">{t.accounting.compliance}</h3>
              </div>
              <div className="space-y-8 relative z-10">
                <div className="space-y-3">
                  <div className="flex justify-between text-[11px] font-bold uppercase tracking-widest text-white/40 italic">
                    <span>Regulatory Health</span>
                    <span className="text-emerald-400 font-mono">99.8%</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden shadow-inner p-0.5">
                    <motion.div 
                      className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400 rounded-full shadow-[0_0_10px_rgba(52,211,153,0.5)]" 
                      initial={{ width: 0 }}
                      animate={{ width: '99.8%' }}
                      transition={{ delay: 0.5, duration: 1.5, ease: "easeOut" }}
                    />
                  </div>
                </div>
                <p className="text-xs text-white/50 leading-relaxed italic font-medium opacity-80">
                  "Nexus Regulatory Shield is mapping all transactions against GAAS, IFRS, and local DJP requirements. No critical deviations detected in current segment."
                </p>
                <div className="grid grid-cols-1 gap-3">
                  <Button className="w-full bg-white/5 border border-white/10 hover:bg-white/10 text-[10px] font-bold uppercase tracking-widest h-12 rounded-2xl shadow-inner transition-all group/btn">
                    <FileText className="w-4 h-4 mr-2 group-hover/btn:scale-110 transition-transform" />
                    {t.accounting.tax_report}
                  </Button>
                  <Button 
                    onClick={() => {
                        window.dispatchEvent(new CustomEvent('switch-module', { detail: 'finance-intel' }));
                    }}
                    variant="outline" 
                    className="w-full border-indigo-500/30 text-indigo-400 hover:bg-indigo-500/10 hover:border-indigo-400 text-[10px] font-bold uppercase tracking-widest h-12 rounded-2xl transition-all shadow-[0_0_20px_rgba(79,70,229,0.1)] group/btnAi"
                  >
                    <BrainCircuit className="w-4 h-4 mr-3 group-hover/btnAi:animate-pulse" />
                    Deep intelligence analysis
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6 mt-4 border-t border-white/5">
        <MetricItem label="Settlement Latency" value="0.04s" icon={Zap} />
        <MetricItem label="Audit Throughput" value="1.2k tx/s" icon={Activity} />
        <MetricItem label="Ledger Integrity" value="Immutable" icon={Lock} />
      </div>
    </div>
  );
}

function FinanceCard({ title, value, icon: Icon, trend, color }: any) {
  const colors: any = {
    indigo: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20 shadow-[0_0_15px_rgba(99,102,241,0.2)]",
    emerald: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.2)]",
    amber: "text-amber-400 bg-amber-500/10 border-amber-500/20 shadow-[0_0_15px_rgba(245,158,11,0.2)]",
    slate: "text-slate-400 bg-slate-500/10 border-slate-500/20 shadow-[0_0_15px_rgba(100,116,139,0.2)]",
  };

  return (
    <motion.div whileHover={{ y: -8, scale: 1.02 }} transition={{ type: "spring", stiffness: 400, damping: 25 }}>
      <Card className="glass-card rounded-3xl border-none p-8 group hover:bg-white/10 transition-all relative overflow-hidden cursor-default h-full">
        <div className="absolute -bottom-10 -right-10 w-24 h-24 bg-white/5 rounded-full blur-[40px] group-hover:bg-white/10 transition-all duration-700" />
        <div className="flex items-center justify-between mb-6 relative z-10">
          <div className={cn("p-3 rounded-2xl shadow-inner", colors[color])}>
            <Icon className="w-5 h-5" />
          </div>
          <Badge variant="outline" className={cn(
            "text-[11px] font-bold font-mono tracking-tighter h-6 px-3 rounded-full border-none shadow-inner",
            trend.startsWith('+') ? "text-emerald-400 bg-emerald-500/10" : "text-amber-400 bg-amber-500/10"
          )}>
            {trend}
          </Badge>
        </div>
        <div className="relative z-10">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/30 mb-1 group-hover:text-indigo-400/60 transition-colors italic">{title}</p>
          <h3 className="text-2xl font-bold font-mono tracking-tighter text-white group-hover:scale-110 transition-transform origin-left">{value}</h3>
        </div>
      </Card>
    </motion.div>
  );
}

function MetricItem({ label, value, icon: Icon }: any) {
  return (
    <motion.div 
      whileHover={{ scale: 1.05, x: 5 }}
      className="flex items-center gap-4 group cursor-default p-4 bg-white/5 rounded-3xl border border-white/5 hover:bg-white/10 transition-all hover:border-white/10"
    >
      <div className="p-3 bg-white/5 rounded-2xl group-hover:bg-indigo-500/20 transition-all shadow-inner">
        <Icon className="w-5 h-5 text-indigo-400/40 group-hover:text-indigo-400 transition-colors" />
      </div>
      <div>
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30 mb-0.5 group-hover:text-indigo-400/60 transition-colors italic">{label}</p>
        <p className="text-base font-mono font-bold text-white group-hover:text-indigo-400 transition-colors">{value}</p>
      </div>
    </motion.div>
  );
}
