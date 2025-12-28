/**
 * API Endpoints Configuration
 * Central configuration for all API routes
 */

const API_BASE = '/api';

export const API_ENDPOINTS = {
  // Authentication
  AUTH: {
    LOGIN: `${API_BASE}/auth/login`,
    LOGOUT: `${API_BASE}/auth/logout`,
    VERIFY: `${API_BASE}/auth/verify`,
    REFRESH: `${API_BASE}/auth/refresh`,
    ME: `${API_BASE}/auth/me`,
  },

  // Dashboard
  DASHBOARD: {
    OVERVIEW: `${API_BASE}/dashboard`,
    STATS: (id: string) => `${API_BASE}/dashboard/${id}/stats`,
    METRICS: (id: string) => `${API_BASE}/dashboard/${id}/metrics`,
  },

  // Properties
  PROPERTIES: {
    LIST: `${API_BASE}/properties`,
    DETAIL: (id: string) => `${API_BASE}/properties/${id}`,
    CREATE: `${API_BASE}/properties`,
    UPDATE: (id: string) => `${API_BASE}/properties/${id}`,
    DELETE: (id: string) => `${API_BASE}/properties/${id}`,
    ROOMS: (id: string) => `${API_BASE}/properties/${id}/rooms`,
  },

  // Bookings
  BOOKINGS: {
    LIST: `${API_BASE}/bookings`,
    DETAIL: (id: string) => `${API_BASE}/bookings/${id}`,
    CREATE: `${API_BASE}/bookings`,
    UPDATE: (id: string) => `${API_BASE}/bookings/${id}`,
    CANCEL: (id: string) => `${API_BASE}/bookings/${id}/cancel`,
    CHECK_IN: (id: string) => `${API_BASE}/bookings/${id}/check-in`,
    CHECK_OUT: (id: string) => `${API_BASE}/bookings/${id}/check-out`,
    BULK_EMAIL: `${API_BASE}/bookings/bulk-email`,
  },

  // Rooms
  ROOMS: {
    LIST: `${API_BASE}/rooms`,
    DETAIL: (id: string) => `${API_BASE}/rooms/${id}`,
    CREATE: `${API_BASE}/rooms`,
    UPDATE: (id: string) => `${API_BASE}/rooms/${id}`,
    DELETE: (id: string) => `${API_BASE}/rooms/${id}`,
    AVAILABILITY: `${API_BASE}/rooms/availability`,
  },

  // Guests
  GUESTS: {
    LIST: `${API_BASE}/guests`,
    DETAIL: (id: string) => `${API_BASE}/guests/${id}`,
    CREATE: `${API_BASE}/guests`,
    UPDATE: (id: string) => `${API_BASE}/guests/${id}`,
    HISTORY: (id: string) => `${API_BASE}/guests/${id}/history`,
  },

  // Staff
  STAFF: {
    LIST: `${API_BASE}/staff`,
    DETAIL: (id: string) => `${API_BASE}/staff/${id}`,
    CREATE: `${API_BASE}/staff`,
    UPDATE: (id: string) => `${API_BASE}/staff/${id}`,
    DELETE: (id: string) => `${API_BASE}/staff/${id}`,
    SCHEDULE: (id: string) => `${API_BASE}/staff/${id}/schedule`,
  },

  // Housekeeping
  HOUSEKEEPING: {
    TASKS: `${API_BASE}/housekeeping/tasks`,
    CREATE_TASK: `${API_BASE}/housekeeping/tasks`,
    UPDATE_TASK: (id: string) => `${API_BASE}/housekeeping/tasks/${id}`,
    COMPLETE_TASK: (id: string) => `${API_BASE}/housekeeping/tasks/${id}/complete`,
    SCHEDULE: `${API_BASE}/housekeeping/schedule`,
  },

  // Maintenance
  MAINTENANCE: {
    REQUESTS: `${API_BASE}/maintenance`,
    CREATE_REQUEST: `${API_BASE}/maintenance`,
    UPDATE_REQUEST: (id: string) => `${API_BASE}/maintenance/${id}`,
    COMPLETE_REQUEST: (id: string) => `${API_BASE}/maintenance/${id}/complete`,
  },

  // Financial
  FINANCIAL: {
    OVERVIEW: `${API_BASE}/financial`,
    PAYMENTS: `${API_BASE}/financial/payments`,
    REFUNDS: `${API_BASE}/financial/refunds`,
    INVOICES: `${API_BASE}/financial/invoices`,
    REVENUE: `${API_BASE}/financial/revenue`,
  },

  // Analytics
  ANALYTICS: {
    OVERVIEW: `${API_BASE}/analytics`,
    OCCUPANCY: `${API_BASE}/analytics/occupancy`,
    REVENUE: `${API_BASE}/analytics/revenue`,
    BOOKINGS: `${API_BASE}/analytics/bookings`,
    PERFORMANCE: `${API_BASE}/analytics/performance`,
  },

  // Reports
  REPORTS: {
    DAILY: `${API_BASE}/reports/daily`,
    MONTHLY: `${API_BASE}/reports/monthly`,
    CUSTOM: `${API_BASE}/reports/custom`,
    EXPORT: `${API_BASE}/reports/export`,
  },

  // OTA
  OTA: {
    CHANNELS: `${API_BASE}/ota/channels`,
    SYNC: `${API_BASE}/ota/sync`,
    MAPPINGS: `${API_BASE}/ota/mappings`,
    RATES: `${API_BASE}/ota/rates`,
    INVENTORY: `${API_BASE}/ota/inventory`,
  },

  // F&B Module
  FB: {
    DASHBOARD: `${API_BASE}/fb/dashboard`,
    MENU: `${API_BASE}/fb/menu`,
    ORDERS: `${API_BASE}/fb/orders`,
    INVENTORY: `${API_BASE}/fb/inventory`,
    KITCHEN: `${API_BASE}/fb/kitchen`,
    TABLES: `${API_BASE}/fb/tables`,
    RESERVATIONS: `${API_BASE}/fb/reservations`,
    REPORTS: `${API_BASE}/fb/reports`,
  },

  // Events Module
  EVENTS: {
    DASHBOARD: `${API_BASE}/events/dashboard`,
    BOOKINGS: `${API_BASE}/events/bookings`,
    VENUES: `${API_BASE}/events/venues`,
    PACKAGES: `${API_BASE}/events/packages`,
    SERVICES: `${API_BASE}/events/services`,
    CONTRACTS: `${API_BASE}/events/contracts`,
    INVOICES: `${API_BASE}/events/invoices`,
  },

  // Settings
  SETTINGS: {
    PROPERTY: `${API_BASE}/settings/property`,
    USERS: `${API_BASE}/settings/users`,
    ROLES: `${API_BASE}/settings/roles`,
    PERMISSIONS: `${API_BASE}/settings/permissions`,
    NOTIFICATIONS: `${API_BASE}/settings/notifications`,
    INTEGRATIONS: `${API_BASE}/settings/integrations`,
  },

  // Uploads
  UPLOADS: {
    IMAGE: `${API_BASE}/uploads/image`,
    DOCUMENT: `${API_BASE}/uploads/document`,
    BULK: `${API_BASE}/uploads/bulk`,
  },

  // Notifications
  NOTIFICATIONS: {
    LIST: `${API_BASE}/notifications`,
    MARK_READ: (id: string) => `${API_BASE}/notifications/${id}/read`,
    MARK_ALL_READ: `${API_BASE}/notifications/read-all`,
    DELETE: (id: string) => `${API_BASE}/notifications/${id}`,
  },
} as const;

