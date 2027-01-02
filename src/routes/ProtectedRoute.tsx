import { Navigate } from 'react-router-dom';
import { useAuthStore } from '@/features/auth/store';
import { FullScreenLoader } from '@/components/common/FullScreenLoader';

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { profile, isLoading } = useAuthStore();

  if (isLoading) return <FullScreenLoader />;
  if (!profile) return <Navigate to="/login" replace />;

  return <>{children}</>;
}