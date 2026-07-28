import React from 'react';
import { cn } from '../../utils/formatters';

export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'outline' | 'ghost';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  className,
  disabled,
  ...props
}) => {
  const variantStyles: Record<ButtonVariant, string> = {
    primary: 'bg-[#0F172A] text-white hover:bg-[#1E293B] border-transparent shadow-xs font-medium',
    secondary: 'bg-[#2563EB] text-white hover:bg-[#1D4ED8] border-transparent shadow-xs font-medium',
    danger: 'bg-[#DC2626] text-white hover:bg-[#B91C1C] border-transparent shadow-xs font-medium',
    outline: 'bg-white text-[#0F172A] border-[#CBD5E1] hover:bg-[#F8FAFC] font-medium',
    ghost: 'bg-transparent text-[#475569] hover:text-[#0F172A] hover:bg-[#F1F5F9] border-transparent font-medium',
  };

  const sizeStyles = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-5 py-2.5 text-base',
  };

  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded border transition-colors duration-150 active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer',
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      disabled={disabled}
      {...props}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </button>
  );
};
