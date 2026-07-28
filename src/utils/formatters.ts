import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatLiters(value: number): string {
  return `${new Intl.NumberFormat('es-CO').format(Math.round(value))} L`;
}

export function formatFlowRate(value: number): string {
  return `${new Intl.NumberFormat('es-CO', { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(value)} L/min`;
}

export function formatFlowRateLh(value: number): string {
  return `${new Intl.NumberFormat('es-CO', { minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(value)} L/h`;
}

export function formatCOP(value: number): string {
  return `$${new Intl.NumberFormat('es-CO').format(value)} COP/mes`;
}

export function formatPercent(value: number, decimals: number = 1): string {
  return `${value.toFixed(decimals)}%`;
}
