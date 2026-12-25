import { Outlet } from 'react-router-dom';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/layout/AppSidebar';
import { BottomNav } from '@/components/layout/BottomNav';
import { Header } from '@/components/layout/Header';
import { Search } from '@/components/common/Search';
import { UserProfile } from '@/components/common/UserProfile';

export default function DashboardLayout() {
  return (
    <SidebarProvider data-theme="pink">
      <AppSidebar />
      <SidebarInset className="min-w-0">
        <Header fixed>
          <p className="shrink-0 text-black">Dashboard</p>
          <div className="ml-auto flex items-center gap-3 sm:gap-4">
            <Search />
            <UserProfile />
          </div>
        </Header>
        <main className="mx-auto w-full max-w-8xl flex-1 px-4 pb-24 mt-4 md:pb-6 sm:px-7 sm:mt-8">
          <Outlet />
        </main>
      </SidebarInset>
      <BottomNav />
    </SidebarProvider>
  );
}