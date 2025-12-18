import { useState } from 'react';
import { mockPackages } from '@/data/mockData';
import { PackageCard } from '@/components/tracking/PackageCard';
import { TrackingTimeline } from '@/components/tracking/TrackingTimeline';
import { LiveMapView } from '@/components/tracking/LiveMapView';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Package, Search, LayoutDashboard, X, Radio, Zap, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DroneIcon, DroneIconSimple } from '@/components/icons/DroneIcon';

const Index = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPackage, setSelectedPackage] = useState<typeof mockPackages[0] | null>(null);
  
  const activePackages = mockPackages.filter(p => p.status !== 'delivered');
  const deliveredPackages = mockPackages.filter(p => p.status === 'delivered');

  return (
    <div className="min-h-screen bg-background cyber-grid relative overflow-hidden">
      {/* Scanline overlay */}
      <div className="fixed inset-0 scanline pointer-events-none z-50" />
      
      {/* Flying drone animation */}
      <div className="fixed top-20 left-0 w-16 h-16 animate-drone-fly opacity-30 pointer-events-none z-10">
        <DroneIcon animated />
      </div>

      {/* Hero Section */}
      <header className="relative overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 gradient-hero" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_hsl(var(--primary)/0.15)_0%,_transparent_50%)]" />
        
        <div className="container mx-auto px-4 py-8 relative z-10">
          <nav className="flex items-center justify-between mb-16">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg cyber-border bg-card/50 backdrop-blur-sm flex items-center justify-center animate-glow-pulse">
                <DroneIconSimple className="w-7 h-7 text-primary" />
              </div>
              <div>
                <span className="text-2xl font-bold font-display text-glow tracking-wider">FLYDASH</span>
                <p className="text-xs text-primary/70 tracking-widest">DRONE DELIVERY</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Link to="/delivery">
                <Button variant="glass" size="sm" className="gap-2">
                  <DroneIconSimple className="w-4 h-4" />
                  <span className="hidden sm:inline">Pilot</span>
                </Button>
              </Link>
              <Link to="/admin">
                <Button variant="glass" size="sm" className="gap-2">
                  <LayoutDashboard className="w-4 h-4" />
                  <span className="hidden sm:inline">Command</span>
                </Button>
              </Link>
            </div>
          </nav>

          <div className="max-w-3xl mx-auto text-center mb-12">
            {/* Drone illustration */}
            <div className="w-32 h-32 mx-auto mb-8 animate-drone-hover">
              <DroneIcon animated className="drop-shadow-[0_0_30px_hsl(var(--primary)/0.5)]" />
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold font-display mb-4 animate-slide-up tracking-wide">
              <span className="text-gradient text-glow">AUTONOMOUS</span>
              <br />
              <span className="text-foreground">DRONE DELIVERY</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-10 animate-slide-up delay-100 max-w-xl mx-auto">
              Real-time aerial tracking • AI-powered routing • Precision delivery
            </p>

            {/* Features */}
            <div className="flex justify-center gap-6 mb-10 animate-slide-up delay-200">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Zap className="w-4 h-4 text-primary" />
                <span>30min delivery</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Radio className="w-4 h-4 text-secondary" />
                <span>Live tracking</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Shield className="w-4 h-4 text-accent" />
                <span>Secure drop</span>
              </div>
            </div>

            {/* Search bar */}
            <div className="relative animate-slide-up delay-300">
              <div className="absolute -inset-1 gradient-primary rounded-2xl opacity-30 blur-lg" />
              <div className="relative flex items-center">
                <Search className="absolute left-5 w-5 h-5 text-primary" />
                <Input
                  type="text"
                  placeholder="Enter tracking code (e.g., CT-2024-001234)"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-14 pr-32 h-16 text-lg bg-card/80 backdrop-blur-sm text-foreground rounded-xl border-primary/30 focus:border-primary shadow-lg placeholder:text-muted-foreground/50"
                />
                <Button className="absolute right-2 h-12" variant="gradient">
                  <Radio className="w-4 h-4 mr-2" />
                  Track
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom glow line */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
      </header>

      {/* Main content */}
      <main className="container mx-auto px-4 py-12">
        {/* Active deliveries */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-3 h-3 rounded-full bg-primary animate-glow-pulse" />
            <h2 className="text-2xl font-bold font-display tracking-wide">ACTIVE FLIGHTS</h2>
            <div className="flex-1 h-px bg-gradient-to-r from-primary/50 to-transparent" />
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {activePackages.map((pkg, index) => (
              <div key={pkg.id} className={`animate-slide-up delay-${(index + 1) * 100}`}>
                <PackageCard
                  package_={pkg}
                  onTrack={() => setSelectedPackage(pkg)}
                />
              </div>
            ))}
          </div>
        </section>

        {/* Delivered */}
        <section>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-3 h-3 rounded-full bg-[hsl(var(--status-delivered))]" />
            <h2 className="text-2xl font-bold font-display tracking-wide">COMPLETED MISSIONS</h2>
            <div className="flex-1 h-px bg-gradient-to-r from-[hsl(var(--status-delivered))]/50 to-transparent" />
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {deliveredPackages.map((pkg) => (
              <PackageCard key={pkg.id} package_={pkg} />
            ))}
          </div>
        </section>
      </main>

      {/* Selected package modal */}
      {selectedPackage && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-md z-50 flex items-end md:items-center justify-center p-4">
          <Card className="w-full max-w-lg max-h-[90vh] overflow-auto animate-scale-in cyber-border bg-card/95 backdrop-blur-xl">
            <div className="gradient-primary p-4 flex items-center justify-between sticky top-0 z-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary-foreground/20 flex items-center justify-center">
                  <DroneIconSimple className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <p className="text-xs text-primary-foreground/70 font-display tracking-wider">TRACKING</p>
                  <p className="font-bold text-primary-foreground font-mono">{selectedPackage.trackingNumber}</p>
                </div>
              </div>
              <Button size="icon" variant="glass" onClick={() => setSelectedPackage(null)}>
                <X className="w-5 h-5" />
              </Button>
            </div>
            <CardContent className="p-4 space-y-6">
              <LiveMapView package_={selectedPackage} />
              <div>
                <h3 className="font-bold font-display mb-4 tracking-wide">FLIGHT PROGRESS</h3>
                <TrackingTimeline package_={selectedPackage} />
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default Index;
