'use client';

import React, { createContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { useRouter } from 'next/navigation';

// Types
export interface User {
  id: string;
  username: string;
  propertyId: string;
  role: string;
  lastLogin?: Date;
  lastLoginIp?: string;
  isActive: boolean;
}

export interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  login: (username: string, password: string, rememberMe?: boolean) => Promise<boolean>;
  logout: () => Promise<void>;
  refreshToken: () => Promise<boolean>;
  verifyAuth: () => Promise<boolean>;
  clearError: () => void;
}

// Create context
export const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Provider props
interface AuthProviderProps {
  children: ReactNode;
}

/**
 * Authentication Provider Component
 * Manages authentication state and provides auth methods to the entire app
 *
 * @example
 * ```tsx
 * // In app/layout.tsx or root component
 * import { AuthProvider } from '@/contexts/AuthContext';
 *
 * export default function RootLayout({ children }) {
 *   return (
 *     <html>
 *       <body>
 *         <AuthProvider>
 *           {children}
 *         </AuthProvider>
 *       </body>
 *     </html>
 *   );
 * }
 * ```
 */
export function AuthProvider({ children }: AuthProviderProps) {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  /**
   * Clear error message
   */
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  /**
   * Fetch current user information
   */
  const fetchUser = useCallback(async (): Promise<boolean> => {
    try {
      const response = await fetch('/api/auth/me', {
        method: 'GET',
        credentials: 'include',
      });

      if (!response.ok) {
        setUser(null);
        return false;
      }

      const data = await response.json();

      if (data.success && data.data?.user) {
        setUser({
          id: data.data.user.id,
          username: data.data.user.username,
          propertyId: data.data.user.propertyId,
          role: data.data.role || 'admin',
          lastLogin: data.data.user.lastLogin,
          lastLoginIp: data.data.user.lastLoginIp,
          isActive: data.data.user.isActive,
        });
        return true;
      }

      setUser(null);
      return false;
    } catch (error) {
      console.error('Failed to fetch user:', error);
      setUser(null);
      return false;
    }
  }, []);

  /**
   * Verify authentication status
   */
  const verifyAuth = useCallback(async (): Promise<boolean> => {
    try {
      const response = await fetch('/api/auth/verify', {
        method: 'GET',
        credentials: 'include',
      });

      if (!response.ok) {
        return false;
      }

      const data = await response.json();
      return data.success && data.valid;
    } catch (error) {
      console.error('Auth verification failed:', error);
      return false;
    }
  }, []);

  /**
   * Refresh access token using refresh token
   */
  const refreshToken = useCallback(async (): Promise<boolean> => {
    try {
      const response = await fetch('/api/auth/refresh', {
        method: 'POST',
        credentials: 'include',
      });

      if (!response.ok) {
        return false;
      }

      const data = await response.json();

      if (data.success) {
        // Fetch updated user information
        await fetchUser();
        return true;
      }

      return false;
    } catch (error) {
      console.error('Token refresh failed:', error);
      return false;
    }
  }, [fetchUser]);

  /**
   * Login user
   */
  const login = useCallback(async (
    username: string,
    password: string,
    rememberMe: boolean = false
  ): Promise<boolean> => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({ username, password, rememberMe }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || 'Login failed');
        return false;
      }

      if (data.success && data.data?.user) {
        setUser({
          id: data.data.user.id,
          username: data.data.user.username,
          propertyId: data.data.user.propertyId,
          role: 'admin', // Default role - can be extended
          lastLogin: data.data.user.lastLogin,
          isActive: true,
        });

        // Redirect to dashboard
        router.push('/dashboard');
        return true;
      }

      setError('Login failed');
      return false;
    } catch (error) {
      console.error('Login error:', error);
      setError('An error occurred during login');
      return false;
    } finally {
      setIsLoading(false);
    }
  }, [router]);

  /**
   * Logout user
   */
  const logout = useCallback(async (): Promise<void> => {
    try {
      setIsLoading(true);

      await fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'include',
      });

      setUser(null);
      setError(null);

      // Redirect to login
      router.push('/login');
    } catch (error) {
      console.error('Logout error:', error);
      setError('An error occurred during logout');
    } finally {
      setIsLoading(false);
    }
  }, [router]);

  /**
   * Initialize authentication on mount
   */
  useEffect(() => {
    const initAuth = async () => {
      setIsLoading(true);

      // Verify if user is authenticated
      const isValid = await verifyAuth();

      if (isValid) {
        // Fetch user data
        await fetchUser();
      }

      setIsLoading(false);
    };

    initAuth();
  }, [verifyAuth, fetchUser]);

  /**
   * Set up token refresh interval (refresh every 14 minutes, tokens expire in 15 minutes)
   */
  useEffect(() => {
    if (!user) return;

    const refreshInterval = setInterval(async () => {
      const success = await refreshToken();
      if (!success) {
        // Refresh failed, logout user
        setUser(null);
        router.push('/login?reason=session_expired');
      }
    }, 14 * 60 * 1000); // 14 minutes

    return () => clearInterval(refreshInterval);
  }, [user, refreshToken, router]);

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    isLoading,
    error,
    login,
    logout,
    refreshToken,
    verifyAuth,
    clearError,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
