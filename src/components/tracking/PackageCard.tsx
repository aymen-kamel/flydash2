import { Package } from '@/types/package';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { STATUS_INFO } from '@/data/mockData';
import { TrackingTimeline } from './TrackingTimeline';
import { DroneIconSimple } from '@/components/icons/DroneIcon';
import { 
  Package as PackageIcon, 
  MapPin, 
  Clock, 
  Phone, 
  Navigation,
  User,
  Radio,
  Zap
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface PackageCardProps {
  package_: Package;
  onTrack?: () => void;
  expanded?: boolean;
}

export function PackageCard({ package_, onTrack, expanded = false }: PackageCardProps) {
  const statusInfo = STATUS_INFO[package_.status];
  const isDelivered = package_.status === 'delivered';
  const isInTransit = ['in_delivery', 'nearby', 'arrived'].includes(package_.status);

  return (
    <Card variant={expanded ? "elevated" : "default"} className={cn(
      "overflow-hidden transition-all duration-300 cyber-border bg-card/80 backdrop-blur-sm",
      expanded && "shadow-glow"
    )}>
      {/* Header with gradient */}
      <div className={cn(
        "p-4 relative overflow-hidden",
        isDelivered ? "gradient-success" : isInTransit ? "gradient-primary" : "gradient-secondary"
      )}>
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-32 h-32 -translate-y-1/2 translate-x-1/2">
            <DroneIconSimple className="w-full h-full text-primary-foreground" />
          </div>
        </div>
        
        <div className="flex items-center justify-between relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary-foreground/20 backdrop-blur-sm flex items-center justify-center border border-primary-foreground/10">
              <PackageIcon className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <p className="text-[10px] text-primary-foreground/70 font-display tracking-widest">TRACKING ID</p>
              <p className="font-bold text-primary-foreground font-mono">{package_.trackingNumber}</p>
            </div>
          </div>
          <Badge 
            variant={isDelivered ? "success" : "gradient"} 
            className="text-xs px-3 py-1 font-display tracking-wide"
          >
            {statusInfo.label}
          </Badge>
        </div>
      </div>

      <CardContent className="p-4 space-y-4">
        {/* Compact timeline */}
        <TrackingTimeline package_={package_} compact />

        {/* Package info */}
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-primary/10">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-muted/50 border border-primary/10 flex items-center justify-center shrink-0">
              <MapPin className="w-4 h-4 text-primary" />
            </div>
            <div>
              <p className="text-[10px] text-muted-foreground font-display tracking-wider">DROP ZONE</p>
              <p className="text-sm font-medium">{package_.recipientAddress}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-muted/50 border border-primary/10 flex items-center justify-center shrink-0">
              <Clock className="w-4 h-4 text-secondary" />
            </div>
            <div>
              <p className="text-[10px] text-muted-foreground font-display tracking-wider">ETA</p>
              <p className="text-sm font-medium">
                {package_.estimatedDelivery.toLocaleDateString('en-US', {
                  weekday: 'short',
                  month: 'short',
                  day: 'numeric',
                  hour: 'numeric',
                  minute: '2-digit'
                })}
              </p>
            </div>
          </div>
        </div>

        {/* Drone operator info if assigned */}
      

        {/* Delivery proof if delivered */}
        {package_.deliveryProof && (
          <div className="space-y-2">
            <p className="text-xs font-display tracking-wider text-muted-foreground flex items-center gap-2">
              <User className="w-4 h-4" />
              DELIVERY CONFIRMATION
            </p>
            <div className="relative rounded-lg overflow-hidden border border-primary/20">
              <img
                src={package_.deliveryProof.photoUrl}
                alt="Delivery proof"
                className="w-full h-32 object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-background/90 to-transparent">
                <p className="text-xs text-foreground">
                  Received by: <span className="font-medium">{package_.deliveryProof.recipientName}</span>
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Track button */}
        {onTrack && (
          <Button 
            onClick={onTrack} 
            variant="gradient" 
            className="w-full gap-2 font-display tracking-wide"
            size="lg"
          >
            <Radio className="w-4 h-4" />
            TRACK LIVE
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
