import { Link, NavLink, matchPath, useLocation } from 'react-router-dom';
import { cn } from 'cn';
import { UserProfile } from '@/components/common/UserProfile';
import { navItems } from './navItems';
import Logo from '../common/Logo';
import { useEffect, useState } from 'react';

function useScrolled(threshold = 16) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);

  return scrolled;
}

// Menu pill di tengah, khusus desktop. Di HP digantikan BottomNav.
function PillNav({ scrolled }: { scrolled: boolean }) {
  const { pathname } = useLocation();
  const activeIndex = navItems.findIndex(({ url }) =>
    matchPath({ path: url, end: false }, pathname)
  );

  return (
    <nav
      aria-label="Navigasi utama"
      className={cn(
        'pointer-events-auto hidden rounded-full p-2 transition-[background-color,border-color,box-shadow] duration-300 motion-reduce:transition-none md:block',
        scrolled
          ? 'bg-transparent'
          : 'bg-card'
      )}
    >
      <ul className="relative grid auto-cols-fr grid-flow-col">
        {/* Sliding indicator */}
        <li
          aria-hidden="true"
          className={cn(
            'absolute inset-y-0 left-0 rounded-full bg-sidebar-accent transition-[transform,opacity] duration-300 ease-out motion-reduce:transition-none',
            activeIndex === -1 && 'opacity-0'
          )}
          style={{
            width: `${100 / navItems.length}%`,
            transform: `translateX(${Math.max(activeIndex, 0) * 100}%)`,
          }}
        />

        {navItems.map(({ title, url }) => (
          <li key={url} className="relative">
            <NavLink
              to={url}
              className={({ isActive }) =>
                cn(
                  'flex h-9 items-center justify-center gap-2 whitespace-nowrap rounded-full px-4 font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring',
                  isActive
                    ? 'text-sidebar-accent-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                )
              }
            >
              {/* <Icon className="hidden size-4 lg:block" /> */}
              {title}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function TopNav() {
  const scrolled = useScrolled();

  return (
    <header className="pointer-events-none sticky top-4 z-40 mx-auto grid w-full max-w-8xl grid-cols-[1fr_auto] items-center gap-4 px-4 sm:px-7 md:grid-cols-[1fr_auto_1fr]">
      <div
        aria-hidden="true"
        className={cn(
          'absolute inset-x-1 -inset-y-2 -z-10 rounded-2xl border bg-background/70 shadow-lg backdrop-blur-lg transition-opacity duration-300 motion-reduce:transition-none sm:inset-x-3',
          scrolled ? 'pointer-events-auto opacity-100' : 'opacity-0'
        )}
      />

      <Link
        to="/"
        aria-label="Halaman utama customer"
        className="pointer-events-auto justify-self-start rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Link to="/" className="focus-ring justify-self-start rounded-xl" aria-label="Ikigai, ke halaman Guidelines">
        <Logo />
      </Link>
      </Link>

      <PillNav scrolled={scrolled} />

      <div className="pointer-events-auto flex items-center gap-3 justify-self-end">
        <UserProfile />
      </div>
    </header>
  );
}