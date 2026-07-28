import React from 'react';
import { cn } from '../../utils/formatters';

interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
  activeColor?: 'green' | 'blue';
}

export const Toggle: React.FC<ToggleProps> = ({
  checked,
  onChange,
  label,
  disabled = false,
  activeColor = 'green',
}) => {
  const activeBg = activeColor === 'green' ? 'bg-[#16A34A]' : 'bg-[#2563EB]';

  return (
    <label
      className={cn(
        'inline-flex items-center gap-3 cursor-pointer select-none',
        disabled && 'opacity-40 cursor-not-allowed'
      )}
    >
      <div className="relative">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => !disabled && onChange(e.target.checked)}
          disabled={disabled}
          className="sr-only"
        />
        <div
          className={cn(
            'w-11 h-6 rounded-full transition-colors duration-200 border border-[#CBD5E1]',
            checked ? activeBg : 'bg-[#E2E8F0]'
          )}
        />
        <div
          className={cn(
            'absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white transition-transform duration-200 shadow-xs',
            checked && 'translate-x-5'
          )}
        />
      </div>
      {label && (
        <span className="text-xs font-medium text-[#0F172A]">
          {label}
        </span>
      )}
    </label>
  );
};
