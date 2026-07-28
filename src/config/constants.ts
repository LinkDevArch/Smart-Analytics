export const SYSTEM_CONFIG = {
  APP_NAME: 'Smart Analytics',
  INSTITUTION: 'UNIAJC Sede Sur',
  SUBTITLE: 'Gestión Hídrica & Economía Circular',
  PTAP_MAX_CAPACITY_LITERS: 32000,
  UPDATE_INTERVAL_MS: 1500, // 1.5 seconds telemetry update loop
} as const;

export const COLOR_PALETTE = {
  bgApp: '#F8F9FA',
  bgCard: '#FFFFFF',
  borderLight: '#E0E0E0',
  borderDefault: '#CED4DA',
  textPrimary: '#1D2D44',
  textSecondary: '#495057',
  textMuted: '#6C757D',
  primaryNavy: '#0B2545',
  accentSlate: '#134074',
  accentBlue: '#0077B6',
  reusedWaterGreen: '#2E7D32',
  statusActive: '#2E7D32',
  statusWarning: '#E65100',
  statusCritical: '#C62828',
} as const;
