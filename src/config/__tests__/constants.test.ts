/**
 * Constants Configuration Tests
 */

import {
  APP_CONFIG,
  AUTH_CONFIG,
  BOOKING_STATUS,
  PAYMENT_STATUS,
  ROOM_STATUS,
  USER_ROLES,
  CURRENCY,
  REGEX_PATTERNS,
} from '../constants';

describe('Constants Configuration', () => {
  describe('APP_CONFIG', () => {
    it('should have app configuration', () => {
      expect(APP_CONFIG.name).toBe('Baithaka Ghar PMS');
      expect(APP_CONFIG.version).toBe('1.0.0');
    });
  });

  describe('AUTH_CONFIG', () => {
    it('should have authentication configuration', () => {
      expect(AUTH_CONFIG.minPasswordLength).toBe(8);
      expect(AUTH_CONFIG.maxLoginAttempts).toBe(5);
      expect(AUTH_CONFIG.lockoutDuration).toBe(900000); // 15 minutes
    });
  });

  describe('BOOKING_STATUS', () => {
    it('should have all booking statuses', () => {
      expect(BOOKING_STATUS.PENDING).toBe('pending');
      expect(BOOKING_STATUS.CONFIRMED).toBe('confirmed');
      expect(BOOKING_STATUS.CHECKED_IN).toBe('checked_in');
      expect(BOOKING_STATUS.CHECKED_OUT).toBe('checked_out');
      expect(BOOKING_STATUS.CANCELLED).toBe('cancelled');
      expect(BOOKING_STATUS.NO_SHOW).toBe('no_show');
    });
  });

  describe('PAYMENT_STATUS', () => {
    it('should have all payment statuses', () => {
      expect(PAYMENT_STATUS.PENDING).toBe('pending');
      expect(PAYMENT_STATUS.PAID).toBe('paid');
      expect(PAYMENT_STATUS.PARTIALLY_PAID).toBe('partially_paid');
      expect(PAYMENT_STATUS.REFUNDED).toBe('refunded');
      expect(PAYMENT_STATUS.FAILED).toBe('failed');
    });
  });

  describe('ROOM_STATUS', () => {
    it('should have all room statuses', () => {
      expect(ROOM_STATUS.AVAILABLE).toBe('available');
      expect(ROOM_STATUS.OCCUPIED).toBe('occupied');
      expect(ROOM_STATUS.RESERVED).toBe('reserved');
      expect(ROOM_STATUS.MAINTENANCE).toBe('maintenance');
      expect(ROOM_STATUS.CLEANING).toBe('cleaning');
    });
  });

  describe('USER_ROLES', () => {
    it('should have all user roles', () => {
      expect(USER_ROLES.SUPER_ADMIN).toBe('super_admin');
      expect(USER_ROLES.ADMIN).toBe('admin');
      expect(USER_ROLES.MANAGER).toBe('manager');
      expect(USER_ROLES.FRONT_DESK).toBe('front_desk');
      expect(USER_ROLES.HOUSEKEEPING).toBe('housekeeping');
      expect(USER_ROLES.STAFF).toBe('staff');
    });
  });

  describe('CURRENCY', () => {
    it('should have currency configuration', () => {
      expect(CURRENCY.code).toBe('INR');
      expect(CURRENCY.symbol).toBe('₹');
      expect(CURRENCY.locale).toBe('en-IN');
    });
  });

  describe('REGEX_PATTERNS', () => {
    describe('EMAIL pattern', () => {
      it('should validate correct email', () => {
        expect(REGEX_PATTERNS.EMAIL.test('test@example.com')).toBe(true);
        expect(REGEX_PATTERNS.EMAIL.test('user.name@domain.co.in')).toBe(true);
      });

      it('should reject invalid email', () => {
        expect(REGEX_PATTERNS.EMAIL.test('invalid.email')).toBe(false);
        expect(REGEX_PATTERNS.EMAIL.test('@example.com')).toBe(false);
        expect(REGEX_PATTERNS.EMAIL.test('test@')).toBe(false);
      });
    });

    describe('PASSWORD pattern', () => {
      it('should validate strong password', () => {
        expect(REGEX_PATTERNS.PASSWORD.test('Passw0rd!')).toBe(true);
        expect(REGEX_PATTERNS.PASSWORD.test('MyP@ss123')).toBe(true);
      });

      it('should reject weak password', () => {
        expect(REGEX_PATTERNS.PASSWORD.test('password')).toBe(false); // no uppercase, no number, no special
        expect(REGEX_PATTERNS.PASSWORD.test('PASSWORD')).toBe(false); // no lowercase, no number, no special
        expect(REGEX_PATTERNS.PASSWORD.test('Pass123')).toBe(false); // no special char
        expect(REGEX_PATTERNS.PASSWORD.test('Short1!')).toBe(false); // too short
      });
    });

    describe('PHONE pattern', () => {
      it('should validate phone numbers', () => {
        expect(REGEX_PATTERNS.PHONE.test('1234567890')).toBe(true);
        expect(REGEX_PATTERNS.PHONE.test('+911234567890')).toBe(true);
        expect(REGEX_PATTERNS.PHONE.test('123-456-7890')).toBe(true);
      });

      it('should reject invalid phone numbers', () => {
        expect(REGEX_PATTERNS.PHONE.test('123')).toBe(false);
        expect(REGEX_PATTERNS.PHONE.test('abcdefghij')).toBe(false);
      });
    });

    describe('PAN pattern', () => {
      it('should validate PAN number', () => {
        expect(REGEX_PATTERNS.PAN.test('ABCDE1234F')).toBe(true);
      });

      it('should reject invalid PAN', () => {
        expect(REGEX_PATTERNS.PAN.test('ABC1234567')).toBe(false);
        expect(REGEX_PATTERNS.PAN.test('ABCDE12345')).toBe(false);
      });
    });

    describe('PINCODE pattern', () => {
      it('should validate pincode', () => {
        expect(REGEX_PATTERNS.PINCODE.test('110001')).toBe(true);
        expect(REGEX_PATTERNS.PINCODE.test('560001')).toBe(true);
      });

      it('should reject invalid pincode', () => {
        expect(REGEX_PATTERNS.PINCODE.test('011001')).toBe(false); // starts with 0
        expect(REGEX_PATTERNS.PINCODE.test('1100')).toBe(false); // too short
        expect(REGEX_PATTERNS.PINCODE.test('1100011')).toBe(false); // too long
      });
    });
  });
});
