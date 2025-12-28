/**
 * Application Constants
 * Central configuration for app-wide constants
 */

export const APP_CONFIG = {
  name: 'Baithaka Ghar PMS',
  description: 'Property Management System',
  version: '1.0.0',
  author: 'Baithaka Ghar',
} as const;

export const API_CONFIG = {
  baseUrl: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3001',
  timeout: parseInt(process.env.API_TIMEOUT || '30000'),
  rateLimit: parseInt(process.env.API_RATE_LIMIT || '100'),
  rateLimitWindow: 60000, // 1 minute
} as const;

export const AUTH_CONFIG = {
  accessTokenExpiry: process.env.JWT_ACCESS_TOKEN_EXPIRY || '15m',
  refreshTokenExpiry: process.env.JWT_REFRESH_TOKEN_EXPIRY || '7d',
  refreshTokenExpiryRememberMe: process.env.JWT_REFRESH_TOKEN_EXPIRY_REMEMBER_ME || '30d',
  maxLoginAttempts: parseInt(process.env.MAX_LOGIN_ATTEMPTS || '5'),
  lockoutDuration: parseInt(process.env.LOCKOUT_DURATION || '900000'), // 15 minutes
  minPasswordLength: parseInt(process.env.MIN_PASSWORD_LENGTH || '8'),
} as const;

export const PAGINATION = {
  defaultPage: 1,
  defaultLimit: 20,
  maxLimit: 100,
} as const;

export const DATE_FORMATS = {
  display: 'MMM dd, yyyy',
  displayWithTime: 'MMM dd, yyyy HH:mm',
  input: 'yyyy-MM-dd',
  inputWithTime: 'yyyy-MM-dd HH:mm:ss',
  api: "yyyy-MM-dd'T'HH:mm:ss.SSSxxx",
} as const;

export const CURRENCY = {
  code: process.env.DEFAULT_CURRENCY || 'INR',
  symbol: '₹',
  locale: 'en-IN',
} as const;

export const TIMEZONE = {
  default: process.env.DEFAULT_TIMEZONE || 'Asia/Kolkata',
} as const;

export const FILE_UPLOAD = {
  maxSize: parseInt(process.env.MAX_FILE_SIZE || '10485760'), // 10MB
  maxFiles: parseInt(process.env.MAX_FILES_PER_UPLOAD || '10'),
  allowedTypes: [
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/gif',
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  ],
  allowedImageTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/gif'],
  allowedDocumentTypes: [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  ],
} as const;

export const BOOKING_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  CHECKED_IN: 'checked_in',
  CHECKED_OUT: 'checked_out',
  CANCELLED: 'cancelled',
  NO_SHOW: 'no_show',
} as const;

export const PAYMENT_STATUS = {
  PENDING: 'pending',
  PAID: 'paid',
  PARTIALLY_PAID: 'partially_paid',
  REFUNDED: 'refunded',
  FAILED: 'failed',
} as const;

export const ROOM_STATUS = {
  AVAILABLE: 'available',
  OCCUPIED: 'occupied',
  RESERVED: 'reserved',
  MAINTENANCE: 'maintenance',
  CLEANING: 'cleaning',
  OUT_OF_ORDER: 'out_of_order',
} as const;

export const HOUSEKEEPING_STATUS = {
  CLEAN: 'clean',
  DIRTY: 'dirty',
  CLEANING: 'cleaning',
  INSPECTED: 'inspected',
} as const;

export const USER_ROLES = {
  SUPER_ADMIN: 'super_admin',
  ADMIN: 'admin',
  MANAGER: 'manager',
  FRONT_DESK: 'front_desk',
  HOUSEKEEPING: 'housekeeping',
  MAINTENANCE: 'maintenance',
  STAFF: 'staff',
} as const;

export const PERMISSIONS = {
  // Dashboard
  VIEW_DASHBOARD: 'view_dashboard',

  // Bookings
  VIEW_BOOKINGS: 'view_bookings',
  CREATE_BOOKING: 'create_booking',
  EDIT_BOOKING: 'edit_booking',
  CANCEL_BOOKING: 'cancel_booking',
  CHECK_IN: 'check_in',
  CHECK_OUT: 'check_out',

  // Rooms
  VIEW_ROOMS: 'view_rooms',
  MANAGE_ROOMS: 'manage_rooms',
  ASSIGN_ROOMS: 'assign_rooms',

  // Financial
  VIEW_FINANCIAL: 'view_financial',
  MANAGE_PAYMENTS: 'manage_payments',
  VIEW_REPORTS: 'view_reports',
  EXPORT_REPORTS: 'export_reports',

  // Staff
  VIEW_STAFF: 'view_staff',
  MANAGE_STAFF: 'manage_staff',
  MANAGE_PERMISSIONS: 'manage_permissions',

  // Settings
  VIEW_SETTINGS: 'view_settings',
  MANAGE_SETTINGS: 'manage_settings',

  // F&B
  VIEW_FB: 'view_fb',
  MANAGE_FB: 'manage_fb',

  // Events
  VIEW_EVENTS: 'view_events',
  MANAGE_EVENTS: 'manage_events',
} as const;

