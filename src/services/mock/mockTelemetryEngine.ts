import type { FullSystemTelemetry, ActuatorState, OperationalAlert } from '../../types';

class MockTelemetryEngine {
  private listeners: Set<(data: FullSystemTelemetry) => void> = new Set();
  private timer: number | null = null;
  private isSimulationRunning: boolean = true;

  private state: FullSystemTelemetry = {
    isIotConnected: true,
    iotLatencyMs: 18,
    ptap: {
      currentLevelLiters: 24960,
      maxCapacityLiters: 32000,
      percentage: 78.0,
      automaticFillingActive: true,
      instantFlowRateLmin: 113.5,
      dailyVolumeAccumulatedLiters: 18420,
      flowHistory30Min: [
        { time: '16:00', flow: 110.2 },
        { time: '16:05', flow: 112.4 },
        { time: '16:10', flow: 114.1 },
        { time: '16:15', flow: 111.8 },
        { time: '16:20', flow: 113.5 },
        { time: '16:25', flow: 115.0 },
        { time: '16:30', flow: 113.5 },
      ],
    },
    actuators: {
      mainPumpOn: true,
      autoFillingActive: true,
      emergencyStop: false,
    },
    kpis: {
      iancPercent: 12.4,
      iancReductionTrend: -1.8,
      earPercent: 88.5,
      monthlySavingsCop: 190230,
      reusedWaterLitersPerDay: 13000,
    },
    ptar: {
      rawWastewaterInflowLh: 1450,
      tertiaryFilteredOutflowLh: 1380,
      filterSaturationPercent: 42,
      historyFlowComparison: [
        { time: '06:00', servidasIn: 1200, filtradaOut: 1150 },
        { time: '08:00', servidasIn: 1550, filtradaOut: 1480 },
        { time: '10:00', servidasIn: 1800, filtradaOut: 1720 },
        { time: '12:00', servidasIn: 1650, filtradaOut: 1590 },
        { time: '14:00', servidasIn: 1400, filtradaOut: 1350 },
        { time: '16:00', servidasIn: 1450, filtradaOut: 1380 },
      ],
    },
    irrigationZones: [
      { id: 1, name: 'Zona 1 — Cañón Norte', status: 'PROGRAMADO', scheduledTime: '02:00 AM', soilMoisturePercent: 64, manualOverride: false },
      { id: 2, name: 'Zona 2 — Cañón Nororiente', status: 'PROGRAMADO', scheduledTime: '02:00 AM', soilMoisturePercent: 58, manualOverride: false },
      { id: 3, name: 'Zona 3 — Cañón Suroriente', status: 'INACTIVO', scheduledTime: '02:30 AM', soilMoisturePercent: 71, manualOverride: false },
      { id: 4, name: 'Zona 4 — Cañón Sur', status: 'PROGRAMADO', scheduledTime: '02:30 AM', soilMoisturePercent: 52, manualOverride: false },
      { id: 5, name: 'Zona 5 — Cañón Suroccidente', status: 'INACTIVO', scheduledTime: '03:00 AM', soilMoisturePercent: 68, manualOverride: false },
      { id: 6, name: 'Zona 6 — Cañón Noroccidente', status: 'PROGRAMADO', scheduledTime: '03:00 AM', soilMoisturePercent: 60, manualOverride: false },
    ],
    historical: {
      timeSeriesConsumption: [
        { period: 'Ene', freshWaterAljibes: 450000, reusedWastewater: 310000 },
        { period: 'Feb', freshWaterAljibes: 430000, reusedWastewater: 335000 },
        { period: 'Mar', freshWaterAljibes: 410000, reusedWastewater: 360000 },
        { period: 'Abr', freshWaterAljibes: 390000, reusedWastewater: 375000 },
        { period: 'May', freshWaterAljibes: 370000, reusedWastewater: 390000 },
        { period: 'Jun', freshWaterAljibes: 350000, reusedWastewater: 410000 },
      ],
    },
    alerts: [
      { id: '1', timestamp: '16:28:45', level: 'info', message: 'Tanque PTAP alcanzó el 78% — Bomba estabilizada en régimen optimizado', source: 'ESP32 Control' },
      { id: '2', timestamp: '16:20:10', level: 'info', message: 'Conexión Wi-Fi de baja latencia restablecida con ESP32 PTAP (18ms)', source: 'Network IoT' },
      { id: '3', timestamp: '15:45:00', level: 'warning', message: 'Filtro Terciario PTAR (Grava/Arena/Carbón): Saturación al 42% (Mantenimiento preventivo sugerido en 15 días)', source: 'PTAR Audit' },
      { id: '4', timestamp: '02:00:12', level: 'info', message: 'Ciclo de Riego Perimetral Nocturno completado con exito en Zonas 1 y 2', source: 'Irrigation Controller' },
    ],
  };

