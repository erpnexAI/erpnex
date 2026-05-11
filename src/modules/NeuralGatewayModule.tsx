import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { 
  Cpu, 
  Zap, 
  ShieldCheck, 
  Globe, 
  Link as LinkIcon, 
  Terminal, 
  BrainCircuit,
  Settings,
  Activity,
  Signal,
  Lock,
  CloudLightning,
  Sparkles
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

export function NeuralGatewayModule() {
  const { t, language } = useLanguage();
  const [isLinking, setIsLinking] = useState(false);
  const [nodeActive, setNodeActive] = useState(false);

  const toggleLink = () => {
    setIsLinking(true);
    setTimeout(() => {
      setIsLinking(false);
      setNodeActive(!nodeActive);
    }, 2000);
  };

  return (
    <div className="space-y-8 animate-in fade-in zoom-in-95 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-4 mb-2">
            <div className="p-3 bg-indigo-600 rounded-2xl shadow-[0_0_30px_rgba(79,70,229,0.4)] animate-pulse">
              <LinkIcon className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-4xl font-display font-bold tracking-tighter text-white uppercase italic leading-none">{t.neural_gateway.title}</h1>
              <div className="flex items-center gap-3 mt-2 text-[10px] font-bold text-indigo-400 uppercase tracking-[0.3em] pl-0.5 italic opacity-80">
                <div className={cn("w-2 h-2 rounded-full", nodeActive ? "bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,1)]" : "bg-red-500 shadow-[0_0_10px_rgba(239,68,68,1)]")} />
                {nodeActive ? t.neural_gateway.uplink_stable : "Uplink Not Established"}
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <Button variant="outline" className="gap-2 border-white/10 bg-white/5 text-white/70 hover:text-white hover:bg-white/10 text-[10px] font-bold uppercase tracking-widest h-11 px-6 rounded-2xl transition-all">
            <Settings className="w-4 h-4" />
            Vortex Config
          </Button>
          <Button 
            onClick={toggleLink}
            disabled={isLinking}
            className={cn(
              "gap-2 text-[10px] font-bold uppercase tracking-widest h-11 px-8 rounded-2xl transition-all transform hover:scale-105",
              nodeActive ? "bg-red-600 hover:bg-red-500" : "bg-indigo-600 hover:bg-indigo-500 shadow-[0_0_20px_rgba(79,70,229,0.3)]"
            )}
          >
            {isLinking ? (
              <Zap className="w-4 h-4 animate-spin" />
            ) : (
              <CloudLightning className="w-4 h-4" />
            )}
            {nodeActive ? "Disconnect Node" : t.neural_gateway.external_link}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Node Status Card */}
        <Card className="glass-card rounded-3xl border-none p-8 overflow-hidden relative group">
          <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
            <Cpu className="w-40 h-40" />
          </div>
          <CardTitle className="text-sm font-bold uppercase tracking-[0.3em] text-indigo-400 italic mb-8 flex items-center gap-3">
            <Signal className="w-4 h-4" />
            {t.neural_gateway.node_status}
          </CardTitle>
          
          <div className="space-y-6 relative z-10">
            <div className="flex items-center justify-between p-5 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all cursor-default group/node">
              <div className="flex items-center gap-4">
                <div className="p-2.5 bg-white/5 rounded-xl border border-white/10 group-hover/node:border-indigo-500/50 transition-all">
                  <BrainCircuit className={cn("w-6 h-6", nodeActive ? "text-indigo-400" : "text-white/20")} />
                </div>
                <div>
                  <p className="text-xs font-bold text-white uppercase italic">Claude-3.5-Sonnet Matrix</p>
                  <p className="text-[10px] text-white/30 uppercase font-mono mt-1 tracking-widest">Protocol: Anthropic-v1.6</p>
                </div>
              </div>
              <Badge className={cn("rounded-full px-3 h-6 border-none text-[9px] font-bold uppercase tracking-widest", nodeActive ? "bg-emerald-500/20 text-emerald-400" : "bg-white/5 text-white/20")}>
                {nodeActive ? "Synced" : "Paused"}
              </Badge>
            </div>

            <div className="flex items-center justify-between p-5 bg-white/5 border border-white/10 rounded-2xl opacity-40 cursor-not-allowed">
              <div className="flex items-center gap-4">
                <div className="p-2.5 bg-white/5 rounded-xl border border-white/10">
                  <Sparkles className="w-6 h-6 text-indigo-400" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white uppercase italic">Gemini-1.5-Pro Pulse</p>
                  <p className="text-[10px] text-white/30 uppercase font-mono mt-1 tracking-widest">Protocol: Google-GenAI-Native</p>
                </div>
              </div>
              <Badge className="bg-white/5 text-white/20 border-none rounded-full px-3 h-6 text-[9px] font-bold uppercase tracking-widest">
                Local Only
              </Badge>
            </div>

            <p className="text-xs text-white/40 italic leading-relaxed font-medium bg-black/20 p-4 rounded-xl border border-white/5">
              "Establishing a neural link with Claude allows the Sovereign OS to delegate complex forensic analysis and strategic scenario simulations to a hyper-optimized external intelligence node."
            </p>
          </div>
        </Card>

        {/* API Portal */}
        <Card className="glass-card rounded-3xl border-none p-8 flex flex-col relative overflow-hidden group">
          <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-indigo-500/10 rounded-full blur-[60px] group-hover:bg-indigo-500/20 transition-all duration-700" />
          <CardTitle className="text-sm font-bold uppercase tracking-[0.3em] text-indigo-400 italic mb-10 flex items-center gap-3">
            <Lock className="w-4 h-4" />
            {t.neural_gateway.api_config}
          </CardTitle>
          
          <div className="space-y-8 relative z-10">
            <div className="space-y-3">
              <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30 ml-1 italic">Anthropic Virtual Key [Masked]</label>
              <div className="relative">
                <Input 
                  type="password" 
                  value="sk-ant-poly-***********************************"
                  readOnly
                  className="bg-white/5 border-white/10 rounded-2xl h-12 pl-12 font-mono text-xs text-indigo-300 shadow-inner"
                />
                <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-500 opacity-50" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-white/5 border border-white/10 rounded-2xl space-y-1.5 hover:bg-white/10 transition-all group/stat">
                <p className="text-[9px] font-bold uppercase tracking-widest text-indigo-400/60 group-hover:text-indigo-400 transition-colors">Neural Latency</p>
                <p className="text-sm font-mono text-emerald-400 font-bold">{nodeActive ? "142ms" : "---"}</p>
              </div>
              <div className="p-4 bg-white/5 border border-white/10 rounded-2xl space-y-1.5 hover:bg-white/10 transition-all group/stat">
                <p className="text-[9px] font-bold uppercase tracking-widest text-indigo-400/60 group-hover:text-indigo-400 transition-colors">Data Compression</p>
                <p className="text-sm font-mono text-indigo-400 font-bold">{nodeActive ? "8.2:1" : "---"}</p>
              </div>
            </div>

            <div className="p-6 bg-white/5 border border-white/10 rounded-2xl border-dashed border-indigo-500/30 flex flex-col items-center justify-center text-center gap-3">
              <Globe className="w-6 h-6 text-white/20" />
              <p className="text-[10px] text-white/40 uppercase tracking-widest leading-relaxed">
                Network Routing via sovereign nodes in <br /> <span className="text-indigo-400">Jakarta-Sector-01</span> and <span className="text-indigo-400">Global-Hub</span>.
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Terminal Output */}
      <Card className="glass-card rounded-3xl border-none p-8 relative overflow-hidden bg-black/40">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <Terminal className="w-5 h-5 text-indigo-400" />
            <h3 className="text-sm font-bold uppercase tracking-[0.3em] text-indigo-400 italic">Core AI Interaction Log</h3>
          </div>
          <div className="flex gap-2">
            <div className="w-2 h-2 rounded-full bg-red-500/20" />
            <div className="w-2 h-2 rounded-full bg-amber-500/20" />
            <div className="w-2 h-2 rounded-full bg-emerald-500/20" />
          </div>
        </div>
        
        <div className="font-mono text-[11px] space-y-3 max-h-[300px] overflow-y-auto scrollbar-hide">
          <p className="text-emerald-500/80">&gt; [SYS] Initializing Sovereign Connection Protocol... OK</p>
          <p className="text-white/40">&gt; [SYS] Awaiting manual API node handshake...</p>
          {nodeActive && (
            <>
              <motion.p initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="text-indigo-400">&gt; [LINK] Claude-3.5 Node: Handshake established via Encrypted Tunnel Alpha</motion.p>
              <motion.p initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="text-white/60">&gt; [DATA] Syncing Financial Matrix to External AI Sub-processor...</motion.p>
              <motion.p initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }} className="text-emerald-500">&gt; [INFO] Claude Intelligence Node ready for Strategic SCM Query.</motion.p>
            </>
          )}
          <div className="w-1 h-4 bg-indigo-500 animate-pulse inline-block align-middle ml-1" />
        </div>
      </Card>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-white/5 relative z-10">
        <GatewayStat label="Link Integrity" value={nodeActive ? "99.99%" : "OFFLINE"} />
        <GatewayStat label="Neural Bandwidth" value={nodeActive ? "1.2 GB/s" : "0 B/s"} />
        <GatewayStat label="Encryption Tier" value="Poly-Ghost v2" />
      </div>
    </div>
  );
}

function GatewayStat({ label, value }: { label: string; value: string }) {
  return (
    <motion.div 
      whileHover={{ scale: 1.05, y: -5 }}
      className="flex items-center gap-4 group p-5 bg-white/5 rounded-3xl border border-white/5 hover:bg-white/10 transition-all cursor-default backdrop-blur-lg"
    >
      <div className="p-3 bg-white/5 rounded-2xl shadow-inner">
        <Activity className="w-5 h-5 text-indigo-400 group-hover:animate-pulse" />
      </div>
      <div>
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30 mb-1 italic">{label}</p>
        <p className="text-base font-mono font-bold text-white uppercase">{value}</p>
      </div>
    </motion.div>
  );
}
