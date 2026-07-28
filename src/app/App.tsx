import React, { useEffect } from 'react';
import { Loader2 } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { telemetryService } from '../services/telemetryService';
import { Header } from '../components/layout/Header';
import { OperarioDashboard } from '../features/operario/OperarioDashboard';
import { AnalistaDashboard } from '../features/analista/AnalistaDashboard';
import { GerenciaDashboard } from '../features/gerencia/GerenciaDashboard';
import { EstudianteDashboard } from '../features/estudiante/EstudianteDashboard';
import { SimulationControls } from '../features/telemetry/components/SimulationControls';
import { RoleSelectionScreen } from '../features/role-selection/RoleSelectionScreen';

export const App: React.FC = () => {
  const { activeRole, hasSelectedRole, telemetry, setTelemetry } = useAppStore();

  useEffect(() => {
    // Subscribe to unified telemetry service
    const unsubscribe = telemetryService.subscribe((data) => {
      setTelemetry(data);
    });

    return () => {
      unsubscribe();
    };
  }, [setTelemetry]);

  if (!hasSelectedRole) {
    return <RoleSelectionScreen />;
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col font-sans">
      
      {/* Global Header & Role Selector */}
      <Header />

      {/* Main Content Area */}
      <main className="flex-1 max-w-[1920px] w-full mx-auto p-4 sm:p-6 lg:p-8">
        {!telemetry ? (
          <div className="h-96 flex flex-col items-center justify-center gap-3">
            <Loader2 className="w-8 h-8 text-[#0F172A] animate-spin" />
            <p className="text-sm text-[#64748B]">
              Iniciando conexión de telemetría física (ESP32 UNIAJC)...
            </p>
          </div>
        ) : (
          <>
            {activeRole === 'OPERARIO' && (
              <OperarioDashboard telemetry={telemetry} />
            )}

            {activeRole === 'ANALISTA' && (
              <AnalistaDashboard telemetry={telemetry} />
            )}

            {activeRole === 'GERENCIA' && (
              <GerenciaDashboard telemetry={telemetry} />
            )}

            {activeRole === 'ESTUDIANTE' && (
              <EstudianteDashboard telemetry={telemetry} />
            )}
          </>
        )}
      </main>

      {/* Simulation Controls */}
      <SimulationControls />

      {/* Footer */}
      <footer className="bg-white border-t border-[#E2E8F0] py-4 text-center text-xs text-[#64748B]">
        <div className="max-w-[1920px] mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>
            © 2026 <strong className="text-[#0F172A]">Smart Analytics</strong> — UNIAJC Sede Sur. Monitoreo Hídrico y Economía Circular.
          </span>
          <span className="text-[11px] text-[#64748B]">
            Sistema PTAP & PTAR
          </span>
        </div>
      </footer>

    </div>
  );
};

export default App;
