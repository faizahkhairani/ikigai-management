import { Outlet } from 'react-router-dom';
import { BottomNav } from '@/components/layout/BottomNav';
import { TopNav } from '@/components/layout/TopNav';

export default function DashboardLayout() {
  return (
    <div data-theme="pink" className="flex min-h-svh w-full flex-col bg-background">
      <TopNav />
      <main className="mx-auto mt-12 w-full max-w-8xl flex-1 px-4 pb-24 sm:px-7 md:pb-6">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  );
}