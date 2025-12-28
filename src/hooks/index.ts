/**
 * Custom Hooks Index
 * Central export point for all custom React hooks
 */

// Authentication
export { useAuth } from './useAuth';

// Data Fetching
export { useDashboard } from './useDashboard';
export { useBookings } from './useBookings';
export { useRooms } from './useRooms';
export { useStaff } from './useStaff';
export { useHousekeeping } from './useHousekeeping';

// UI & Utilities
export { useToast, toast } from './useToast';
export { useMobile } from './useMobile';
export { useNetworkStatus } from './useNetworkStatus';
export { useWebSocket } from './useWebSocket';
