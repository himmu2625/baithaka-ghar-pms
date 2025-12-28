/**
 * Configuration Index
 * Central export for all configuration modules
 */

export * from './constants';
export * from './api';

// Re-export commonly used configs with aliases
export {
  APP_CONFIG as config,
  API_CONFIG as apiConfig,
  AUTH_CONFIG as authConfig,
  FEATURES as features,
} from './constants';

export {
  API_ENDPOINTS as endpoints,
  buildQueryString,
  HTTP_METHODS,
  HTTP_STATUS,
} from './api';
