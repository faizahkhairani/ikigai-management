import { useEffect } from 'react';
import { authService } from '../services/AuthService';
import { useAuthStore } from '../store';
import { Outlet } from 'react-router-dom';
import { FullScreenLoader } from '@/components/common/FullScreenLoader';

export function AuthProvider() {
  const { setProfile, setLoading, isLoading } = useAuthStore();

  useEffect(() => {
    authService
      .me()
      .then(({ data }) => setProfile(data.admin))
      .catch(() => setProfile(null)) // 401 = belum login / cookie expired
      .finally(() => setLoading(false));
  }, []);

  if (isLoading) return <FullScreenLoader />;

  return <><Outlet/></>;
}