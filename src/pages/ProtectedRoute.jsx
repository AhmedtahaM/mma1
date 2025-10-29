import React from 'react';
import { Outlet, Navigate, useLocation } from 'react-router-dom';

export default function ProtectedRoute() {
  const location = useLocation();
  // simple auth check — replace with your auth state/provider
  const isAuthenticated = Boolean(localStorage.getItem('auth_token'));

  if (!isAuthenticated) {
    // send to login and preserve where user wanted to go
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return <Outlet />;
}