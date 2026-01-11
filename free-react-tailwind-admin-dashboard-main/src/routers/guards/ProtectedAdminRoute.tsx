// src/ProtectedAdminRoute.tsx
import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useStaffAuth } from '../../contexts/user/authProvider';
import LoadingSpinner from '../ui/spinner/LoadingSpinner';

export default function ProtectedAdminRoute({ children }: { children: React.ReactNode }) {
  const { userStaff, loading } = useStaffAuth();
  const location = useLocation();

  if (loading) {
    return <LoadingSpinner text="Đang kiểm tra phiên đăng nhập..." />;
  }

  if (!userStaff) {
    return <Navigate to="/signin" replace state={{ from: location }} />;
  }

  return <>{children}</>;
}