/**
 * Build query string from params object
 */
export function buildQueryString(params: Record<string, any>): string {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      if (Array.isArray(value)) {
        value.forEach(v => searchParams.append(key, String(v)));
      } else {
        searchParams.append(key, String(value));
      }
    }
  });

  const queryString = searchParams.toString();
  return queryString ? `?${queryString}` : '';
}

/**
 * HTTP Methods
 */
export const HTTP_METHODS = {
  GET: 'GET',
  POST: 'POST',
  PUT: 'PUT',
  PATCH: 'PATCH',
  DELETE: 'DELETE',
} as const;

/**
 * HTTP Status Codes
 */
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNPROCESSABLE_ENTITY: 422,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_SERVER_ERROR: 500,
  SERVICE_UNAVAILABLE: 503,
} as const;

/**
 * API Error Messages
 */
export const API_ERROR_MESSAGES = {
  [HTTP_STATUS.BAD_REQUEST]: 'Invalid request',
  [HTTP_STATUS.UNAUTHORIZED]: 'Unauthorized access',
  [HTTP_STATUS.FORBIDDEN]: 'Access forbidden',
  [HTTP_STATUS.NOT_FOUND]: 'Resource not found',
  [HTTP_STATUS.CONFLICT]: 'Resource conflict',
  [HTTP_STATUS.UNPROCESSABLE_ENTITY]: 'Validation error',
  [HTTP_STATUS.TOO_MANY_REQUESTS]: 'Too many requests',
  [HTTP_STATUS.INTERNAL_SERVER_ERROR]: 'Internal server error',
  [HTTP_STATUS.SERVICE_UNAVAILABLE]: 'Service unavailable',
} as const;

/**
 * Request Headers
 */
export const REQUEST_HEADERS = {
  CONTENT_TYPE: 'Content-Type',
  AUTHORIZATION: 'Authorization',
  ACCEPT: 'Accept',
} as const;

/**
 * Content Types
 */
export const CONTENT_TYPES = {
  JSON: 'application/json',
  FORM_DATA: 'multipart/form-data',
  URL_ENCODED: 'application/x-www-form-urlencoded',
} as const;
