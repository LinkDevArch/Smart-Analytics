import React from 'react';
import { cn } from '../../utils/formatters';

export type BadgeVariant = 'success' | 'warning' | 'danger' | 'info' | 'neutral';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
  dot?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'neutral',
  className,
  dot = false,
}) => {
  const variantStyles: Record<BadgeVariant, string> = {
    success: 'bg-[#F0FDF4] text-[#166534] border-[#DCFCE7]',
    warning: 'bg-[#FFFBEB] text-[#B45309] border-[#FEF3C7]',
    danger: 'bg-[#FEF2F2] text-[#991B1B] border-[#FEE2E2]',
    info: 'bg-[#EFF6FF] text-[#1E40AF] border-[#DBEAFE]',
    neutral: 'bg-[#F1F5F9] text-[#475569] border-[#E2E8F0]',
  };

  const dotColors: Record<BadgeVariant, string> = {
    success: 'bg-[#16A34A]',
    warning: 'bg-[#D97706]',
    danger: 'bg-[#DC2626]',
    info: 'bg-[#2563EB]',
    neutral: 'bg-[#64748B]',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-medium rounded border',
        variantStyles[variant],
        className
      )}
    >
      {dot && (
        <span className={cn('w-1.5 h-1.5 rounded-full shrink-0', dotColors[variant])} />
      )}
      {children}
    </span>
  );
};
