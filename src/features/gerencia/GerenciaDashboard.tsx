import React from 'react';
import type { FullSystemTelemetry } from '../../types';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { formatCOP } from '../../utils/formatters';
import { exportTelemetryToPDF, exportTelemetryToCSV } from '../../utils/exportHelpers';
import { Download, Printer } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from 'recharts';

interface GerenciaDashboardProps {
  telemetry: FullSystemTelemetry;
}

export const GerenciaDashboard: React.FC<GerenciaDashboardProps> = ({ telemetry }) => {
  // Financial metrics calculated from telemetry
  const monthlySavings = telemetry.kpis.monthlySavingsCop; // e.g. 190,230 COP
  const annualSavings = monthlySavings * 12; // e.g. ~2.28M COP

  const financialProjections = [
    { month: 'Ene', aljibeCost: 190000, ptarCost: 32000, netSavings: 158000 },
    { month: 'Feb', aljibeCost: 195000, ptarCost: 33000, netSavings: 162000 },
    { month: 'Mar', aljibeCost: 205000, ptarCost: 35000, netSavings: 170000 },
    { month: 'Abr', aljibeCost: 210000, ptarCost: 34000, netSavings: 176000 },
    { month: 'May', aljibeCost: 220000, ptarCost: 36000, netSavings: 184000 },
    { month: 'Jun', aljibeCost: 228000, ptarCost: 37770, netSavings: 190230 },
  ];

  return (
    <div className="space-y-6">
      
      {/* Executive Subheader Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-white rounded border border-[#E2E8F0] shadow-xs gap-3">
        <div>
          <h2 className="text-base font-bold text-[#0F172A]">
            Consola Ejecutiva y Financiera (Gerencia)
          </h2>
          <p className="text-xs text-[#64748B] mt-0.5">
            Análisis de Retorno de Inversión (ROI), ahorro monetario por sustitución hídrica e impacto presupuestal.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => exportTelemetryToCSV(telemetry)}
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
            Reporte Ejecutivo (PDF)
          </Button>
        </div>
      </div>

      {/* Financial KPIs Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <span className="text-xs font-medium text-[#64748B]">
            Ahorro Monetario Mensual
          </span>
          <div className="mt-2.5 flex items-baseline justify-between">
            <span className="text-2xl font-bold text-[#0F172A]">
              {formatCOP(monthlySavings)}
            </span>
            <span className="text-xs font-semibold text-[#16A34A] bg-[#F0FDF4] px-2 py-0.5 rounded border border-[#DCFCE7]">
              +14.2% YoY
            </span>
          </div>
          <p className="text-xs text-[#64748B] mt-2">
            Por sustitución de agua potable
          </p>
        </Card>

        <Card>
          <span className="text-xs font-medium text-[#64748B]">
            Ahorro Anual Proyectado
          </span>
          <div className="mt-2.5 flex items-baseline justify-between">
            <span className="text-2xl font-bold text-[#16A34A]">
              {formatCOP(annualSavings)}
            </span>
          </div>
          <p className="text-xs text-[#64748B] mt-2">
            Reducción en tarifa energética y bombeo
          </p>
        </Card>

        <Card>
          <span className="text-xs font-medium text-[#64748B]">
            Costo Evitado por Litro
          </span>
          <div className="mt-2.5 flex items-baseline justify-between">
            <span className="text-2xl font-bold text-[#0F172A]">
              $0.406 COP / L
            </span>
          </div>
          <p className="text-xs text-[#64748B] mt-2">
            Diferencial Aljibe ($0.488) vs PTAR ($0.082)
          </p>
        </Card>

        <Card>
          <span className="text-xs font-medium text-[#2563EB]">
            Retorno de Inversión (ROI)
          </span>
          <div className="mt-2.5 flex items-baseline justify-between">
            <span className="text-2xl font-bold text-[#2563EB]">
              28.4% Anual
            </span>
          </div>
          <p className="text-xs text-[#64748B] mt-2">
            Amortización del filtro terciario en 3.5 años
          </p>
        </Card>
      </div>

      {/* Comparative Cost Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Cost Comparison Bar Chart */}
        <div className="lg:col-span-2">
          <Card
            title="Evolución de Costos de Suministro (Semestral)"
            subtitle="Costo de extracción de aljibes vs. Costo operativo de tratamiento terciario PTAR"
          >
            <div className="h-72 w-full bg-white p-2 rounded border border-[#E2E8F0]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={financialProjections} margin={{ top: 15, right: 20, left: 10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                  <XAxis dataKey="month" stroke="#64748B" fontSize={11} />
                  <YAxis stroke="#64748B" fontSize={11} tickFormatter={(v: number) => `$${v / 1000}k`} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0F172A',
                      color: '#FFFFFF',
                      borderRadius: '4px',
                      fontSize: '12px',
                    }}
                    formatter={(val: any) => [`${formatCOP(val)}`, 'Monto']}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                  <Bar name="Costo Sin PTAR (Aljibe Potable)" dataKey="aljibeCost" fill="#DC2626" radius={[4, 4, 0, 0]} />
                  <Bar name="Costo Con PTAR (Operativo Filtro)" dataKey="ptarCost" fill="#16A34A" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        {/* Financial Summary & Efficiency Breakdowns */}
        <Card
          title="Resumen de Eficiencia Económica"
          subtitle="Impacto presupuestal directo en la UNIAJC Sede Sur"
        >
          <div className="space-y-4">
            <div className="p-3.5 bg-[#F8FAFC] rounded border border-[#E2E8F0]">
              <span className="text-xs font-semibold text-[#0F172A] block">
                Eficiencia Presupuestal Hídrica
              </span>
              <p className="text-xs text-[#64748B] mt-1">
                Por cada <strong>$1.000 COP</strong> invertidos en el filtro terciario de la PTAR, la universidad evita un gasto de <strong>$5.950 COP</strong> en compra y bombeo de aljibes.
              </p>
            </div>

            <div className="p-3.5 bg-[#F0FDF4] rounded border border-[#BBF7D0]">
              <span className="text-xs font-semibold text-[#16A34A] block">
                Beneficio Ambiental Certificable
              </span>
              <p className="text-xs text-[#16A34A] mt-1">
                La sede sur ha alcanzado una tasa de sustitución del <strong>95.1%</strong> del agua requerida para riego perimetral nocturno.
              </p>
            </div>

            <div className="p-3.5 bg-[#EFF6FF] rounded border border-[#BFDBFE]">
              <span className="text-xs font-semibold text-[#2563EB] block">
                Ahorro Proyectado 5 Años
              </span>
              <span className="text-xl font-bold text-[#2563EB] mt-1 block">
                {formatCOP(annualSavings * 5)}
              </span>
            </div>
          </div>
        </Card>

      </div>

    </div>
  );
};
