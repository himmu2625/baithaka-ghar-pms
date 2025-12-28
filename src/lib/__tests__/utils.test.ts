/**
 * Utility Functions Tests
 */

import { cn } from '../utils';

describe('Utils Library', () => {
  describe('cn (classNames utility)', () => {
    it('should merge class names correctly', () => {
      const result = cn('px-4', 'py-2');
      expect(result).toBe('px-4 py-2');
    });

    it('should handle conditional classes', () => {
      const result = cn('px-4', false && 'hidden', 'py-2');
      expect(result).toBe('px-4 py-2');
    });

    it('should merge Tailwind classes correctly', () => {
      const result = cn('px-2 py-1', 'px-4');
      // Should keep only px-4 (last value wins)
      expect(result).toContain('px-4');
      expect(result).toContain('py-1');
    });

    it('should handle empty inputs', () => {
      const result = cn('');
      expect(result).toBe('');
    });

    it('should handle undefined and null', () => {
      const result = cn('px-4', undefined, null, 'py-2');
      expect(result).toBe('px-4 py-2');
    });
  });
});
