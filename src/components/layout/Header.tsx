import React from 'react';
import { Bell, Cpu } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { Badge } from '../ui/Badge';
import { BrandLogo } from '../ui/BrandLogo';
import { cn } from '../../utils/formatters';

export const Header: React.FC = () => {
  const { activeRole, resetRole, telemetry } = useAppStore();

  const isConnected = telemetry?.isIotConnected ?? true;
  const latency = telemetry?.iotLatencyMs ?? 18;
  const alertCount = telemetry?.alerts.length ?? 0;

  const roleNames = {
    OPERARIO: 'Operador',
    ANALISTA: 'Analista',
    GERENCIA: 'Gerencia',
    ESTUDIANTE: 'Estudiante',
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-[#E2E8F0] shadow-xs">
      <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        
        {/* Left: Brand Logo & Title */}
        <BrandLogo showText size="md" />

        {/* Right: Status & Role */}
        <div className="flex items-center gap-4">
          
          {/* IoT Status Indicator */}
          <div className="hidden md:flex items-center gap-2 px-3 py-1 rounded bg-[#F8FAFC] border border-[#E2E8F0]">
            <Cpu className="w-4 h-4 text-[#475569]" />
            <div className="flex items-center gap-1.5 text-xs">
              <span className={cn(
                "w-2 h-2 rounded-full",
                isConnected ? "bg-[#16A34A]" : "bg-[#DC2626]"
              )} />
              <span className="font-semibold text-[#0F172A]">
                {isConnected ? 'Conectado' : 'Desconectado'}
              </span>
              <span className="text-[#64748B]">
                (ESP32 {latency}ms)
              </span>
            </div>
          </div>

          {/* Emergency Warning */}
          {telemetry?.actuators.emergencyStop && (
            <Badge variant="danger" dot>
              Parada de Emergencia
            </Badge>
          )}

          {/* Notifications */}
          <div className="relative">
            <button className="p-2 rounded text-[#475569] hover:text-[#0F172A] hover:bg-[#F8FAFC] border border-transparent hover:border-[#E2E8F0] transition-colors cursor-pointer">
              <Bell className="w-5 h-5" />
              {alertCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#DC2626] text-white text-[10px] font-bold flex items-center justify-center">
                  {alertCount}
                </span>
              )}
            </button>
          </div>

          {/* Role Indicator & Switch */}
          <div className="flex items-center gap-3 pl-3 border-l border-[#E2E8F0]">
            <div className="hidden lg:block text-right">
              <p className="text-xs font-semibold text-[#0F172A]">
                Perfil: {activeRole ? roleNames[activeRole] : ''}
              </p>
              <button 
                onClick={resetRole}
                className="text-[11px] text-[#2563EB] hover:underline cursor-pointer flex items-center gap-1 justify-end mt-0.5"
              >
                Cambiar perfil
              </button>
            </div>
          </div>

        </div>

      </div>
    </header>
  );
};
