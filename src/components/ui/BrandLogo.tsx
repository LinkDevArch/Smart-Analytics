import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  showText = false,
  className = '',
}) => {
  const iconDimensions = {
    sm: 'w-8 h-8 p-1.5',
    md: 'w-10 h-10 p-2',
    lg: 'w-14 h-14 p-2.5',
  };

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Light Clean Vector Emblem Container */}
      <div
        className={`${iconDimensions[size]} shrink-0 rounded-lg bg-[#EFF6FF] border border-[#DBEAFE] flex items-center justify-center shadow-2xs`}
      >
        <svg
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          {/* Outer Hydro Drop */}
          <path
            d="M16 3.5C16 3.5 8.5 12 8.5 18C8.5 22.1421 11.8579 25.5 16 25.5C20.1421 25.5 23.5 22.1421 23.5 18C23.5 12 16 3.5 16 3.5Z"
            fill="#2563EB"
            fillOpacity="0.12"
            stroke="#2563EB"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />

          {/* Inner Circular Economy Arc */}
          <path
            d="M12 19.5C12.8 21.2 14.3 22.2 16 22.2C18.3196 22.2 20.2 20.3196 20.2 18C20.2 16.4 19.3 15 18 14.2"
            stroke="#16A34A"
            strokeWidth="2.2"
            strokeLinecap="round"
          />

          {/* Smart Telemetry Node */}
          <circle cx="16" cy="18" r="2.5" fill="#2563EB" />
          <circle cx="16" cy="18" r="4.5" stroke="#2563EB" strokeWidth="1" strokeDasharray="2 2" />
        </svg>
      </div>

      {showText && (
        <div>
          <h1 className="text-base font-bold text-[#0F172A] leading-tight tracking-tight">
            Smart Analytics
          </h1>
          <p className="text-xs text-[#64748B] font-normal">
            UNIAJC Sede Sur — Monitoreo Hídrico
          </p>
        </div>
      )}
    </div>
  );
};
