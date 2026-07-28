import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from 'recharts';
import { Card } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import type { HistoricalAnalyticsData, FullSystemTelemetry } from '../../../types';
import { exportTelemetryToCSV, exportTelemetryToPDF } from '../../../utils/exportHelpers';
import { Download, Printer, FileText } from 'lucide-react';

interface HistoricalAnalyticsModuleProps {
  historical: HistoricalAnalyticsData;
  fullTelemetry: FullSystemTelemetry;
}

export const HistoricalAnalyticsModule: React.FC<HistoricalAnalyticsModuleProps> = ({
  historical,
  fullTelemetry,
}) => {
  return (
    <Card
      title="Analítica Histórica y Sustitución Hídrica"
      subtitle="Comparativa de consumo: Agua Potable (Aljibes) vs. Agua Residual Reutilizada (PTAR)"
      action={
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => exportTelemetryToCSV(fullTelemetry)}
            icon={<Download className="w-4 h-4 text-[#2563EB]" />}
          >
            Exportar CSV
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => exportTelemetryToPDF()}
            icon={<Printer className="w-4 h-4" />}
          >
            Imprimir Reporte (PDF)
          </Button>
        </div>
      }
    >
      <div className="space-y-4">
        
        <div className="flex items-center justify-between text-xs text-[#64748B] p-3.5 bg-[#F8FAFC] rounded border border-[#E2E8F0]">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-[#16A34A]" />
            <span>
              Resumen Semestral: La sustitución hídrica ha evitado la extracción de <strong className="text-[#16A34A]">2,180,000 Litros</strong> de aljibes subterráneos.
            </span>
          </div>
          <span className="font-semibold text-[#0F172A]">Periodo: Ene - Jun</span>
        </div>

        {/* Stacked Bar Chart */}
        <div className="h-64 w-full bg-white p-2 rounded border border-[#E2E8F0]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={historical.timeSeriesConsumption} margin={{ top: 15, right: 20, left: 10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
              <XAxis dataKey="period" stroke="#64748B" fontSize={10} />
              <YAxis stroke="#64748B" fontSize={10} unit=" L" tickFormatter={(v: number) => `${v / 1000}k`} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0F172A',
                  color: '#FFFFFF',
                  borderRadius: '4px',
                  fontSize: '12px',
                }}
                formatter={(val: any) => [`${new Intl.NumberFormat('es-CO').format(val)} Litros`]}
              />
              <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
              <Bar name="Agua Potable Consumida (Aljibes)" dataKey="freshWaterAljibes" fill="#0F172A" radius={[4, 4, 0, 0]} />
              <Bar name="Agua Residual Reutilizada (PTAR Riego)" dataKey="reusedWastewater" fill="#16A34A" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

      </div>
    </Card>
  );
};
