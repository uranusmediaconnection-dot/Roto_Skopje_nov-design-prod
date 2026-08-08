import React from "react";

interface LogoProps {
  className?: string;
  showText?: boolean;
  size?: "sm" | "md" | "lg";
}

export const Logo: React.FC<LogoProps> = ({
  className = "",
  showText = true,
  size = "md",
}) => {
  const iconSizes = {
    sm: "h-8 w-8",
    md: "h-10 w-10",
    lg: "h-12 w-12",
  };

  const textSizes = {
    sm: { main: "text-lg", sub: "text-[9px]" },
    md: { main: "text-xl", sub: "text-[10px]" },
    lg: { main: "text-2xl", sub: "text-[11px]" },
  };

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* Brand Icon Badge */}
      <div className={`relative flex items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-slate-900 p-2 shadow-lg shadow-indigo-500/25 border border-indigo-400/30 group ${iconSizes[size]}`}>
        {/* LED Truck Icon */}
        <svg
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full transform transition-transform group-hover:scale-110 duration-300"
        >
          {/* Glowing Background Screen Grid */}
          <rect x="3" y="5" width="18" height="13" rx="2" fill="url(#screenGrad)" stroke="#818cf8" strokeWidth="1.2" />
          
          {/* LED Matrix Dots inside screen */}
          <circle cx="7" cy="8" r="0.8" fill="#a5b4fc" />
          <circle cx="12" cy="8" r="0.8" fill="#38bdf8" />
          <circle cx="17" cy="8" r="0.8" fill="#a5b4fc" />
          <circle cx="7" cy="11" r="0.8" fill="#38bdf8" />
          <circle cx="12" cy="11" r="0.8" fill="#f43f5e" />
          <circle cx="17" cy="11" r="0.8" fill="#38bdf8" />
          <circle cx="7" cy="14" r="0.8" fill="#a5b4fc" />
          <circle cx="12" cy="14" r="0.8" fill="#38bdf8" />
          <circle cx="17" cy="14" r="0.8" fill="#a5b4fc" />

          {/* Truck Body & Cabin */}
          <path d="M2 18H23V23H2V18Z" fill="#1e1b4b" stroke="#6366f1" strokeWidth="1.2" />
          <path d="M23 19.5H27.5L30 22V25H23V19.5Z" fill="#312e81" stroke="#818cf8" strokeWidth="1.2" />
          <path d="M25 20.5H27.5L28.8 22H25V20.5Z" fill="#38bdf8" />

          {/* Wheels */}
          <circle cx="7" cy="25" r="2.5" fill="#0f172a" stroke="#a5b4fc" strokeWidth="1.2" />
          <circle cx="7" cy="25" r="1" fill="#38bdf8" />
          <circle cx="20" cy="25" r="2.5" fill="#0f172a" stroke="#a5b4fc" strokeWidth="1.2" />
          <circle cx="20" cy="25" r="1" fill="#38bdf8" />
          <circle cx="26" cy="25" r="2.5" fill="#0f172a" stroke="#a5b4fc" strokeWidth="1.2" />
          <circle cx="26" cy="25" r="1" fill="#38bdf8" />

          {/* Broadcast signal waves */}
          <path d="M22 6C24 7.5 25 9.5 25 11.5" stroke="#38bdf8" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M24 3.5C27 5.5 28.5 8.5 28.5 11.5" stroke="#818cf8" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />

          <defs>
            <linearGradient id="screenGrad" x1="3" y1="5" x2="21" y2="18" gradientUnits="userSpaceOnUse">
              <stop stopColor="#1e1b4b" />
              <stop offset="0.5" stopColor="#312e81" />
              <stop offset="1" stopColor="#4338ca" />
            </linearGradient>
          </defs>
        </svg>

        {/* Live status dot */}
        <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500 border border-slate-900"></span>
        </span>
      </div>

      {/* Brand Text Typography */}
      {showText && (
        <div className="flex flex-col leading-none">
          <div className="flex items-center gap-1">
            <span className={`section-heading font-black tracking-tight text-[var(--text-primary)] ${textSizes[size].main}`}>
              ROTO
            </span>
            <span className={`font-sans font-black tracking-widest text-indigo-500 uppercase ${textSizes[size].main}`}>
              SKOPJE
            </span>
          </div>
          <span className={`font-semibold tracking-wider text-[var(--text-tertiary)] uppercase mt-0.5 ${textSizes[size].sub}`}>
            MOBILE LED BILLBOARDS
          </span>
        </div>
      )}
    </div>
  );
};

export default Logo;
