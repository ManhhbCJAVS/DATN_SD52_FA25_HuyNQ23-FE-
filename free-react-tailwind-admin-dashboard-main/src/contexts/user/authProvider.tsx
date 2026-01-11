// src/context/StaffAuthProvider.tsx
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { adminApi } from 'services/api';
import { LoginRequest, Staff } from './IAuth';

export interface StaffAuthContextType {
  userStaff: Staff | null;
  loading: boolean;
  fetchStaffMe: () => Promise<void>; 
  loginStaff: (payload: LoginRequest) => Promise<void>;
  logoutStaff: () => Promise<void>;
}
/**

 * StaffAuthProvider
 * - Purpose: session for admin/staff area only.
 * - Assumes server uses httpOnly cookie `staff_access_token`.
 */
const StaffAuthContext = createContext<StaffAuthContextType | undefined>(undefined);

export const StaffAuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [userStaff, setUserStaff] = useState<Staff | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchStaffMe = useCallback(async (): Promise<void> => {
    setLoading(true);
    try {
      const res = await adminApi.get<{ Staff?: Staff }>('/auth/me?role=staff');
      setUserStaff(res?.data?.Staff ?? null);
    } catch {
      setUserStaff(null);
    } finally {
      setLoading(false);
    }
  }, []);

  const loginStaff = useCallback(async (payload: LoginRequest): Promise<void> => {
    setLoading(true);
    try {
      await adminApi.post('/auth/staff/login', payload);
      const res = await adminApi.get<{ Staff: Staff }>('/auth/me?role=staff');
      setUserStaff(res.data.Staff ?? null);
    } catch (err) {
      setUserStaff(null);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const logoutStaff = useCallback(async (): Promise<void> => {
    setLoading(true);
    try {
      await adminApi.post('/auth/staff/logout');
    } catch {
      // ignore network error
    } finally {
      setUserStaff(null);
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await adminApi.get<{ Staff?: Staff }>('/auth/me?role=staff');
        if (!mounted) return;
        setUserStaff(res.data.Staff ?? null);
      } catch {
        if (!mounted) return;
        setUserStaff(null);
      } finally {
        if (!mounted) return;
        setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const value = useMemo<StaffAuthContextType>(() => ({
    userStaff,
    loading,
    fetchStaffMe,
    loginStaff,
    logoutStaff,
  }), [userStaff, loading, fetchStaffMe, loginStaff, logoutStaff]);

  return <StaffAuthContext.Provider value={value}>{children}</StaffAuthContext.Provider>;
};

export function useStaffAuth(): StaffAuthContextType {
  const ctx = useContext(StaffAuthContext);
  if (!ctx) throw new Error('useStaffAuth must be used within StaffAuthProvider');
  return ctx;
}

export default StaffAuthProvider;
