import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../../data/siteData.js';
import logo from '../../assets/images/logo.png';

const linkClass = ({ isActive }) =>
  `rounded-full px-5 py-2 font-medium transition ${
    isActive ? 'bg-accent text-navy-deep' : 'text-white hover:bg-white/10'
  }`;

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b-2 border-accent bg-navy/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-2.5">
        <Link to="/" onClick={() => setOpen(false)} className="flex items-center gap-3 text-white">
          <img src={logo} alt="Sunita Tours and Travel logo" className="h-11 w-11 rounded-full bg-white object-cover ring-2 ring-white/40" />
          <span className="font-display text-xl font-extrabold leading-tight">
            Sunita
            <small className="block font-body text-[10px] font-medium tracking-[0.14em] opacity-80">TOURS AND TRAVEL</small>
          </span>
        </Link>

        <nav className="hidden gap-1 md:flex" aria-label="Main">
          {NAV_LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          className="text-white md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 bg-navy px-5 pb-4 md:hidden" aria-label="Mobile">
          {NAV_LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={linkClass} onClick={() => setOpen(false)}>
              {l.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
