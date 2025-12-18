import { Package } from '@/types/package';
import { STATUS_INFO, STATUS_ORDER, isStatusCompleted, isStatusActive } from '@/data/mockData';
import { statusIcons, statusColors } from '@/utils/statusUtils';
import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';

interface TrackingTimelineProps {
  package_: Package;
  compact?: boolean;
}

export function TrackingTimeline({ package_, compact = false }: TrackingTimelineProps) {
  const currentStatus = package_.status;

  if (compact) {
    // Compact version shows only key statuses
    const keyStatuses = ['ordered', 'ready', 'collected', 'in_delivery', 'delivered'] as const;
    
    return (
      <div className="flex items-center justify-between gap-2">
        {keyStatuses.map((status, index) => {
          const isCompleted = isStatusCompleted(currentStatus, status);
          const isActive = isStatusActive(currentStatus, status);
          const Icon = statusIcons[status];
          
          return (
            <div key={status} className="flex items-center flex-1">
              <div className="flex flex-col items-center">
                <div
                  className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500",
                    isCompleted && "gradient-primary text-primary-foreground shadow-glow",
                    isActive && "gradient-primary text-primary-foreground animate-status-pulse shadow-glow",
                    !isCompleted && !isActive && "bg-muted text-muted-foreground"
                  )}
                >
                  {isCompleted && !isActive ? (
                    <Check className="w-5 h-5" />
                  ) : (
                    <Icon className="w-5 h-5" />
                  )}
                </div>
                <span className={cn(
                  "text-xs mt-2 text-center font-medium",
                  isCompleted || isActive ? "text-foreground" : "text-muted-foreground"
                )}>
                  {STATUS_INFO[status].label}
                </span>
              </div>
              {index < keyStatuses.length - 1 && (
                <div className={cn(
                  "flex-1 h-1 mx-2 rounded-full transition-all duration-500",
                  isStatusCompleted(currentStatus, keyStatuses[index + 1]) 
                    ? "gradient-primary" 
                    : "bg-muted"
                )} />
              )}
            </div>
          );
        })}
      </div>
    );
  }

  // Full timeline
  return (
    <div className="relative">
      {STATUS_ORDER.map((status, index) => {
        const isCompleted = isStatusCompleted(currentStatus, status);
        const isActive = isStatusActive(currentStatus, status);
        const Icon = statusIcons[status];
        const info = STATUS_INFO[status];
        const historyItem = package_.statusHistory.find(h => h.status === status);

        return (
          <div
            key={status}
            className={cn(
              "flex gap-4 pb-8 last:pb-0 animate-slide-up opacity-0",
              `delay-${(index % 5 + 1) * 100}`
            )}
            style={{ animationDelay: `${index * 50}ms`, animationFillMode: 'forwards' }}
          >
            {/* Timeline line and dot */}
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  "w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 z-10",
                  isCompleted && "gradient-primary text-primary-foreground shadow-glow",
                  isActive && "gradient-primary text-primary-foreground animate-status-pulse shadow-glow",
                  !isCompleted && !isActive && "bg-muted text-muted-foreground"
                )}
              >
                {isCompleted && !isActive ? (
                  <Check className="w-6 h-6" />
                ) : (
                  <Icon className="w-6 h-6" />
                )}
              </div>
              {index < STATUS_ORDER.length - 1 && (
                <div
                  className={cn(
                    "w-0.5 flex-1 mt-2 rounded-full transition-all duration-500",
                    isStatusCompleted(currentStatus, STATUS_ORDER[index + 1])
                      ? "gradient-primary"
                      : "bg-muted"
                  )}
                />
              )}
            </div>

            {/* Content */}
            <div className="flex-1 pt-1">
              <h4 className={cn(
                "font-semibold text-lg",
                isCompleted || isActive ? "text-foreground" : "text-muted-foreground"
              )}>
                {info.label}
              </h4>
              <p className={cn(
                "text-sm mt-1",
                isCompleted || isActive ? "text-muted-foreground" : "text-muted-foreground/60"
              )}>
                {info.description}
              </p>
              {historyItem && (
                <p className="text-xs text-muted-foreground mt-2 flex items-center gap-2">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary" />
                  {historyItem.timestamp.toLocaleString()}
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
