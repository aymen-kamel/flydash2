import { mockPackages, mockCouriers, STATUS_INFO } from '@/data/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Package, Users, Truck, TrendingUp, ArrowLeft, BarChart3 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AdminDashboard() {
  const stats = {
    totalPackages: mockPackages.length,
    activeDeliveries: mockPackages.filter(p => p.status !== 'delivered').length,
    totalCouriers: mockCouriers.length,
    availableCouriers: mockCouriers.filter(c => c.status === 'available').length,
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="gradient-dark text-primary-foreground p-4">
        <div className="container mx-auto">
          <div className="flex items-center gap-4 mb-6">
            <Link to="/">
              <Button variant="glass" size="icon">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl font-bold">Admin Dashboard</h1>
              <p className="text-primary-foreground/70">ColisTrack Management</p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Total Packages', value: stats.totalPackages, icon: Package, color: 'gradient-primary' },
              { label: 'Active Deliveries', value: stats.activeDeliveries, icon: Truck, color: 'gradient-secondary' },
              { label: 'Total Couriers', value: stats.totalCouriers, icon: Users, color: 'gradient-accent' },
              { label: 'Available', value: stats.availableCouriers, icon: TrendingUp, color: 'gradient-success' },
            ].map((stat) => (
              <Card key={stat.label} variant="glass" className="border-primary-foreground/10">
                <CardContent className="p-4">
                  <div className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center mb-2`}>
                    <stat.icon className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <p className="text-2xl font-bold text-primary-foreground">{stat.value}</p>
                  <p className="text-sm text-primary-foreground/70">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </header>

      <main className="container mx-auto p-4 space-y-6">
        {/* Recent packages */}
        <Card variant="elevated">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="w-5 h-5" />
              Recent Packages
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 font-medium">Tracking #</th>
                    <th className="text-left py-3 font-medium">Status</th>
                    <th className="text-left py-3 font-medium">Courier</th>
                    <th className="text-left py-3 font-medium">Recipient</th>
                  </tr>
                </thead>
                <tbody>
                  {mockPackages.map((pkg) => (
                    <tr key={pkg.id} className="border-b border-border/50 hover:bg-muted/50">
                      <td className="py-3 font-medium">{pkg.trackingNumber}</td>
                      <td className="py-3">
                        <Badge variant={pkg.status === 'delivered' ? 'success' : 'gradient'}>
                          {STATUS_INFO[pkg.status].label}
                        </Badge>
                      </td>
                      <td className="py-3">{pkg.courierInfo?.name || '—'}</td>
                      <td className="py-3">{pkg.recipientName}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Couriers */}
        <Card variant="elevated">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              Couriers
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {mockCouriers.map((courier) => (
                <Card key={courier.id} variant="flat">
                  <CardContent className="p-4 flex items-center gap-3">
                    <img src={courier.avatar} alt={courier.name} className="w-12 h-12 rounded-full" />
                    <div className="flex-1">
                      <p className="font-medium">{courier.name}</p>
                      <p className="text-xs text-muted-foreground">⭐ {courier.rating} • {courier.totalDeliveries} deliveries</p>
                    </div>
                    <Badge variant={courier.status === 'available' ? 'success' : courier.status === 'busy' ? 'warning' : 'outline'}>
                      {courier.status}
                    </Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