  constructor() {
    this.startLoop();
  }

  private startLoop() {
    if (this.timer) clearInterval(this.timer);
    this.timer = window.setInterval(() => {
      if (!this.isSimulationRunning) return;
      this.tick();
    }, 1500);
  }

  private tick() {
    const { actuators, ptap, isIotConnected } = this.state;
    if (!isIotConnected) return;

    let newFlow = ptap.instantFlowRateLmin;
    let newLevel = ptap.currentLevelLiters;

    if (actuators.emergencyStop) {
      newFlow = 0;
    } else if (actuators.mainPumpOn) {
      // Small realistic variation around 111 - 116 L/min
      const deltaFlow = (Math.random() - 0.48) * 1.8;
      newFlow = Math.max(90, Math.min(130, newFlow + deltaFlow));

      // Level fluctuates slightly
      if (actuators.autoFillingActive) {
        newLevel = Math.min(32000, newLevel + Math.random() * 3);
      } else {
        newLevel = Math.max(1000, newLevel - Math.random() * 4);
      }
    } else {
      newFlow = Math.max(0, newFlow - 5);
    }

    const percentage = Number(((newLevel / 32000) * 100).toFixed(1));
    const dailyVolume = ptap.dailyVolumeAccumulatedLiters + (newFlow / 60) * 1.5;
    const latency = Math.floor(14 + Math.random() * 15);

    // Update state
    this.state = {
      ...this.state,
      iotLatencyMs: latency,
      ptap: {
        ...ptap,
        currentLevelLiters: Math.round(newLevel),
        percentage,
        instantFlowRateLmin: Number(newFlow.toFixed(1)),
        dailyVolumeAccumulatedLiters: Math.round(dailyVolume),
      },
    };

    this.notify();
  }

  private notify() {
    this.listeners.forEach((listener) => listener({ ...this.state }));
  }

  public subscribe(listener: (data: FullSystemTelemetry) => void): () => void {
    this.listeners.add(listener);
    // Emit immediate current state
    listener({ ...this.state });
    return () => {
      this.listeners.delete(listener);
    };
  }

  public updateActuators(partial: Partial<ActuatorState>) {
    const newActuators = { ...this.state.actuators, ...partial };
    
    // If emergency stop activated, shut down pump
    if (partial.emergencyStop) {
      newActuators.mainPumpOn = false;
      
      const newAlert: OperationalAlert = {
        id: Date.now().toString(),
        timestamp: new Date().toLocaleTimeString('es-CO', { hour12: false }),
        level: 'critical',
        message: '🚨 PARADA DE EMERGENCIA ACTIVADA MANUALMENTE: Bomba PTAP desenergizada.',
        source: 'Operario Panel',
      };

      this.state.alerts = [newAlert, ...this.state.alerts.slice(0, 9)];
    } else if (partial.emergencyStop === false && this.state.actuators.emergencyStop) {
      const newAlert: OperationalAlert = {
        id: Date.now().toString(),
        timestamp: new Date().toLocaleTimeString('es-CO', { hour12: false }),
        level: 'info',
        message: 'Reinicio de Parada de Emergencia: Sistema PTAP en Standby listo para rearme.',
        source: 'Operario Panel',
      };
      this.state.alerts = [newAlert, ...this.state.alerts.slice(0, 9)];
    }

    this.state = {
      ...this.state,
      actuators: newActuators,
    };
    this.notify();
  }

  public toggleZoneOverride(zoneId: number) {
    const updatedZones = this.state.irrigationZones.map((z) => {
      if (z.id === zoneId) {
        const nextStatus = z.status === 'REGANDO' ? 'INACTIVO' : 'REGANDO';
        return {
          ...z,
          status: nextStatus as any,
          manualOverride: !z.manualOverride,
        };
      }
      return z;
    });

    this.state = {
      ...this.state,
      irrigationZones: updatedZones,
    };
    this.notify();
  }

  public setSimulationPause(paused: boolean) {
    this.isSimulationRunning = !paused;
  }
}

export const mockTelemetryEngine = new MockTelemetryEngine();
