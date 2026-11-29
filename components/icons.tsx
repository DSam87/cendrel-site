type IconProps = {
  className?: string;
  strokeWidth?: number;
};

function base() {
  return {
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    viewBox: "0 0 24 24",
    "aria-hidden": true as const,
  };
}

export function ArrowRight({ className, strokeWidth = 2 }: IconProps) {
  return (
    <svg {...base()} className={className} strokeWidth={strokeWidth} aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export function ArrowUpRight({ className, strokeWidth = 2 }: IconProps) {
  return (
    <svg {...base()} className={className} strokeWidth={strokeWidth} aria-hidden="true">
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

export function Check({ className, strokeWidth = 2.5 }: IconProps) {
  return (
    <svg {...base()} className={className} strokeWidth={strokeWidth} aria-hidden="true">
      <path d="m5 12.5 4.5 4.5L19 7" />
    </svg>
  );
}

export function Menu({ className, strokeWidth = 2 }: IconProps) {
  return (
    <svg {...base()} className={className} strokeWidth={strokeWidth} aria-hidden="true">
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </svg>
  );
}

export function X({ className, strokeWidth = 2 }: IconProps) {
  return (
    <svg {...base()} className={className} strokeWidth={strokeWidth} aria-hidden="true">
      <path d="M6 6l12 12" />
      <path d="M18 6 6 18" />
    </svg>
  );
}

export function ChevronDown({ className, strokeWidth = 2 }: IconProps) {
  return (
    <svg {...base()} className={className} strokeWidth={strokeWidth} aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function Star({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      stroke="none"
      aria-hidden="true"
    >
      <path d="M12 2.6l2.83 5.9 6.5.85-4.8 4.55 1.25 6.44L12 17.15l-5.78 3.09 1.25-6.44-4.8-4.55 6.5-.85L12 2.6z" />
    </svg>
  );
}

export function Monitor({ className, strokeWidth = 1.75 }: IconProps) {
  return (
    <svg {...base()} className={className} strokeWidth={strokeWidth} aria-hidden="true">
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M8 20h8" />
      <path d="M12 16v4" />
    </svg>
  );
}

export function MapPin({ className, strokeWidth = 1.75 }: IconProps) {
  return (
    <svg {...base()} className={className} strokeWidth={strokeWidth} aria-hidden="true">
      <path d="M12 21.5S5 15.9 5 10.4a7 7 0 1 1 14 0c0 5.5-7 11.1-7 11.1z" />
      <circle cx="12" cy="10.4" r="2.5" />
    </svg>
  );
}

export function Search({ className, strokeWidth = 1.75 }: IconProps) {
  return (
    <svg {...base()} className={className} strokeWidth={strokeWidth} aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m20.5 20.5-4.6-4.6" />
    </svg>
  );
}


export function Layers({ className, strokeWidth = 1.75 }: IconProps) {
  return (
    <svg {...base()} className={className} strokeWidth={strokeWidth} aria-hidden="true">
      <path d="m12 3 9 5-9 5-9-5 9-5z" />
      <path d="m3.5 13.2 8.5 4.7 8.5-4.7" />
      <path d="m3.5 17 8.5 4.7L20.5 17" />
    </svg>
  );
}

export function TrendingUp({ className, strokeWidth = 1.75 }: IconProps) {
  return (
    <svg {...base()} className={className} strokeWidth={strokeWidth} aria-hidden="true">
      <path d="m3 16.5 6-6 4 4 8-8.5" />
      <path d="M15.5 6H21v5.5" />
    </svg>
  );
}

export function Compass({ className, strokeWidth = 1.75 }: IconProps) {
  return (
    <svg {...base()} className={className} strokeWidth={strokeWidth} aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="m15.5 8.5-2.2 4.8-4.8 2.2 2.2-4.8 4.8-2.2z" />
    </svg>
  );
}

export function Sparkles({ className, strokeWidth = 1.75 }: IconProps) {
  return (
    <svg {...base()} className={className} strokeWidth={strokeWidth} aria-hidden="true">
      <path d="M12 3.5 13.6 8l4.5 1.6-4.5 1.6L12 15.7l-1.6-4.5L5.9 9.6 10.4 8 12 3.5z" />
      <path d="m18.5 15.5.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2z" />
    </svg>
  );
}

export function ShieldCheck({ className, strokeWidth = 1.75 }: IconProps) {
  return (
    <svg {...base()} className={className} strokeWidth={strokeWidth} aria-hidden="true">
      <path d="M12 3 5 5.8v5.4c0 4.6 3 7.9 7 9.3 4-1.4 7-4.7 7-9.3V5.8L12 3z" />
      <path d="m9 11.8 2.1 2.1 3.9-4" />
    </svg>
  );
}
export function FileText({ className, strokeWidth = 1.75 }: IconProps) {
  return (
    <svg {...base()} className={className} strokeWidth={strokeWidth} aria-hidden="true">
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5z" />
      <path d="M14 3v5h5" />
      <path d="M9 13h6" />
      <path d="M9 17h4" />
    </svg>
  );
}

export function Mail({ className, strokeWidth = 1.75 }: IconProps) {
  return (
    <svg {...base()} className={className} strokeWidth={strokeWidth} aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m3.5 6.5 8.5 6 8.5-6" />
    </svg>
  );
}

export function Clock({ className, strokeWidth = 1.75 }: IconProps) {
  return (
    <svg {...base()} className={className} strokeWidth={strokeWidth} aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  );
}

export function Globe({ className, strokeWidth = 1.75 }: IconProps) {
  return (
    <svg {...base()} className={className} strokeWidth={strokeWidth} aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17" />
      <path d="M12 3.5c2.3 2.5 3.6 5.3 3.6 8.5s-1.3 6-3.6 8.5c-2.3-2.5-3.6-5.3-3.6-8.5s1.3-6 3.6-8.5z" />
    </svg>
  );
}

export function Users({ className, strokeWidth = 1.75 }: IconProps) {
  return (
    <svg {...base()} className={className} strokeWidth={strokeWidth} aria-hidden="true">
      <circle cx="9" cy="8.5" r="3.2" />
      <path d="M3.5 19.5c.5-3.2 2.9-5.5 5.5-5.5s5 2.3 5.5 5.5" />
      <circle cx="16.8" cy="9.3" r="2.6" />
      <path d="M17.5 14.2c2 .5 3.4 2.1 3.9 4.6" />
    </svg>
  );
}

export function Download({ className, strokeWidth = 1.75 }: IconProps) {
  return (
    <svg {...base()} className={className} strokeWidth={strokeWidth} aria-hidden="true">
      <path d="M12 4v11" />
      <path d="m7.5 11 4.5 4.5L16.5 11" />
      <path d="M4.5 20h15" />
    </svg>
  );
}

export function Heart({ className, strokeWidth = 1.75 }: IconProps) {
  return (
    <svg {...base()} className={className} strokeWidth={strokeWidth} aria-hidden="true">
      <path d="M12 20.5s-7.5-4.7-9.2-9.9C1.7 7.2 3.8 4 7.2 4c2 0 3.6 1.1 4.8 2.7C13.2 5.1 14.8 4 16.8 4c3.4 0 5.5 3.2 4.4 6.6-1.7 5.2-9.2 9.9-9.2 9.9z" />
    </svg>
  );
}

export function PencilRuler({ className, strokeWidth = 1.75 }: IconProps) {
  return (
    <svg {...base()} className={className} strokeWidth={strokeWidth} aria-hidden="true">
      <path d="m14.5 5.5 4 4L8 20H4v-4l10.5-10.5z" />
      <path d="m12.5 7.5 4 4" />
    </svg>
  );
}
