export type UserRole = 'shipper' | 'carrier' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  password_hash: string;
  language_preference: 'en' | 'hi';
  role: UserRole;
  created_at: Date;
}

export interface ShipperProfile {
  id: string;
  user_id: string;
  company_name: string;
  gstin: string;
  address: string;
  industry_type: string;
  is_verified: boolean;
}

export interface CarrierProfile {
  id: string;
  user_id: string;
  company_name: string;
  fleet_size: number;
  operating_areas: string[];
  is_verified: boolean;
}

export type VehicleType = 'SCV' | 'LCV' | 'ICV' | 'MCV' | 'HCV' | 'Multi-Axle';

export interface Vehicle {
  id: string;
  carrier_id: string;
  type: VehicleType;
  registration_number: string;
  capacity: number;
  gps_enabled: boolean;
}

export type LoadStatus = 'draft' | 'available' | 'booked' | 'in_transit' | 'delivered' | 'cancelled';

export interface Load {
  id: string;
  shipper_id: string;
  origin: string;
  destination: string;
  weight: number;
  volume: number;
  vehicle_type: VehicleType;
  status: LoadStatus;
  created_at: Date;
}

export type BookingStatus = 'pending' | 'confirmed' | 'picked_up' | 'in_transit' | 'delivered' | 'cancelled';

export interface Booking {
  id: string;
  load_id: string;
  carrier_id: string;
  vehicle_id: string;
  status: BookingStatus;
  quoted_price: number;
  final_price: number;
  created_at: Date;
}

export interface EwayBill {
  id: string;
  booking_id: string;
  eway_bill_number: string;
  valid_until: Date;
  generated_at: Date;
}

export type PaymentStatus = 'pending' | 'processing' | 'completed' | 'failed' | 'refunded';

export interface Payment {
  id: string;
  booking_id: string;
  amount: number;
  method: string;
  status: PaymentStatus;
  paid_at: Date;
}

export interface Tracking {
  id: string;
  booking_id: string;
  lat: number;
  lng: number;
  timestamp: Date;
  status: string;
}

export interface Review {
  id: string;
  booking_id: string;
  reviewer_id: string;
  rating: number;
  comment: string;
  created_at: Date;
}
