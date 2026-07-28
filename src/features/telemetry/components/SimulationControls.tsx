import React, { useState } from 'react';
import { useAppStore } from '../../../store/useAppStore';
import { mockTelemetryEngine } from '../../../services/mock/mockTelemetryEngine';
import { Play, Pause, Database } from 'lucide-react';
import { Button } from '../../../components/ui/Button';

export const SimulationControls: React.FC = () => {
  const { isFirebaseConnected, setUseFirebase } = useAppStore();
  const [isPaused, setIsPaused] = useState(false);

  const handleTogglePause = () => {
    const next = !isPaused;
    setIsPaused(next);
    mockTelemetryEngine.setSimulationPause(next);
  };

  return (
    <div className="fixed bottom-4 right-4 z-30 bg-white text-[#0F172A] p-3 rounded-md shadow-lg border border-[#CBD5E1] flex items-center gap-3 text-xs">
      <div className="flex items-center gap-2 pr-3 border-r border-[#E2E8F0]">
        <span className="text-[11px] font-medium text-[#64748B]">
          Servidor:
        </span>
        <button
          onClick={() => setUseFirebase(!isFirebaseConnected)}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#0F172A] text-[11px] font-semibold border border-[#CBD5E1] transition-colors cursor-pointer"
        >
          <Database className="w-3.5 h-3.5 text-[#2563EB]" />
          {isFirebaseConnected ? 'Firebase Realtime DB' : 'Mock In-Memory (Live)'}
        </button>
      </div>

      {!isFirebaseConnected && (
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleTogglePause}
            icon={isPaused ? <Play className="w-3.5 h-3.5 text-[#16A34A]" /> : <Pause className="w-3.5 h-3.5 text-[#D97706]" />}
            className="text-[#475569] hover:text-[#0F172A] px-2 py-1"
          >
            {isPaused ? 'Reanudar' : 'Pausar'}
          </Button>
        </div>
      )}
    </div>
  );
};
