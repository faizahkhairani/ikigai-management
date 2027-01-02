import { useState, useEffect, useRef } from "react";
import { NavLink, Link } from "react-router-dom";
import Logo from "@/components/common/Logo";


const NAV = [
  { to: "/", label: "Guidelines"},
  { to: "/track", label: "Tracking" },
  { to: "/unclaimed", label: "Unclaimed" },
  { to: "/order-form", label: "Submit Form" },
];


function useDismiss(open: boolean, close: () => void) {
  const navRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    function onKey(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      close();
      toggleRef.current?.focus();
    }
    function onPointer(e: PointerEvent) {
      if (!navRef.current?.contains(e.target as Node)) close();
    }

    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open, close]);

  return { navRef, toggleRef };
}

const Navbar = () => {
    const [open, setOpen] = useState(false);
    const { navRef, toggleRef } = useDismiss(open, () => setOpen(false));
    const close = () => setOpen(false);

  return (
  <div className="sticky top-2 z-10 h-16 md:top-3 md:h-19">
    <nav ref={navRef} aria-label="Menu utama" className="nav-bar ik-nav" data-open={open}>
      <Link to="/" onClick={close} className="focus-ring justify-self-start rounded-xl" aria-label="Ikigai, ke halaman Guidelines">
        <Logo />
      </Link>

      <button
        ref={toggleRef}
        type="button"
        className="nav-toggle"
        aria-expanded={open}
        aria-controls="ik-menu"
        aria-label={open ? "Tutup menu" : "Buka menu"}
        onClick={() => setOpen(!open)}
      >
        <span className="burger" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </button>

      <div id="ik-menu" className="nav-menu" data-open={open}>
        <div className="overflow-hidden md:overflow-visible">
          <ul className="nav-list">
            {NAV.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} onClick={close} viewTransition className="nav-link">
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  </div>
);
}

export default Navbar
