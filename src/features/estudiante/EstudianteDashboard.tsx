import React from 'react';
import type { FullSystemTelemetry } from '../../types';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { formatLiters } from '../../utils/formatters';
import { Droplet, HeartHandshake, Trees, ShieldCheck, Lightbulb, Sparkles, ShowerHead } from 'lucide-react';

interface EstudianteDashboardProps {
  telemetry: FullSystemTelemetry;
}

export const EstudianteDashboard: React.FC<EstudianteDashboardProps> = ({ telemetry }) => {
  const dailyLiters = telemetry.ptap.dailyVolumeAccumulatedLiters;
  const reusedLiters = telemetry.ptar.tertiaryFilteredOutflowLh * 8; // e.g. ~13,000 L / day
  
  // Real-world educational equivalencies
  const showersEquivalency = Math.round(dailyLiters / 100); // 1 shower = ~100 Liters
  const bottlesEquivalency = Math.round(dailyLiters / 0.5); // 1 bottle = 0.5 Liters
  const greenAreaMetres = Math.round(reusedLiters / 5); // ~5 Liters per m² of grass

  return (
    <div className="space-y-6">
      
      {/* Hero Banner: Concientización Comunitaria */}
      <div className="p-6 bg-[#F0FDF4] rounded border border-[#BBF7D0] shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="p-3 rounded-full bg-[#16A34A] text-white shrink-0">
            <HeartHandshake className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-[#166534]">
                Portal de Concientización Hídrica UNIAJC
              </h2>
              <Badge variant="success">Campus Sostenible</Badge>
            </div>
            <p className="text-xs text-[#15803D] mt-1 leading-relaxed max-w-2xl">
              ¡Cada gota cuenta! Este portal muestra en tiempo real cómo nuestra comunidad utiliza el agua y cómo el sistema de economía circular de la Sede Sur protege los recursos naturales.
            </p>
          </div>
        </div>
      </div>

      {/* Main Consumption & Relatable Analogies */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Daily Liters Meter */}
        <Card className="lg:col-span-1 bg-[#F8FAFC]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-[#64748B]">
              Consumo del Campus Hoy
            </span>
            <Badge variant="info">En tiempo real</Badge>
          </div>
          
          <div className="my-4 text-center p-6 bg-white rounded border border-[#E2E8F0]">
            <span className="text-4xl font-extrabold text-[#0F172A] block tracking-tight">
              {formatLiters(dailyLiters)}
            </span>
            <span className="text-xs text-[#64748B] mt-1 block">
              Agua potable utilizada en la jornada
            </span>
          </div>

          <div className="p-3 bg-[#EFF6FF] rounded border border-[#DBEAFE] text-xs text-[#1E40AF]">
            <div className="flex items-center gap-2 font-semibold mb-1">
              <Sparkles className="w-4 h-4" />
              <span>¿Sabías que?</span>
            </div>
            <span>
              Todo el riego de zonas verdes de la UNIAJC Sede Sur se realiza con <strong>agua residual tratada (PTAR)</strong>, sin gastar agua potable.
            </span>
          </div>
        </Card>

        {/* Real-World Relatable Analogies */}
        <div className="lg:col-span-2">
          <Card
            title="¿A qué equivale el agua consumida hoy?"
            subtitle="Transformando números técnicos en impacto real para nuestra mente"
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              
              <div className="p-4 bg-[#F8FAFC] rounded border border-[#E2E8F0] text-center">
                <div className="w-10 h-10 mx-auto rounded-full bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center mb-3">
                  <ShowerHead className="w-5 h-5" />
                </div>
                <span className="text-2xl font-bold text-[#0F172A] block">
                  {showersEquivalency.toLocaleString('es-CO')}
                </span>
                <span className="text-xs text-[#64748B] mt-1 block font-medium">
                  Duchas continuas de 10 minutos
                </span>
              </div>

              <div className="p-4 bg-[#F8FAFC] rounded border border-[#E2E8F0] text-center">
                <div className="w-10 h-10 mx-auto rounded-full bg-[#F0FDF4] text-[#16A34A] flex items-center justify-center mb-3">
                  <Droplet className="w-5 h-5" />
                </div>
                <span className="text-2xl font-bold text-[#0F172A] block">
                  {bottlesEquivalency.toLocaleString('es-CO')}
                </span>
                <span className="text-xs text-[#64748B] mt-1 block font-medium">
                  Botellas de agua de 500 ml
                </span>
              </div>

              <div className="p-4 bg-[#F0FDF4] border border-[#BBF7D0] rounded text-center">
                <div className="w-10 h-10 mx-auto rounded-full bg-[#16A34A] text-white flex items-center justify-center mb-3">
                  <Trees className="w-5 h-5" />
                </div>
                <span className="text-2xl font-bold text-[#166534] block">
                  {greenAreaMetres.toLocaleString('es-CO')} m²
                </span>
                <span className="text-xs text-[#15803D] mt-1 block font-medium">
                  Jardines regados con agua de reuso
                </span>
              </div>

            </div>
          </Card>
        </div>

      </div>

      {/* Campus Water Saving Tips & Call to Action */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        <Card
          title="Buenas Prácticas en el Campus"
          subtitle="Acciones sencillas para cuidar el agua entre todos"
        >
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 bg-[#F8FAFC] rounded border border-[#E2E8F0]">
              <div className="p-2 rounded bg-[#EFF6FF] text-[#2563EB] shrink-0">
                <Lightbulb className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-semibold text-[#0F172A]">
                  Cierra el grifo en los baños
                </h4>
                <p className="text-xs text-[#64748B] mt-0.5">
                  Cierra la llave mientras te enjabonas las manos. Ahorras hasta 6 litros por minuto.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-[#F8FAFC] rounded border border-[#E2E8F0]">
              <div className="p-2 rounded bg-[#F0FDF4] text-[#16A34A] shrink-0">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-semibold text-[#0F172A]">
                  Reporta goteos o fugas
                </h4>
                <p className="text-xs text-[#64748B] mt-0.5">
                  Si ves un sanitario o grifo goteando en la sede, avisa al personal de mantenimiento.
                </p>
              </div>
            </div>
          </div>
        </Card>

        <Card
          title="Economía Circular en la UNIAJC"
          subtitle="Cómo funciona la reutilización de agua en nuestra universidad"
        >
          <div className="p-4 bg-[#F8FAFC] rounded border border-[#E2E8F0] space-y-2.5 text-xs text-[#475569]">
            <p>
              1. Las <strong>aguas servidas</strong> de la universidad van a la Planta de Tratamiento de Aguas Residuales (PTAR).
            </p>
            <p>
              2. Pasan por un <strong>filtro adicional terciario</strong> con grava, arena y carbón activado para purificar el efluente.
            </p>
            <p>
              3. El agua filtrada se almacena en el <strong>tanque de reuso</strong> y alimenta el sistema de <strong>riego nocturno de 6 cañones</strong>.
            </p>
            <div className="pt-2 border-t border-[#E2E8F0] text-center font-semibold text-[#16A34A]">
              ¡Evitamos extraer millones de litros de nuestros aljibes subterráneos!
            </div>
          </div>
        </Card>

      </div>

    </div>
  );
};