export const NOTIFICATION_TYPES = {
  NEW_BOOKING: 'new_booking',
  BOOKING_CONFIRMED: 'booking_confirmed',
  CHECK_IN_REMINDER: 'check_in_reminder',
  CHECK_OUT_REMINDER: 'check_out_reminder',
  PAYMENT_RECEIVED: 'payment_received',
  PAYMENT_DUE: 'payment_due',
  MAINTENANCE_ALERT: 'maintenance_alert',
  LOW_INVENTORY: 'low_inventory',
  STAFF_NOTIFICATION: 'staff_notification',
} as const;

export const OTA_CHANNELS = {
  BOOKING_COM: 'booking_com',
  EXPEDIA: 'expedia',
  AIRBNB: 'airbnb',
  MAKEMYTRIP: 'makemytrip',
  GOIBIBO: 'goibibo',
  AGODA: 'agoda',
} as const;

export const MEAL_PLANS = {
  EP: 'EP', // European Plan (Room Only)
  CP: 'CP', // Continental Plan (Room + Breakfast)
  MAP: 'MAP', // Modified American Plan (Room + Breakfast + Dinner)
  AP: 'AP', // American Plan (Room + All Meals)
} as const;

export const EVENT_TYPES = {
  WEDDING: 'wedding',
  CONFERENCE: 'conference',
  BIRTHDAY: 'birthday',
  CORPORATE: 'corporate',
  SOCIAL: 'social',
  OTHER: 'other',
} as const;

export const CACHE_KEYS = {
  DASHBOARD: 'dashboard',
  BOOKINGS: 'bookings',
  ROOMS: 'rooms',
  STAFF: 'staff',
  PROPERTIES: 'properties',
} as const;

export const CACHE_TTL = {
  SHORT: 60, // 1 minute
  MEDIUM: 300, // 5 minutes
  LONG: 1800, // 30 minutes
  VERY_LONG: 3600, // 1 hour
} as const;

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  DASHBOARD: '/dashboard',
  BOOKINGS: '/bookings',
  ROOMS: '/inventory/rooms',
  FINANCIAL: '/financial',
  ANALYTICS: '/analytics',
  STAFF: '/staff',
  SETTINGS: '/settings',
  FB_DASHBOARD: '/fb/dashboard',
  EVENTS_DASHBOARD: '/events/dashboard',
} as const;

export const ERROR_MESSAGES = {
  UNAUTHORIZED: 'You are not authorized to perform this action',
  INVALID_CREDENTIALS: 'Invalid email or password',
  SESSION_EXPIRED: 'Your session has expired. Please login again',
  NETWORK_ERROR: 'Network error. Please check your connection',
  SERVER_ERROR: 'Server error. Please try again later',
  VALIDATION_ERROR: 'Please check your input and try again',
  NOT_FOUND: 'Resource not found',
} as const;

export const SUCCESS_MESSAGES = {
  LOGIN_SUCCESS: 'Login successful',
  LOGOUT_SUCCESS: 'Logout successful',
  SAVE_SUCCESS: 'Saved successfully',
  UPDATE_SUCCESS: 'Updated successfully',
  DELETE_SUCCESS: 'Deleted successfully',
  BOOKING_CREATED: 'Booking created successfully',
  PAYMENT_SUCCESS: 'Payment processed successfully',
} as const;

export const FEATURES = {
  FB_MODULE: process.env.NEXT_PUBLIC_ENABLE_FB_MODULE === 'true',
  EVENTS_MODULE: process.env.NEXT_PUBLIC_ENABLE_EVENTS_MODULE === 'true',
  OTA_SYNC: process.env.NEXT_PUBLIC_ENABLE_OTA_SYNC === 'true',
  ANALYTICS: process.env.NEXT_PUBLIC_ENABLE_ANALYTICS === 'true',
  REPORTS: process.env.NEXT_PUBLIC_ENABLE_REPORTS === 'true',
  NOTIFICATIONS: process.env.NEXT_PUBLIC_ENABLE_NOTIFICATIONS === 'true',
} as const;

export const IMAGE_SIZES = {
  THUMBNAIL: { width: 150, height: 150 },
  SMALL: { width: 300, height: 300 },
  MEDIUM: { width: 600, height: 600 },
  LARGE: { width: 1200, height: 1200 },
} as const;

export const REGEX_PATTERNS = {
  EMAIL: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
  PHONE: /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/,
  PASSWORD: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
  PAN: /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/,
  GSTIN: /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/,
  PINCODE: /^[1-9][0-9]{5}$/,
} as const;
