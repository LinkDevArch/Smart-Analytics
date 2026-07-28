import React from 'react';
import type { FullSystemTelemetry } from '../../types';
import { ExecutiveKpiStrip } from './components/ExecutiveKpiStrip';
import { PtarTertiaryFilterModule } from './components/PtarTertiaryFilterModule';
import { IrrigationControllerGrid } from './components/IrrigationControllerGrid';
import { HistoricalAnalyticsModule } from './components/HistoricalAnalyticsModule';

interface AnalistaDashboardProps {
  telemetry: FullSystemTelemetry;
}

export const AnalistaDashboard: React.FC<AnalistaDashboardProps> = ({ telemetry }) => {
  return (
    <div className="space-y-6">
      
      {/* Subheader Banner */}
      <div className="p-4 bg-white rounded border border-[#E2E8F0] shadow-xs">
        <h2 className="text-base font-bold text-[#0F172A]">
          Análisis PTAR y Riego Perimetral (Analista)
        </h2>
        <p className="text-xs text-[#64748B] mt-0.5">
          Auditoría de efluentes, filtro terciario, control de riego e indicadores IANC / EAR.
        </p>
      </div>

      {/* Row 1: Executive KPI Strip */}
      <ExecutiveKpiStrip kpis={telemetry.kpis} />

      {/* Row 2: PTAR & Tertiary Filter Module */}
      <PtarTertiaryFilterModule ptar={telemetry.ptar} />

      {/* Row 3: Perimeter Irrigation Controller (6 Zones) */}
      <IrrigationControllerGrid zones={telemetry.irrigationZones} />

      {/* Row 4: Historical Analytics & Raw Data Export */}
      <HistoricalAnalyticsModule historical={telemetry.historical} fullTelemetry={telemetry} />

    </div>
  );
};
