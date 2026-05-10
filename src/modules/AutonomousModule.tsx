
import { useState, useEffect } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { 
  Bot, 
  Cpu, 
  Zap, 
  ShieldCheck, 
  Activity, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  Terminal,
  ShieldAlert,
  BrainCircuit,
  Command,
  Play,
  Pause,
  RefreshCw,
  MoreVertical
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { cn } from '@/lib/utils';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as RechartsTooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { initialAgents, mockDecisionLog, AgentType } from '@/services/agentSystem';

const healthData = [
  { time: '00:00', value: 98 },
  { time: '04:00', value: 97 },
  { time: '08:00', value: 99 },
  { time: '12:00', value: 95 },
  { time: '16:00', value: 98 },
  { time: '20:00', value: 99 },
];

export function AutonomousModule() {
  const { t, language } = useLanguage();
  const [mode, setMode] = useState<'auto' | 'semi' | 'sim'>('semi');
  const [agents, setAgents] = useState(initialAgents);
  const [logs, setLogs] = useState(mockDecisionLog);
  const [pulse, setPulse] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPulse(p => (p + 1) % 100);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const getAgentIcon = (id: AgentType) => {
    switch (id) {
      case 'Executive': return <BrainCircuit className="w-4 h-4" />;
      case 'Inventory': return <Activity className="w-4 h-4" />;
      case 'Procurement': return <Zap className="w-4 h-4" />;
      case 'Finance': return <ShieldCheck className="w-4 h-4" />;
      case 'SupplyChain': return <RefreshCw className="w-4 h-4" />;
      case 'Risk': return <ShieldAlert className="w-4 h-4" />;
      default: return <Bot className="w-4 h-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return "text-emerald-500 bg-emerald-500/10 border-emerald-500/20";
      case 'analyzing': return "text-indigo-500 bg-indigo-500/10 border-indigo-500/20";
      case 'warning': return "text-amber-500 bg-amber-500/10 border-amber-500/20";
      case 'critical': return "text-red-500 bg-red-500/10 border-red-500/20";
      default: return "text-slate-500 bg-slate-500/10 border-slate-500/20";
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-indigo-600 rounded-lg shadow-[0_0_20px_rgba(79,70,229,0.3)]">
              <Command className="text-white w-5 h-5" />
            </div>
            <h1 className="text-3xl font-light tracking-tight text-foreground font-mono uppercase italic leading-none">{t.autonomous.title}</h1>
          </div>
          <div className="flex items-center gap-2 text-[10px] font-bold text-muted-foreground uppercase tracking-widest pl-12 opacity-60">
            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
            NEXUS-BOS Core: Master Control Node [Stable]
          </div>
        </div>

        <div className="flex items-center gap-2 bg-accent/30 p-1.5 rounded-xl border border-border shadow-inner">
          <Button 
            variant={mode === 'auto' ? "default" : "ghost"} 
            size="sm" 
            onClick={() => setMode('auto')}
            className={cn("text-[10px] font-bold uppercase tracking-widest h-8 px-4", mode === 'auto' && "bg-indigo-600")}
          >
            {t.autonomous.autonomous_mode}
          </Button>
          <Button 
            variant={mode === 'semi' ? "default" : "ghost"} 
            size="sm" 
            onClick={() => setMode('semi')}
            className={cn("text-[10px] font-bold uppercase tracking-widest h-8 px-4", mode === 'semi' && "bg-indigo-600")}
          >
            {t.autonomous.semi_mode}
          </Button>
          <Button 
            variant={mode === 'sim' ? "default" : "ghost"} 
            size="sm" 
            onClick={() => setMode('sim')}
            className={cn("text-[10px] font-bold uppercase tracking-widest h-8 px-4", mode === 'sim' && "bg-indigo-600")}
          >
            {t.autonomous.simulation_mode}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <Card className="lg:col-span-3 glass-card rounded-none border-none p-0 overflow-hidden">
          <CardHeader className="border-b border-white/5 pb-4 px-6 flex flex-row items-center justify-between">
            <div className="space-y-1">
              <CardTitle className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-400">{t.autonomous.active_agents}</CardTitle>
              <CardDescription className="text-[10px] opacity-40 uppercase tracking-widest font-mono">Distributed Intelligence Layer Network status</CardDescription>
            </div>
            <Badge variant="outline" className="bg-emerald-500/5 text-emerald-500 border-emerald-500/20 font-mono text-[9px] uppercase tracking-widest">Global Sync: OK</Badge>
          </CardHeader>
          <CardContent className="p-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 divide-x divide-y divide-white/5 border-b border-white/5">
              {agents.map((agent) => (
                <div key={agent.id} className="p-6 hover:bg-indigo-600/5 transition-colors group cursor-pointer relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                    {getAgentIcon(agent.id)}
                  </div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <div className={cn("p-1.5 rounded bg-accent/50", agent.alertLevel === 'critical' && "bg-red-500/10")}>
                        {getAgentIcon(agent.id)}
                      </div>
                      <span className="text-[11px] font-bold uppercase tracking-widest font-mono">{agent.id}</span>
                    </div>
                    <Badge variant="outline" className={cn("text-[8px] uppercase font-mono px-2 py-0", getStatusColor(agent.status))}>
                      {agent.status}
                    </Badge>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <div className="flex items-center justify-between text-[10px] font-mono text-muted-foreground mb-1">
                        <span>EFFICIENCY</span>
                        <span className="text-foreground">{agent.efficiency}%</span>
                      </div>
                      <Progress value={agent.efficiency} className="h-1 bg-white/5" indicatorClassName="bg-indigo-500/50" />
                    </div>
                    <div className="flex items-center gap-2 pt-1">
                      <Terminal className="w-3 h-3 text-muted-foreground opacity-30" />
                      <p className="text-[9px] text-muted-foreground italic font-medium truncate opacity-60">
                        {agent.lastDecision}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card rounded-none border-none flex flex-col">
          <CardHeader className="border-b border-white/5 pb-4">
            <CardTitle className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400">{t.autonomous.system_health}</CardTitle>
          </CardHeader>
          <CardContent className="flex-1 p-6 space-y-8">
            <div className="space-y-4">
              <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                <span>{t.autonomous.optimization_score}</span>
                <span className="text-emerald-500 font-mono text-xs">96.8 / 100</span>
              </div>
              <div className="h-[120px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={healthData}>
                    <defs>
                      <linearGradient id="colorHealth" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <Area type="monotone" dataKey="value" stroke="#4f46e5" fillOpacity={1} fill="url(#colorHealth)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t border-white/5">
              <div className="flex items-center justify-between group">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-emerald-500/10 rounded">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Uptime</p>
                    <p className="text-xs font-mono">99.998%</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between group">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-indigo-500/10 rounded">
                    <Zap className="w-4 h-4 text-indigo-500" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{t.autonomous.throughput}</p>
                    <p className="text-xs font-mono">14.2 ops/s</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="glass-card rounded-none border-none overflow-hidden">
        <CardHeader className="border-b border-white/5 px-6 flex flex-row items-center justify-between">
          <div className="space-y-1">
            <CardTitle className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-400">{t.autonomous.decision_log}</CardTitle>
            <CardDescription className="text-[10px] opacity-40 uppercase tracking-widest font-mono italic">Real-time action pipeline tracing & audit</CardDescription>
          </div>
          <div className="flex gap-2">
            <Button size="icon-xs" variant="ghost" className="opacity-40 hover:opacity-100">
              <RefreshCw className="w-3.5 h-3.5" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-accent/20 border-b border-border">
              <TableRow className="hover:bg-transparent border-white/5">
                <TableHead className="text-[10px] font-bold uppercase tracking-widest px-6 h-10">{t.autonomous.agent}</TableHead>
                <TableHead className="text-[10px] font-bold uppercase tracking-widest h-10">{t.autonomous.action}</TableHead>
                <TableHead className="text-[10px] font-bold uppercase tracking-widest h-10">Description</TableHead>
                <TableHead className="text-[10px] font-bold uppercase tracking-widest h-10">{t.autonomous.confidence}</TableHead>
                <TableHead className="text-[10px] font-bold uppercase tracking-widest h-10">{t.autonomous.status}</TableHead>
                <TableHead className="text-[10px] font-bold uppercase tracking-widest h-10 text-right px-6">Terminal</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {logs.map((log) => (
                <TableRow key={log.id} className="hover:bg-indigo-600/5 group border-white/5 transition-all">
                  <TableCell className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="p-1 px-2 rounded bg-indigo-500/10 text-indigo-400 font-mono text-[10px] font-bold tracking-tight">
                        {log.agentId}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="text-[9px] font-mono border-white/10 uppercase tracking-widest">
                      {log.type}
                    </Badge>
                  </TableCell>
                  <TableCell className="max-w-[400px]">
                    <p className="text-[11px] text-muted-foreground leading-relaxed italic font-medium group-hover:text-foreground transition-colors">
                      {log.description}
                    </p>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col gap-1 w-24">
                      <div className="flex justify-between text-[9px] font-mono opacity-60">
                        <span>PROB</span>
                        <span>{Math.round(log.confidence * 100)}%</span>
                      </div>
                      <Progress value={log.confidence * 100} className="h-0.5 bg-white/5" indicatorClassName="bg-emerald-500/50" />
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {log.status === 'executed' ? (
                        <>
                          <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                          <span className="text-[10px] uppercase font-bold text-emerald-500 tracking-widest">Executed</span>
                        </>
                      ) : log.status === 'approved' ? (
                        <>
                          <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-pulse" />
                          <span className="text-[10px] uppercase font-bold text-indigo-500 tracking-widest">Approved</span>
                        </>
                      ) : (
                        <>
                          <div className="w-1.5 h-1.5 bg-amber-500 rounded-full" />
                          <span className="text-[10px] uppercase font-bold text-amber-500 tracking-widest">Pending</span>
                        </>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="text-right px-6">
                    {log.status === 'pending' ? (
                      <div className="flex items-center justify-end gap-2">
                        <Button size="xs" variant="outline" className="text-[9px] font-bold uppercase tracking-widest border-emerald-500/20 text-emerald-500 hover:bg-emerald-500/10 h-7 px-3">
                          {t.autonomous.approve}
                        </Button>
                        <Button size="xs" variant="ghost" className="text-[9px] font-bold uppercase tracking-widest text-red-400 hover:text-red-300 h-7 px-3">
                          {t.autonomous.reject}
                        </Button>
                      </div>
                    ) : (
                      <Button size="xs" variant="ghost" className="opacity-20 hover:opacity-80">
                        <MoreVertical className="w-3.5 h-3.5" />
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="bg-indigo-900/40 border-indigo-500/30 rounded-none p-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Zap className="w-24 h-24 text-white" />
          </div>
          <h3 className="text-sm font-bold text-indigo-300 uppercase tracking-[0.3em] mb-4">Strategic Intelligence Vector</h3>
          <p className="text-xs text-white/70 leading-relaxed font-light italic mb-6">
            "Inventory Agent detected a synchronization gap in Line #4. Recommended stock redistribution from Site Beta to avoid stock-out. Confidence: 94%. Impact Analysis: High."
          </p>
          <div className="flex gap-4">
            <Button size="sm" className="bg-indigo-600 hover:bg-indigo-500 text-[10px] font-bold uppercase tracking-widest h-9 px-6">
              View Simulation
            </Button>
            <Button size="sm" variant="outline" className="border-indigo-400/30 text-indigo-300 hover:bg-indigo-300/10 text-[10px] font-bold uppercase tracking-widest h-9 px-6">
              Escalate to C-Level
            </Button>
          </div>
        </Card>

        <Card className="bg-slate-950 border-white/5 rounded-none p-6 relative overflow-hidden group">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <Bot className="w-5 h-5 text-amber-500" />
              <span className="text-xs font-bold uppercase tracking-widest font-mono">Agent Performance Grid</span>
            </div>
            <Activity className="w-4 h-4 text-emerald-500 animate-pulse" />
          </div>
          <div className="space-y-4">
            <AgentMetric label="Decisions Latency" value="12ms" trend="up" />
            <AgentMetric label="API Success Rate" value="99.98%" trend="neutral" />
            <AgentMetric label="Conflict Resolution" value="Instant" trend="up" />
          </div>
        </Card>
      </div>
    </div>
  );
}

function AgentMetric({ label, value, trend }: { label: string; value: string; trend: 'up' | 'down' | 'neutral' }) {
  return (
    <div className="flex items-center justify-between p-3 rounded bg-white/5 border border-white/5 group-hover:border-white/10 transition-colors">
      <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{label}</span>
      <div className="flex items-center gap-3">
        <span className="text-xs font-mono font-bold text-foreground">{value}</span>
        {trend === 'up' && <Zap className="w-3 h-3 text-emerald-500" />}
      </div>
    </div>
  );
}
