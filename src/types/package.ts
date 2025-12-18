export type PackageStatus = 
  | 'ordered'
  | 'confirmed'
  | 'preparing'
  | 'ready'
  | 'courier_assigned'
  | 'en_route_pickup'
  | 'collected'
  | 'in_delivery'
  | 'nearby'
  | 'arrived'
  | 'delivered';

export interface PackageStatusInfo {
  status: PackageStatus;
  label: string;
  description: string;
  icon: string;
  color: string;
}

export interface Package {
  id: string;
  trackingNumber: string;
  status: PackageStatus;
  senderName: string;
  senderAddress: string;
  recipientName: string;
  recipientAddress: string;
  recipientPhone: string;
  weight: number;
  dimensions: {
    length: number;
    width: number;
    height: number;
  };
  createdAt: Date;
  estimatedDelivery: Date;
  statusHistory: StatusHistoryItem[];
  courierInfo?: CourierInfo;
  deliveryProof?: DeliveryProof;
  qrCode: string;
}

export interface StatusHistoryItem {
  status: PackageStatus;
  timestamp: Date;
  location?: string;
  note?: string;
}

export interface CourierInfo {
  id: string;
  name: string;
  phone: string;
  avatar: string;
  rating: number;
  vehicleType: 'bike' | 'motorcycle' | 'car' | 'van';
  currentLocation?: {
    lat: number;
    lng: number;
  };
}

export interface DeliveryProof {
  photoUrl: string;
  signature?: string;
  timestamp: Date;
  recipientName: string;
  notes?: string;
}

export interface Courier {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  rating: number;
  totalDeliveries: number;
  activeDeliveries: number;
  status: 'available' | 'busy' | 'offline';
  vehicleType: 'bike' | 'motorcycle' | 'car' | 'van';
  currentLocation?: {
    lat: number;
    lng: number;
  };
}

export type UserRole = 'customer' | 'delivery' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}
