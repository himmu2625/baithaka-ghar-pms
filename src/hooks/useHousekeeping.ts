'use client';

import { useState, useEffect, useCallback } from 'react';

interface HousekeepingTask {
  _id: string;
  roomId: string;
  roomNumber?: string;
  taskType: string;
  status: string;
  priority?: string;
  assignedTo?: string;
  scheduledFor?: string;
}

interface UseHousekeepingReturn {
  tasks: HousekeepingTask[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
  pendingTasks: HousekeepingTask[];
  inProgressTasks: HousekeepingTask[];
  completedTasks: HousekeepingTask[];
}

/**
 * useHousekeeping Hook
 * Fetches and manages housekeeping tasks
 */
export function useHousekeeping(): UseHousekeepingReturn {
  const [tasks, setTasks] = useState<HousekeepingTask[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch('/api/housekeeping/tasks', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch housekeeping tasks: ${response.statusText}`);
      }

      const result = await response.json();

      if (result.success) {
        setTasks(result.data || []);
      } else {
        throw new Error(result.error || 'Failed to fetch housekeeping tasks');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      setError(errorMessage);
      console.error('Error fetching housekeeping tasks:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const refetch = useCallback(() => {
    fetchTasks();
  }, [fetchTasks]);

  // Computed values
  const pendingTasks = tasks.filter(task => task.status === 'pending');
  const inProgressTasks = tasks.filter(task => task.status === 'in-progress');
  const completedTasks = tasks.filter(task => task.status === 'completed');

  return {
    tasks,
    loading,
    error,
    refetch,
    pendingTasks,
    inProgressTasks,
    completedTasks,
  };
}
