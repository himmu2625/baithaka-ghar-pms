'use client';

import { useState, useEffect, useCallback } from 'react';

interface Booking {
  _id: string;
  guestName?: string;
  guestEmail?: string;
  guestPhone?: string;
  checkInDate?: string;
  checkOutDate?: string;
  dateFrom?: string;
  dateTo?: string;
  totalPrice: number;
  status: string;
  paymentStatus?: string;
  numberOfGuests?: number;
  confirmationNumber?: string;
}

interface BookingFilters {
  status?: string;
  paymentStatus?: string;
  dateFrom?: string;
  dateTo?: string;
  search?: string;
  limit?: number;
  offset?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

interface BookingStats {
  total: number;
  confirmed: number;
  pending: number;
  cancelled: number;
  checkedIn: number;
  todayArrivals: number;
  todayDepartures: number;
  overdueBookings: number;
}

interface UseBookingsReturn {
  bookings: Booking[];
  stats: BookingStats | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
  pagination: {
    total: number;
    limit: number;
    offset: number;
    hasMore: boolean;
    page: number;
    totalPages: number;
  } | null;
}

/**
 * useBookings Hook
 * Fetches and manages bookings with filtering and pagination
 *
 * @param filters - Filter criteria for bookings
 *
 * @example
 * ```tsx
 * function BookingsList() {
 *   const { bookings, loading, error, stats, refetch } = useBookings({
 *     status: 'confirmed',
 *     limit: 20
 *   });
 *
 *   if (loading) return <Loader />;
 *   if (error) return <Error message={error} />;
 *
 *   return <BookingsTable bookings={bookings} stats={stats} />;
 * }
 * ```
 */
export function useBookings(filters: BookingFilters = {}): UseBookingsReturn {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [stats, setStats] = useState<BookingStats | null>(null);
  const [pagination, setPagination] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchBookings = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      // Build query string
      const params = new URLSearchParams();
      if (filters.status) params.append('status', filters.status);
      if (filters.paymentStatus) params.append('paymentStatus', filters.paymentStatus);
      if (filters.dateFrom) params.append('dateFrom', filters.dateFrom);
      if (filters.dateTo) params.append('dateTo', filters.dateTo);
      if (filters.search) params.append('search', filters.search);
      if (filters.limit) params.append('limit', filters.limit.toString());
      if (filters.offset) params.append('offset', filters.offset.toString());
      if (filters.sortBy) params.append('sortBy', filters.sortBy);
      if (filters.sortOrder) params.append('sortOrder', filters.sortOrder);

      const response = await fetch(`/api/bookings?${params.toString()}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch bookings: ${response.statusText}`);
      }

      const result = await response.json();

      if (result.success) {
        setBookings(result.data.bookings || []);
        setStats(result.data.stats || null);
        setPagination(result.data.pagination || null);
      } else {
        throw new Error(result.error || 'Failed to fetch bookings');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      setError(errorMessage);
      console.error('Error fetching bookings:', err);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  const refetch = useCallback(() => {
    fetchBookings();
  }, [fetchBookings]);

  return {
    bookings,
    stats,
    loading,
    error,
    refetch,
    pagination,
  };
}
