import { useState } from 'react';
import { mockPackages, mockCouriers } from '@/data/mockData';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Camera, QrCode, Navigation, CheckCircle2, MapPin, ArrowLeft, Signal, Battery, Zap, Radio } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DroneIcon, DroneIconSimple } from '@/components/icons/DroneIcon';

export default function DeliveryDashboard() {
  const [scanMode, setScanMode] = useState(false);
  const courier = mockCouriers[0];
  const assignedPackages = mockPackages.filter(p => p.courierInfo?.id === courier.id);

  return (
    <div className="min-h-screen bg-background cyber-grid">
      {/* Scanline overlay */}
      <div className="fixed inset-0 scanline pointer-events-none z-50" />

      {/* Header */}
      <header className="gradient-primary text-primary-foreground p-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_hsl(var(--secondary)/0.3)_0%,_transparent_70%)]" />
        
        <div className="flex items-center justify-between mb-6 relative z-10">
          <Link to="/">
            <Button variant="glass" size="icon" className="rounded-lg">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <h1 className="font-bold text-lg font-display tracking-wider">PILOT COMMAND</h1>
          <div className="w-10" />
        </div>
        
        <div className="flex items-center gap-4 relative z-10">
          <div className="relative">
            <img 
              src={courier.avatar} 
              alt={courier.name} 
              className="w-14 h-14 rounded-lg ring-2 ring-primary-foreground/30" 
            />
            <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded bg-[hsl(var(--status-delivered))] flex items-center justify-center">
              <Zap className="w-3 h-3 text-primary-foreground" />
            </div>
          </div>
          <div className="flex-1">
            <p className="font-bold font-display tracking-wide">{courier.name}</p>
            <p className="text-sm text-primary-foreground/70">Drone Operator • Unit DRN-001</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold font-display">{assignedPackages.length}</p>
            <p className="text-xs text-primary-foreground/70">Active Missions</p>
          </div>
        </div>

        {/* Status bar */}
        <div className="flex items-center gap-4 mt-4 p-3 rounded-lg bg-primary-foreground/10 backdrop-blur-sm relative z-10">
          <div className="flex items-center gap-1.5">
            <Signal className="w-4 h-4" />
            <span className="text-xs">Connected</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Battery className="w-4 h-4" />
            <span className="text-xs">85%</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Radio className="w-4 h-4" />
            <span className="text-xs">All Systems GO</span>
          </div>
          <div className="flex-1" />
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-[hsl(var(--status-delivered))] animate-pulse" />
            <span className="text-xs font-display">ONLINE</span>
          </div>
        </div>
      </header>

      <main className="p-4 space-y-6">
        {/* Quick actions */}
        <div className="grid grid-cols-2 gap-4">
          <Button 
            variant="gradient" 
            size="lg" 
            className="h-24 flex-col gap-2 cyber-border font-display tracking-wide" 
            onClick={() => setScanMode(true)}
          >
            <QrCode className="w-8 h-8" />
            SCAN QR
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            className="h-24 flex-col gap-2 border-secondary/30 hover:border-secondary bg-secondary/10 font-display tracking-wide"
          >
            <Camera className="w-8 h-8 text-secondary" />
            <span className="text-secondary">PHOTO PROOF</span>
          </Button>
        </div>

        {/* Drone Status Card */}
        <Card variant="elevated" className="cyber-border overflow-hidden">
          <CardContent className="p-4">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 animate-drone-hover">
                <DroneIcon animated />
              </div>
              <div className="flex-1">
                <p className="font-display text-sm text-muted-foreground tracking-wider">ASSIGNED DRONE</p>
                <p className="text-xl font-bold font-display">DRN-X7-ALPHA</p>
                <div className="flex items-center gap-3 mt-2">
                  <Badge variant="success" className="font-display">READY</Badge>
                  <span className="text-xs text-muted-foreground">Range: 15km • Capacity: 5kg</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Assigned deliveries */}
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-primary animate-glow-pulse" />
          <h2 className="text-xl font-bold font-display tracking-wide">ACTIVE MISSIONS</h2>
          <div className="flex-1 h-px bg-gradient-to-r from-primary/50 to-transparent" />
        </div>

        <div className="space-y-4">
          {assignedPackages.map((pkg, index) => (
            <Card key={pkg.id} variant="elevated" className="cyber-border overflow-hidden">
              <CardContent className="p-4">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <p className="font-bold font-mono text-primary">{pkg.trackingNumber}</p>
                    <p className="text-sm text-muted-foreground">{pkg.recipientName}</p>
                  </div>
                  <Badge variant="gradient" className="font-display tracking-wide">
                    {pkg.status.replace(/_/g, ' ').toUpperCase()}
                  </Badge>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4 p-2 rounded bg-muted/30 border border-primary/10">
                  <MapPin className="w-4 h-4 text-primary" />
                  {pkg.recipientAddress}
                </div>
                <div className="flex gap-3">
                  <Button variant="outline" size="sm" className="flex-1 gap-2 border-primary/30 hover:border-primary font-display">
                    <Navigation className="w-4 h-4" />
                    NAVIGATE
                  </Button>
                  <Button variant="success" size="sm" className="flex-1 gap-2 font-display">
                    <CheckCircle2 className="w-4 h-4" />
                    COMPLETE
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>

      {/* QR Scanner Modal */}
      {scanMode && (
        <div className="fixed inset-0 bg-background/95 z-50 flex flex-col">
          <div className="p-4 flex justify-between items-center border-b border-primary/20">
            <h2 className="font-bold font-display tracking-wider">SCAN PACKAGE QR</h2>
            <Button variant="ghost" size="sm" onClick={() => setScanMode(false)} className="font-display">
              CLOSE
            </Button>
          </div>
          <div className="flex-1 flex items-center justify-center relative">
            {/* Scan area */}
            <div className="w-72 h-72 relative">
              {/* Corner brackets */}
              <div className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-primary rounded-tl-lg animate-glow-pulse" />
              <div className="absolute top-0 right-0 w-12 h-12 border-t-4 border-r-4 border-primary rounded-tr-lg animate-glow-pulse" />
              <div className="absolute bottom-0 left-0 w-12 h-12 border-b-4 border-l-4 border-primary rounded-bl-lg animate-glow-pulse" />
              <div className="absolute bottom-0 right-0 w-12 h-12 border-b-4 border-r-4 border-primary rounded-br-lg animate-glow-pulse" />
              
              {/* Scan line */}
              <div className="absolute inset-x-4 top-1/2 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent animate-pulse" />
              
              {/* Grid overlay */}
              <div 
                className="absolute inset-4 opacity-20"
                style={{
                  backgroundImage: `
                    linear-gradient(hsl(var(--primary)) 1px, transparent 1px),
                    linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)
                  `,
                  backgroundSize: '20px 20px'
                }}
              />
            </div>

            {/* Drone icon */}
            <div className="absolute bottom-32 w-16 h-16 opacity-30">
              <DroneIcon animated />
            </div>
          </div>
          <div className="p-6 text-center">
            <p className="text-muted-foreground font-display tracking-wide mb-2">POINT CAMERA AT PACKAGE QR CODE</p>
            <p className="text-xs text-muted-foreground/60">Auto-detection enabled</p>
          </div>
        </div>
      )}
    </div>
  );
}
