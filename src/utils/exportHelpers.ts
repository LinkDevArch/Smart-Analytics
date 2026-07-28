import type { FullSystemTelemetry } from '../types';

export function exportTelemetryToCSV(telemetry: FullSystemTelemetry) {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  
  let csvContent = "data:text/csv;charset=utf-8,";
  csvContent += "SMART ANALYTICS - UNIAJC SEDE SUR - REPORTING DATA\n";
  csvContent += `Generated At,${new Date().toLocaleString('es-CO')}\n\n`;
  
  csvContent += "=== PTAP TELEMETRY ===\n";
  csvContent += "Metric,Value,Unit\n";
  csvContent += `Current Tank Level,${telemetry.ptap.currentLevelLiters},L\n`;
  csvContent += `Max Capacity,${telemetry.ptap.maxCapacityLiters},L\n`;
  csvContent += `Level Percentage,${telemetry.ptap.percentage},%\n`;
  csvContent += `Instant Flow Rate,${telemetry.ptap.instantFlowRateLmin},L/min\n`;
  csvContent += `Daily Volume Accumulated,${telemetry.ptap.dailyVolumeAccumulatedLiters},L\n\n`;

  csvContent += "=== EXECUTIVE KPIS ===\n";
  csvContent += `IANC (Water Loss Index),${telemetry.kpis.iancPercent},%\n`;
  csvContent += `EAR (Irrigation Efficiency),${telemetry.kpis.earPercent},%\n`;
  csvContent += `Monthly Savings,${telemetry.kpis.monthlySavingsCop},COP\n`;
  csvContent += `Reused Wastewater Daily,${telemetry.kpis.reusedWaterLitersPerDay},L/day\n\n`;

  csvContent += "=== IRRIGATION ZONES (PERIMETER) ===\n";
  csvContent += "Zone ID,Zone Name,Status,Scheduled Time,Soil Moisture %\n";
  telemetry.irrigationZones.forEach((z) => {
    csvContent += `${z.id},"${z.name}",${z.status},${z.scheduledTime},${z.soilMoisturePercent}%\n`;
  });

  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", `smart_analytics_export_${timestamp}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function exportTelemetryToPDF() {
  window.print();
}
