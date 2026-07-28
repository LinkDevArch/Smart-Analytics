export type UserRole = 'OPERARIO' | 'ANALISTA' | 'GERENCIA' | 'ESTUDIANTE';

export type AlertLevel = 'info' | 'warning' | 'critical';

export interface OperationalAlert {
  id: string;
  timestamp: string;
  level: AlertLevel;
  message: string;
  source: string;
}

export interface PtapTelemetryData {
  // PTAP Tank Level
  currentLevelLiters: number;
  maxCapacityLiters: number;
  percentage: number;
  automaticFillingActive: boolean;
  
  // PTAP Flow Rate (Hall effect sensor)
  instantFlowRateLmin: number; // e.g. 113.5 L/min
  dailyVolumeAccumulatedLiters: number;
  flowHistory30Min: { time: string; flow: number }[];
}

export interface ActuatorState {
  mainPumpOn: boolean;
  autoFillingActive: boolean;
  emergencyStop: boolean;
}

export interface ExecutiveKPIs {
  iancPercent: number; // Índice de Agua No Contabilizada (%)
  iancReductionTrend: number; // e.g. -1.8%
  earPercent: number; // Eficiencia de Aplicación de Riego Nocturno (%)
  monthlySavingsCop: number; // Ahorro monetario COP/mes (e.g. 190230)
  reusedWaterLitersPerDay: number; // Agua Reutilizada PTAR (L/día, e.g. 13000)
}

export interface PtarTertiaryFilterData {
  rawWastewaterInflowLh: number; // L/h
  tertiaryFilteredOutflowLh: number; // L/h
  filterSaturationPercent: number; // % saturation
  historyFlowComparison: {
    time: string;
    servidasIn: number;
    filtradaOut: number;
  }[];
}

export type IrrigationStatus = 'PROGRAMADO' | 'INACTIVO' | 'REGANDO';

export interface IrrigationZone {
  id: number;
  name: string; // e.g. "Zona 1 - Cañón Norte"
  status: IrrigationStatus;
  scheduledTime: string; // e.g. "02:00 AM"
  soilMoisturePercent: number; // % Humedad actual
  manualOverride: boolean;
}

export interface HistoricalAnalyticsData {
  timeSeriesConsumption: {
    period: string;
    freshWaterAljibes: number; // L
    reusedWastewater: number; // L
  }[];
}

export interface FullSystemTelemetry {
  ptap: PtapTelemetryData;
  actuators: ActuatorState;
  kpis: ExecutiveKPIs;
  ptar: PtarTertiaryFilterData;
  irrigationZones: IrrigationZone[];
  historical: HistoricalAnalyticsData;
  alerts: OperationalAlert[];
  isIotConnected: boolean;
  iotLatencyMs: number;
}
