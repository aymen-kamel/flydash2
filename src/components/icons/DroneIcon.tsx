import { cn } from '@/lib/utils';

interface DroneIconProps {
  className?: string;
  animated?: boolean;
}

export function DroneIcon({ className, animated = false }: DroneIconProps) {
  return (
    <svg 
      viewBox="0 0 64 64" 
      className={cn("w-full h-full", className)}
      fill="none"
    >
      {/* Propeller arms */}
      <g className="stroke-current" strokeWidth="2">
        <line x1="32" y1="32" x2="12" y2="12" />
        <line x1="32" y1="32" x2="52" y2="12" />
        <line x1="32" y1="32" x2="12" y2="52" />
        <line x1="32" y1="32" x2="52" y2="52" />
      </g>
      
      {/* Propellers */}
      <g className={cn(animated && "animate-propeller")} style={{ transformOrigin: '12px 12px' }}>
        <ellipse cx="12" cy="12" rx="8" ry="3" className="fill-primary/60" />
        <ellipse cx="12" cy="12" rx="3" ry="8" className="fill-primary/60" />
      </g>
      <g className={cn(animated && "animate-propeller")} style={{ transformOrigin: '52px 12px' }}>
        <ellipse cx="52" cy="12" rx="8" ry="3" className="fill-primary/60" />
        <ellipse cx="52" cy="12" rx="3" ry="8" className="fill-primary/60" />
      </g>
      <g className={cn(animated && "animate-propeller")} style={{ transformOrigin: '12px 52px' }}>
        <ellipse cx="12" cy="52" rx="8" ry="3" className="fill-primary/60" />
        <ellipse cx="12" cy="52" rx="3" ry="8" className="fill-primary/60" />
      </g>
      <g className={cn(animated && "animate-propeller")} style={{ transformOrigin: '52px 52px' }}>
        <ellipse cx="52" cy="52" rx="8" ry="3" className="fill-primary/60" />
        <ellipse cx="52" cy="52" rx="3" ry="8" className="fill-primary/60" />
      </g>
      
      {/* Motor housings */}
      <circle cx="12" cy="12" r="4" className="fill-muted stroke-primary" strokeWidth="1" />
      <circle cx="52" cy="12" r="4" className="fill-muted stroke-primary" strokeWidth="1" />
      <circle cx="12" cy="52" r="4" className="fill-muted stroke-primary" strokeWidth="1" />
      <circle cx="52" cy="52" r="4" className="fill-muted stroke-primary" strokeWidth="1" />
      
      {/* Central body */}
      <rect x="24" y="26" width="16" height="12" rx="3" className="fill-card stroke-primary" strokeWidth="1.5" />
      
      {/* Camera/sensor */}
      <circle cx="32" cy="32" r="3" className="fill-primary" />
      <circle cx="32" cy="32" r="1.5" className="fill-primary-foreground" />
      
      {/* LED indicators */}
      <circle cx="26" cy="29" r="1" className="fill-secondary animate-pulse" />
      <circle cx="38" cy="29" r="1" className="fill-accent animate-pulse" />
      
      {/* Package holder */}
      <rect x="28" y="38" width="8" height="6" rx="1" className="fill-muted stroke-primary/50" strokeWidth="0.5" />
    </svg>
  );
}

export function DroneIconSimple({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn("w-full h-full", className)} fill="none" stroke="currentColor" strokeWidth="1.5">
      {/* Arms */}
      <line x1="12" y1="12" x2="4" y2="4" />
      <line x1="12" y1="12" x2="20" y2="4" />
      <line x1="12" y1="12" x2="4" y2="20" />
      <line x1="12" y1="12" x2="20" y2="20" />
      
      {/* Propeller circles */}
      <circle cx="4" cy="4" r="2.5" className="fill-primary/20" />
      <circle cx="20" cy="4" r="2.5" className="fill-primary/20" />
      <circle cx="4" cy="20" r="2.5" className="fill-primary/20" />
      <circle cx="20" cy="20" r="2.5" className="fill-primary/20" />
      
      {/* Body */}
      <rect x="9" y="10" width="6" height="4" rx="1" className="fill-current" />
    </svg>
  );
}
