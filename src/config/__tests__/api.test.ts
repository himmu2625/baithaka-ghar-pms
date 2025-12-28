/**
 * API Configuration Tests
 */

import { API_ENDPOINTS, buildQueryString, HTTP_STATUS, HTTP_METHODS } from '../api';

describe('API Configuration', () => {
  describe('API_ENDPOINTS', () => {
    it('should have correct auth endpoints', () => {
      expect(API_ENDPOINTS.AUTH.LOGIN).toBe('/api/auth/login');
      expect(API_ENDPOINTS.AUTH.LOGOUT).toBe('/api/auth/logout');
      expect(API_ENDPOINTS.AUTH.VERIFY).toBe('/api/auth/verify');
    });

    it('should generate dynamic endpoints correctly', () => {
      const dashboardStats = API_ENDPOINTS.DASHBOARD.STATS('property123');
      expect(dashboardStats).toBe('/api/dashboard/property123/stats');
    });

    it('should have bookings endpoints', () => {
      expect(API_ENDPOINTS.BOOKINGS.LIST).toBe('/api/bookings');
      const bookingDetail = API_ENDPOINTS.BOOKINGS.DETAIL('booking123');
      expect(bookingDetail).toBe('/api/bookings/booking123');
    });
  });

  describe('buildQueryString', () => {
    it('should build query string from params', () => {
      const params = { status: 'confirmed', page: 1, limit: 20 };
      const result = buildQueryString(params);
      expect(result).toBe('?status=confirmed&page=1&limit=20');
    });

    it('should handle empty params', () => {
      const result = buildQueryString({});
      expect(result).toBe('');
    });

    it('should skip undefined and null values', () => {
      const params = { status: 'confirmed', page: undefined, limit: null };
      const result = buildQueryString(params);
      expect(result).toBe('?status=confirmed');
    });

    it('should handle array values', () => {
      const params = { ids: ['1', '2', '3'] };
      const result = buildQueryString(params);
      expect(result).toContain('ids=1');
      expect(result).toContain('ids=2');
      expect(result).toContain('ids=3');
    });

    it('should skip empty string values', () => {
      const params = { status: '', page: 1 };
      const result = buildQueryString(params);
      expect(result).toBe('?page=1');
    });
  });

  describe('HTTP_STATUS', () => {
    it('should have correct status codes', () => {
      expect(HTTP_STATUS.OK).toBe(200);
      expect(HTTP_STATUS.CREATED).toBe(201);
      expect(HTTP_STATUS.BAD_REQUEST).toBe(400);
      expect(HTTP_STATUS.UNAUTHORIZED).toBe(401);
      expect(HTTP_STATUS.NOT_FOUND).toBe(404);
      expect(HTTP_STATUS.INTERNAL_SERVER_ERROR).toBe(500);
    });
  });

  describe('HTTP_METHODS', () => {
    it('should have correct HTTP methods', () => {
      expect(HTTP_METHODS.GET).toBe('GET');
      expect(HTTP_METHODS.POST).toBe('POST');
      expect(HTTP_METHODS.PUT).toBe('PUT');
      expect(HTTP_METHODS.PATCH).toBe('PATCH');
      expect(HTTP_METHODS.DELETE).toBe('DELETE');
    });
  });
});
