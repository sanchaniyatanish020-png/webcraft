import { useId } from 'react';

export default function BrandLogo({ showTagline = false, className = '' }) {
  const gradId = useId();

  return (
    <div className={`inline-flex items-center gap-1.5 ${className}`}>
      <svg
        width="36"
        height="24"
        viewBox="3 5 57 27"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-6 w-auto shrink-0 sm:h-7"
      >
        <defs>
          <linearGradient id={gradId} x1="16" y1="30" x2="36" y2="10" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#D4D4D8" />
            <stop offset="45%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#E4E4E7" />
          </linearGradient>
        </defs>

        {/* Left downward stroke */}
        <polygon points="4,10 15,10 25,31 15,31" fill="#FFFFFF" />
        {/* Inner upward fold */}
        <polygon points="15,31 24,10 34,10 25,31" fill={`url(#${gradId})`} />
        {/* Center downward fold */}
        <polygon points="24,10 34,10 43,31 34,31" fill="#FFFFFF" />
        {/* Right upward stroke */}
        <polygon points="36,31 44,17 53,17 45,31" fill="#FFFFFF" />
        {/* Orange upward-right arrow tip */}
        <polygon points="40,14 59,6 54,25 50,15" fill="#FF6B2C" />
      </svg>

      <div className="flex flex-col items-start leading-none">
        <span className="font-display text-lg font-bold tracking-tight text-white sm:text-xl">
          WEB<span className="text-[#FF6B2C]">CRAFT</span>
        </span>
        {showTagline && (
          <span className="mt-1 flex items-center gap-1.5 text-[9px] font-medium tracking-[0.18em] text-[#A1A1AA]">
            <span>DESIGN</span>
            <span className="h-1 w-1 rounded-full bg-[#FF6B2C]" aria-hidden="true" />
            <span>DEVELOP</span>
            <span className="h-1 w-1 rounded-full bg-[#FF6B2C]" aria-hidden="true" />
            <span>GROW</span>
          </span>
        )}
      </div>
    </div>
  );
}
