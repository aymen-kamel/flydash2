import { useState } from 'react';
import { Package } from '@/types/package';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin, Phone, MessageCircle, Star, Clock, Navigation, Signal, Battery, Wind } from 'lucide-react';
import { DroneIcon, DroneIconSimple } from '@/components/icons/DroneIcon';
import { cn } from '@/lib/utils';

interface LiveMapViewProps {
  package_: Package;
}

export function LiveMapView({ package_ }: LiveMapViewProps) {
  const courier = package_.courierInfo;

  // Simulated telemetry
  const etaMinutes = Math.floor(Math.random() * 15) + 5;
  const altitude = Math.floor(Math.random() * 50) + 80;
  const speed = Math.floor(Math.random() * 20) + 35;
  const battery = Math.floor(Math.random() * 30) + 60;

  if (!courier) {
    return (
      <Card variant="flat" className="overflow-hidden cyber-border">
        <CardContent className="p-8 text-center">
          <div className="w-24 h-24 mx-auto mb-6 opacity-50">
            <DroneIcon />
          </div>
          <p className="text-muted-foreground font-display tracking-wide">AWAITING DRONE ASSIGNMENT...</p>
          <div className="flex justify-center gap-1 mt-4">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse delay-100" />
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse delay-200" />
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {/* Map placeholder */}
      <Card variant="default" className="overflow-hidden cyber-border relative">
        <div className="h-[320px] bg-gradient-to-b from-card to-muted/30 relative overflow-hidden">
          {/* Grid pattern */}
          <div 
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `
                linear-gradient(hsl(var(--primary) / 0.3) 1px, transparent 1px),
                linear-gradient(90deg, hsl(var(--primary) / 0.3) 1px, transparent 1px)
              `,
              backgroundSize: '40px 40px'
            }}
          />
          
          {/* Radar sweep effect */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64">
            <div className="absolute inset-0 rounded-full border border-primary/20" />
            <div className="absolute inset-8 rounded-full border border-primary/15" />
            <div className="absolute inset-16 rounded-full border border-primary/10" />
            <div className="absolute inset-0 animate-radar origin-center">
              <div className="w-1/2 h-1 bg-gradient-to-r from-primary/50 to-transparent absolute top-1/2 left-1/2 -translate-y-1/2" />
            </div>
          </div>

          {/* Flight path */}
          <svg className="absolute inset-0 w-full h-full">
            <defs>
              <linearGradient id="flightPath" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.8" />
                <stop offset="100%" stopColor="hsl(var(--secondary))" stopOpacity="0.8" />
              </linearGradient>
            </defs>
            <path
              d="M 60 60 Q 120 100 180 140 Q 240 180 280 240"
              stroke="url(#flightPath)"
              strokeWidth="3"
              fill="none"
              strokeDasharray="10 5"
              className="animate-pulse"
            />
            {/* Waypoints */}
            <circle cx="120" cy="100" r="4" fill="hsl(var(--primary))" className="animate-pulse" />
            <circle cx="180" cy="140" r="4" fill="hsl(var(--secondary))" className="animate-pulse" />
          </svg>

          {/* Drone marker */}
          <div className="absolute top-16 left-16 animate-drone-hover">
            <div className="relative">
              <div className="absolute -inset-4 rounded-full bg-primary/20 animate-ping" />
              <div className="w-16 h-16 drop-shadow-[0_0_20px_hsl(var(--primary)/0.6)]">
                <DroneIcon animated />
              </div>
            </div>
          </div>

          {/* Destination marker */}
          <div className="absolute bottom-16 right-16">
            <div className="relative">
              <div className="absolute -inset-3 rounded-full bg-[hsl(var(--status-delivered))]/20 animate-pulse" />
              <div className="w-12 h-12 rounded-full gradient-success shadow-lg flex items-center justify-center">
                <MapPin className="w-6 h-6 text-primary-foreground" />
              </div>
            </div>
          </div>

          {/* Telemetry overlay - Top left */}
          <div className="absolute top-4 left-4 glass rounded-lg p-3 space-y-2">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-primary" />
              <div>
                <p className="text-[10px] text-muted-foreground font-display">ETA</p>
                <p className="font-bold text-lg leading-none">{etaMinutes}m</p>
              </div>
            </div>
          </div>

          {/* Telemetry overlay - Top right */}
          <div className="absolute top-4 right-4 glass rounded-lg p-3 flex gap-4">
            <div className="text-center">
              <p className="text-[10px] text-muted-foreground font-display">ALT</p>
              <p className="font-bold text-sm">{altitude}m</p>
            </div>
            <div className="text-center">
              <p className="text-[10px] text-muted-foreground font-display">SPD</p>
              <p className="font-bold text-sm">{speed}km/h</p>
            </div>
          </div>

          {/* Status bar - Bottom */}
          <div className="absolute bottom-4 left-4 right-4 glass rounded-lg p-3 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <Signal className="w-4 h-4 text-primary" />
                <span className="text-xs font-medium">Strong</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Battery className="w-4 h-4 text-[hsl(var(--status-delivered))]" />
                <span className="text-xs font-medium">{battery}%</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Wind className="w-4 h-4 text-secondary" />
                <span className="text-xs font-medium">12km/h</span>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-[hsl(var(--status-delivered))] animate-pulse" />
              <span className="text-xs text-[hsl(var(--status-delivered))] font-display">LIVE</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Drone pilot card */}
      <Card variant="elevated" className="overflow-hidden cyber-border">
        <CardContent className="p-4">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-14 h-14 rounded-lg overflow-hidden ring-2 ring-primary/50">
                <img
                  src={courier.avatar}
                  alt={courier.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-md bg-[hsl(var(--status-delivered))] border-2 border-card flex items-center justify-center">
                <span className="text-[10px] text-primary-foreground">✓</span>
              </div>
            </div>
            
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h3 className="font-bold font-display tracking-wide">{courier.name}</h3>
                <div className="flex items-center gap-1 text-sm text-[hsl(var(--status-preparing))]">
                  <Star className="w-4 h-4 fill-current" />
                  {courier.rating}
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                Drone Operator • Unit DRN-{courier.id.toUpperCase()}
              </p>
            </div>

            <div className="flex gap-2">
              <Button size="icon" variant="outline" className="rounded-lg border-primary/30 hover:border-primary">
                <MessageCircle className="w-5 h-5" />
              </Button>
              <Button size="icon" variant="gradient" className="rounded-lg">
                <Phone className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Status info */}
      <Card variant="flat" className="border-primary/20">
        <CardContent className="p-4">
          <div className="flex items-center gap-3 text-sm">
            <div className="w-2 h-2 rounded-full bg-primary animate-glow-pulse" />
            <span className="text-muted-foreground">
              Drone is en route to your location • Autonomous flight mode active
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
