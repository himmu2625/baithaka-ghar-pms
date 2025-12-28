'use client';

import { useState, useEffect, useCallback } from 'react';

interface StaffMember {
  _id: string;
  name: string;
  email?: string;
  phone?: string;
  role: string;
  department?: string;
  status: string;
  shift?: string;
}

interface UseStaffReturn {
  staff: StaffMember[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
  activeStaff: StaffMember[];
  onDutyStaff: StaffMember[];
}

/**
 * useStaff Hook
 * Fetches and manages staff data
 *
 * @example
 * ```tsx
 * function StaffList() {
 *   const { staff, loading, activeStaff, onDutyStaff } = useStaff();
 *
 *   if (loading) return <Loader />;
 *
 *   return (
 *     <div>
 *       <h2>Active Staff: {activeStaff.length}</h2>
 *       <h2>On Duty: {onDutyStaff.length}</h2>
 *       <StaffTable staff={staff} />
 *     </div>
 *   );
 * }
 * ```
 */
export function useStaff(): UseStaffReturn {
  const [staff, setStaff] = useState<StaffMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStaff = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch('/api/staff', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch staff: ${response.statusText}`);
      }

      const result = await response.json();

      if (result.success) {
        setStaff(result.data || []);
      } else {
        throw new Error(result.error || 'Failed to fetch staff');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      setError(errorMessage);
      console.error('Error fetching staff:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStaff();
  }, [fetchStaff]);

  const refetch = useCallback(() => {
    fetchStaff();
  }, [fetchStaff]);

  // Computed values
  const activeStaff = staff.filter(member => member.status === 'active');
  const onDutyStaff = activeStaff.filter(member => member.shift === 'current' || member.status === 'on-duty');

  return {
    staff,
    loading,
    error,
    refetch,
    activeStaff,
    onDutyStaff,
  };
}
