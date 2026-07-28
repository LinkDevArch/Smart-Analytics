import React from 'react';
import { useAppStore } from '../../store/useAppStore';
import { Activity, BarChart2, DollarSign, GraduationCap, ArrowRight } from 'lucide-react';
import { BrandLogo } from '../../components/ui/BrandLogo';
import type { UserRole } from '../../types';

export const RoleSelectionScreen: React.FC = () => {
  const { setActiveRole } = useAppStore();

  const roles: {
    id: UserRole;
    title: string;
    description: string;
    icon: React.ReactNode;
    color: string;
    buttonText: string;
  }[] = [
    {
      id: 'OPERARIO',
      title: 'Operador',
      description: 'Monitoreo táctico directo del prototipo PTAP, niveles de almacenamiento, caudal e instrumentación de bombas.',
      icon: <Activity className="w-5 h-5 text-[#0F172A]" />,
      color: 'hover:border-[#0F172A]',
      buttonText: 'Ingresar como Operador',
    },
    {
      id: 'ANALISTA',
      title: 'Analista',
      description: 'Análisis de datos en tiempo real e históricos. Auditoría del filtro terciario PTAR, caudales e irrigación perimetral.',
      icon: <BarChart2 className="w-5 h-5 text-[#2563EB]" />,
      color: 'hover:border-[#2563EB]',
      buttonText: 'Ingresar como Analista',
    },
    {
      id: 'GERENCIA',
      title: 'Gerencia',
      description: 'Visión financiera y ejecutiva. Retorno de inversión (ROI), ahorros en COP por agua reutilizada y reportes ejecutivos.',
      icon: <DollarSign className="w-5 h-5 text-[#0D9488]" />,
      color: 'hover:border-[#0D9488]',
      buttonText: 'Ingresar a Gerencia',
    },
    {
      id: 'ESTUDIANTE',
      title: 'Estudiante / Comunidad',
      description: 'Portal de concientización hídrica. Consumo diario del campus en equivalencias entendibles y llamados al cuidado del agua.',
      icon: <GraduationCap className="w-5 h-5 text-[#16A34A]" />,
      color: 'hover:border-[#16A34A]',
      buttonText: 'Ingresar como Estudiante',
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col items-center justify-center p-4 sm:p-6">
      <div className="max-w-4xl w-full">
        
        {/* Centered Brand Emblem */}
        <div className="flex flex-col items-center text-center mb-10">
          <BrandLogo size="lg" className="mb-3" />
          <h1 className="text-3xl font-extrabold text-[#0F172A] tracking-tight">
            Smart Analytics
          </h1>
          <p className="text-xs text-[#64748B] font-medium mt-1">
            UNIAJC Sede Sur — Sistema de Monitoreo Hídrico & Economía Circular
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {roles.map((role) => (
            <button
              key={role.id}
              onClick={() => setActiveRole(role.id)}
              className={`group p-6 bg-white border border-[#CBD5E1] rounded-md shadow-xs hover:shadow-md transition-all text-left cursor-pointer flex flex-col justify-between ${role.color}`}
            >
              <div>
                <div className="w-10 h-10 rounded bg-[#F1F5F9] border border-[#E2E8F0] flex items-center justify-center mb-4">
                  {role.icon}
                </div>
                <h2 className="text-lg font-semibold text-[#0F172A] mb-1.5">
                  {role.title}
                </h2>
                <p className="text-xs text-[#64748B] leading-relaxed">
                  {role.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#F1F5F9] flex items-center justify-between text-xs font-semibold text-[#0F172A]">
                <span>{role.buttonText}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
