import { Link, NavLink } from 'react-router-dom';
import { Home } from 'lucide-react';
import { cn } from 'cn';
import { navItems } from './navItems';

const NavItem = ({ title, url, icon: Icon }: (typeof navItems)[number]) => (
  <li className="min-w-0 flex-1">
    <NavLink
      to={url}
      className={({ isActive }) =>
        cn(
          'flex h-12 flex-col items-center justify-center gap-1 rounded-full text-[10px] font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring',
          isActive ? 'bg-sidebar-accent text-sidebar-accent-foreground' : 'text-muted-foreground'
        )
      }
    >
      <Icon className="size-5" />
      <span>{title}</span>
    </NavLink>
  </li>
);

// Navigasi admin di HP. Tombol tengah menuju halaman utama customer.
export function BottomNav() {
  return (
    <nav
      data-slot="bottom-nav"
      aria-label="Navigasi utama"
      className="fixed inset-x-3 bottom-3 z-40 mx-auto max-w-md rounded-full border bg-card p-1.5 shadow-lg md:hidden"
    >
      <ul className="flex items-center gap-0.5">
        {navItems.slice(0, 2).map((item) => (
          <NavItem key={item.url} {...item} />
        ))}

        <li className="flex flex-1 justify-center">
          <Link
            to="/"
            aria-label="Halaman utama customer"
            className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground outline-none transition-colors active:bg-primary/80 focus-visible:ring-3 focus-visible:ring-ring"
          >
            <Home className="size-5" />
          </Link>
        </li>

        {navItems.slice(2).map((item) => (
          <NavItem key={item.url} {...item} />
        ))}
      </ul>
    </nav>
  );
}
