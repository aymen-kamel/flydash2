import { 
  ShoppingCart, 
  CheckCircle, 
  Package, 
  PackageCheck, 
  UserCheck, 
  Navigation, 
  PackageOpen, 
  Truck, 
  MapPin, 
  MapPinCheck, 
  CheckCircle2,
  LucideIcon
} from 'lucide-react';
import { PackageStatus } from '@/types/package';

export const statusIcons: Record<PackageStatus, LucideIcon> = {
  ordered: ShoppingCart,
  confirmed: CheckCircle,
  preparing: Package,
  ready: PackageCheck,
  courier_assigned: UserCheck,
  en_route_pickup: Navigation,
  collected: PackageOpen,
  in_delivery: Truck,
  nearby: MapPin,
  arrived: MapPinCheck,
  delivered: CheckCircle2,
};

export const statusColors: Record<PackageStatus, string> = {
  ordered: 'bg-status-ordered',
  confirmed: 'bg-status-confirmed',
  preparing: 'bg-status-preparing',
  ready: 'bg-status-ready',
  courier_assigned: 'bg-status-courier',
  en_route_pickup: 'bg-status-en-route',
  collected: 'bg-status-collected',
  in_delivery: 'bg-status-delivery',
  nearby: 'bg-status-nearby',
  arrived: 'bg-status-arrived',
  delivered: 'bg-status-delivered',
};

export const getStatusIcon = (status: PackageStatus): LucideIcon => {
  return statusIcons[status];
};

export const getStatusColor = (status: PackageStatus): string => {
  return statusColors[status];
};
