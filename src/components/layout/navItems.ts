import { Layers, LayoutDashboard, Package, Users } from 'lucide-react';

// Menu utama admin, dipakai sidebar (desktop) dan bottom nav (HP)
export const navItems = [
  { title: 'Dashboard', url: '/dashboard', icon: LayoutDashboard },
  { title: 'Orders', url: '/orders', icon: Package },
  { title: 'Batch', url: '/batch', icon: Layers },
  { title: 'Customers', url: '/customers', icon: Users },
];
