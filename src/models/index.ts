// PMS Models - Master Index
// Import and re-export all models for easy access throughout the application

// Core Models (Authentication, Security, Rooms, Bookings, OTA)
export * from './core';

// Operations Models (Staff, Housekeeping, Maintenance, Tasks)
export * from './operations';

// Financial Models (Payments, Reports, Commissions)
export * from './financial';

// Food & Beverage Models (Menu, Orders, Kitchen, Tables)
export * from './fb';

// Events Management Models (Bookings, Venues, Packages, Services)
export * from './events';

/**
 * Usage Examples:
 *
 * // Import specific models
 * import { PropertyLogin, EnhancedBooking } from '@/models';
 *
 * // Import all core models
 * import * as CoreModels from '@/models/core';
 *
 * // Import specific category
 * import * as FBModels from '@/models/fb';
 */
