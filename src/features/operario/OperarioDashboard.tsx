import React from 'react';
import type { FullSystemTelemetry } from '../../types';
import { TankLevelWidget } from './components/TankLevelWidget';
import { FlowMeterWidget } from './components/FlowMeterWidget';
import { ActuatorsPanel } from './components/ActuatorsPanel';
import { OperationalAlertsBanner } from './components/OperationalAlertsBanner';

interface OperarioDashboardProps {
  telemetry: FullSystemTelemetry;
}

export const OperarioDashboard: React.FC<OperarioDashboardProps> = ({ telemetry }) => {
  return (
    <div className="space-y-6">
      
      {/* Subheader Banner */}
      <div className="p-4 bg-white rounded border border-[#E2E8F0] shadow-xs">
        <h2 className="text-base font-bold text-[#0F172A]">
          Monitoreo PTAP (Operador)
        </h2>
        <p className="text-xs text-[#64748B] mt-0.5">
          Control directo de niveles de almacenamiento, caudal e instrumentación de la planta.
        </p>
      </div>

      {/* Grid Layout: Top Row (Tank Level + Flow Meter) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TankLevelWidget data={telemetry.ptap} />
        <FlowMeterWidget data={telemetry.ptap} />
      </div>

      {/* Bottom Row (Actuators Control Panel + Operational Alerts Banner) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ActuatorsPanel actuators={telemetry.actuators} />
        <OperationalAlertsBanner alerts={telemetry.alerts} />
      </div>

    </div>
  );
};
