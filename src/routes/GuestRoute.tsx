import { Navigate } from 'react-router-dom';
import { useAuthStore } from '@/features/auth/store';
import { FullScreenLoader } from '@/components/common/FullScreenLoader';

export function GuestRoute({ children }: { children: React.ReactNode }) {
  const { profile, isLoading } = useAuthStore();

  if (isLoading) return <FullScreenLoader />
  if (profile) return <Navigate to="/dashboard" replace />;

  return <>{children}</>;
}