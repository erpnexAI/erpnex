import { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { Dashboard } from './components/Dashboard';
import { InventoryModule } from './modules/InventoryModule';
import { ManufacturingModule } from './modules/ManufacturingModule';
import { AccountingModule } from './modules/AccountingModule';
import { HRModule } from './modules/HRModule';
import { CRMModule } from './modules/CRMModule';
import { SCMModule } from './modules/SCMModule';
import { MaintenanceModule } from './modules/MaintenanceModule';
import { DigitalTwinModule } from './modules/DigitalTwinModule';
import { Toaster } from '@/components/ui/sonner';
import { AICopilot } from './components/AICopilot';
import { LanguageProvider, useLanguage } from './lib/LanguageContext';
import { ThemeProvider, useTheme } from './lib/ThemeContext';
import { AutonomousModule } from './modules/AutonomousModule';
import { FinancialIntelModule } from './modules/FinancialIntelModule';
import { NeuralGatewayModule } from './modules/NeuralGatewayModule';

const ModulePlaceholder = ({ name }: { name: string }) => (
  <div className="p-8 border border-border bg-card rounded-none technical-grid min-h-[400px] flex items-center justify-center">
    <div className="text-center">
      <h2 className="text-2xl font-light text-foreground font-mono uppercase tracking-[0.2em] italic">{name} Node</h2>
      <p className="text-muted-foreground mt-4 italic text-sm tracking-widest uppercase font-bold opacity-30">Specialized Subsystems Synchronizing...</p>
    </div>
  </div>
);

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AppContent />
      </LanguageProvider>
    </ThemeProvider>
  );
}

function AppContent() {
  const [currentModule, setCurrentModule] = useState('dashboard');
  const { t, language } = useLanguage();
  const { theme } = useTheme();

  useEffect(() => {
    const handleSwitch = (e: any) => {
      setCurrentModule(e.detail);
    };
    window.addEventListener('switch-module', handleSwitch);
    return () => window.removeEventListener('switch-module', handleSwitch);
  }, []);

  const renderModule = () => {
    switch (currentModule) {
      case 'dashboard': return <Dashboard />;
      case 'autonomous': return <AutonomousModule />;
      case 'neural-gateway': return <NeuralGatewayModule />;
      case 'finance-intel': return <FinancialIntelModule />;
      case 'accounting': return <AccountingModule />;
      case 'inventory': return <InventoryModule />;
      case 'manufacturing': return <ManufacturingModule />;
      case 'maintenance': return <MaintenanceModule />;
      case 'scm': return <SCMModule />;
      case 'digital-twin': return <DigitalTwinModule />;
      case 'hrm': return <HRModule />;
      case 'projects': return <ModulePlaceholder name={language === 'id' ? "Proyek AI" : "Project AI"} />;
      case 'settings': return <ModulePlaceholder name={language === 'id' ? "Matriks Sistem" : "System Matrix"} />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden border-4 border-white/5 select-none flex-col transition-colors duration-500">
      <div className="star-bg overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-30">
          <div className="absolute top-[10%] left-[20%] w-64 h-64 bg-indigo-500/20 rounded-full blur-[100px] animate-pulse-slow" />
          <div className="absolute top-[60%] left-[80%] w-96 h-96 bg-purple-500/10 rounded-full blur-[120px] animate-pulse-slow" />
          <div className="absolute top-[30%] left-[50%] w-48 h-48 bg-cyan-500/10 rounded-full blur-[80px] animate-pulse-slow" />
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden backdrop-blur-[2px]">
        <Sidebar currentModule={currentModule} setModule={setCurrentModule} />
        
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
          <TopBar />
          
          <main className="flex-1 overflow-y-auto p-8 technical-grid relative pb-32">
            <div className="max-w-[1500px] mx-auto z-10 relative">
              {renderModule()}
            </div>
          </main>
          <AICopilot />
        </div>
      </div>

      <footer className="h-10 bg-indigo-600/80 backdrop-blur-md px-6 flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.2em] text-white shrink-0 z-50 border-t border-white/10">
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-3">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse shadow-[0_0_10px_white]" />
            {language === 'id' ? "Status Node Inti: Optimal" : "Core Node Status: Optimized"}
          </span>
          <span className="opacity-30">/</span>
          <span className="text-white/60">{t.common.sovereignty}: <span className="text-white">{t.common.indonesia}</span></span>
          <span className="opacity-30">/</span>
          <span className="text-white/60">ISO 27001 <span className="text-white">{t.common.compliance.toUpperCase()}</span></span>
        </div>
        <div className="flex items-center gap-4">
          <span className="font-mono text-indigo-200">AE-X99-PROD // NEXUS-BOS v4.2.0</span>
        </div>
      </footer>

      <Toaster theme={theme as any} />
    </div>
  );
}
