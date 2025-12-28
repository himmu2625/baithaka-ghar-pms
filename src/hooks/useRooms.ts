'use client';

import { useState, useEffect, useCallback } from 'react';

interface Room {
  _id: string;
  roomNumber: string;
  type: string;
  status: string;
  housekeepingStatus?: string;
  floor?: number;
  amenities?: string[];
  basePrice?: number;
}

interface UseRoomsReturn {
  rooms: Room[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
  availableRooms: Room[];
  occupiedRooms: Room[];
  cleaningRooms: Room[];
}

/**
 * useRooms Hook
 * Fetches and manages room data
 *
 * @example
 * ```tsx
 * function RoomsList() {
 *   const { rooms, loading, availableRooms, occupiedRooms } = useRooms();
 *
 *   if (loading) return <Loader />;
 *
 *   return (
 *     <div>
 *       <h2>Available: {availableRooms.length}</h2>
 *       <h2>Occupied: {occupiedRooms.length}</h2>
 *       <RoomsGrid rooms={rooms} />
 *     </div>
 *   );
 * }
 * ```
 */
export function useRooms(): UseRoomsReturn {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchRooms = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch('/api/rooms', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch rooms: ${response.statusText}`);
      }

      const result = await response.json();

      if (result.success) {
        setRooms(result.data || []);
      } else {
        throw new Error(result.error || 'Failed to fetch rooms');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      setError(errorMessage);
      console.error('Error fetching rooms:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRooms();
  }, [fetchRooms]);

  const refetch = useCallback(() => {
    fetchRooms();
  }, [fetchRooms]);

  // Computed values
  const availableRooms = rooms.filter(room => room.status === 'available');
  const occupiedRooms = rooms.filter(room => room.status === 'occupied');
  const cleaningRooms = rooms.filter(room => room.housekeepingStatus === 'cleaning' || room.housekeepingStatus === 'dirty');

  return {
    rooms,
    loading,
    error,
    refetch,
    availableRooms,
    occupiedRooms,
    cleaningRooms,
  };
}
