// Common types used across the PMS application

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface PropertyInfo {
  _id: string;
  id: string;
  title: string;
  name?: string;
  address?: {
    street?: string;
    city?: string;
    state?: string;
    country?: string;
    zipCode?: string;
  };
  images?: string[];
  totalRooms?: number;
  status?: "active" | "inactive" | "pending";
}

export interface User {
  _id: string;
  username: string;
  email?: string;
  role: "admin" | "manager" | "staff" | "front_desk" | "housekeeping";
  propertyId: string;
  permissions?: string[];
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Room {
  _id: string;
  propertyId: string;
  roomNumber: string;
  roomType: string;
  status: "available" | "occupied" | "maintenance" | "cleaning";
  floor?: number;
  features?: string[];
  basePrice: number;
}

export interface Booking {
  _id: string;
  propertyId: string;
  guestId: string;
  roomIds: string[];
  checkInDate: Date;
  checkOutDate: Date;
  status: "pending" | "confirmed" | "checked_in" | "checked_out" | "cancelled";
  totalAmount: number;
  paidAmount: number;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Guest {
  _id: string;
  name: string;
  email?: string;
  phone: string;
  address?: string;
  idType?: string;
  idNumber?: string;
  bookingHistory?: string[];
}

export interface DashboardStats {
  totalBookings: number;
  occupancyRate: number;
  totalRevenue: number;
  availableRooms: number;
  todayCheckIns: number;
  todayCheckOuts: number;
  pendingPayments: number;
  maintenanceRequests: number;
}

export type UserRole = "admin" | "manager" | "staff" | "front_desk" | "housekeeping" | "kitchen" | "events";

export type BookingStatus = "pending" | "confirmed" | "checked_in" | "checked_out" | "cancelled" | "no_show";

export type RoomStatus = "available" | "occupied" | "maintenance" | "cleaning" | "blocked";

export type PaymentStatus = "pending" | "completed" | "failed" | "refunded" | "partial";

export type PaymentMethod = "cash" | "card" | "upi" | "bank_transfer" | "online";
