import { useState } from 'react';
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

  const renderModule = () => {
    switch (currentModule) {
      case 'dashboard': return <Dashboard />;
      case 'autonomous': return <AutonomousModule />;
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
    <div className="flex h-screen bg-background text-foreground overflow-hidden border-4 border-border select-none flex-col transition-colors duration-300">
      <div className="flex-1 flex overflow-hidden">
        <Sidebar currentModule={currentModule} setModule={setCurrentModule} />
        
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
          <TopBar />
          
          <main className="flex-1 overflow-y-auto p-8 bg-background technical-grid relative pb-32">
            <div className="max-w-[1500px] mx-auto">
              {renderModule()}
            </div>
          </main>
          <AICopilot />
        </div>
      </div>

      <footer className="h-8 bg-indigo-600 px-6 flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.2em] text-white shrink-0 z-50">
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
            {language === 'id' ? "Status Node Inti: Optimal" : "Core Node Status: Optimized"}
          </span>
          <span className="opacity-50">|</span>
          <span>{t.common.sovereignty}: {t.common.indonesia}</span>
          <span className="opacity-50">|</span>
          <span>ISO 27001 {t.common.compliance.toUpperCase()}</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="font-mono">AE-X99-PROD // NEXUS-BOS v4.2.0</span>
        </div>
      </footer>

      <Toaster theme={theme as any} />
    </div>
  );
}
