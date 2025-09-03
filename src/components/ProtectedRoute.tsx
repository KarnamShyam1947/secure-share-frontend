import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';

interface ProtectedRouteProps {
  children: React.ReactNode;
  redirectTo?: string;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ 
  children,
  redirectTo = '/login'
}) => {
  // const { isAuthenticated, isLoading } = useAuth();
  // const location = useLocation();

  // if (isLoading) {
  //   return (
  //     <div className="min-h-screen bg-gradient-hero flex items-center justify-center">
  //       <div className="text-center">
  //         <div className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin mx-auto mb-4"></div>
  //         <p className="text-muted-foreground">Loading...</p>
  //       </div>
  //     </div>
  //   );
  // }

  // if (!isAuthenticated) {
  //   // Store the current path for redirect after login
  //   localStorage.setItem('redirectPath', location.pathname + location.search);
  //   return <Navigate to={redirectTo} replace />;
  // }

  return <>{children}</>;
};

export default ProtectedRoute;