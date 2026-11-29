import { Link } from 'react-router-dom';
import { ArrowRight, Phone, Mail, MapPin } from 'lucide-react';
import Button from '../common/Button.jsx';
import { BUSINESS, NAV_LINKS } from '../../data/siteData.js';
import logo from '../../assets/images/logo.png';

const FOOT_SERVICES = ['Visa and passport', 'Air tickets', 'Hotels and tours', 'Insurance and forex'];

function FootTitle({ children }) {
  return (
    <h4 className="relative mb-4 pb-2.5 font-display text-lg font-bold text-white after:absolute after:bottom-0 after:left-0 after:h-[3px] after:w-9 after:rounded after:bg-accent">
      {children}
    </h4>
  );
}

export default function Footer() {
  return (
    <footer className="mt-20 border-t-4 border-accent bg-navy-deep px-5 pb-6 text-[#b9c8dd]">
      <div className="mx-auto -mt-16 flex max-w-7xl flex-wrap items-center justify-between gap-5 rounded-3xl bg-accent px-8 py-7 text-navy-deep shadow-2xl">
        <div>
          <h3 className="text-3xl font-extrabold">Ready to fly?</h3>
          <p>Call {BUSINESS.phones[0]} and plan your trip today.</p>
        </div>
        <Button to="/contact" variant="navy">
          Get in touch <ArrowRight size={18} />
        </Button>
      </div>

      <div className="mx-auto mt-14 grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1.1fr_1.5fr]">
        <div>
          <div className="mb-4 flex items-center gap-3 text-white">
            <img src={logo} alt="" className="h-11 w-11 rounded-full bg-white object-cover" />
            <span className="font-display text-xl font-extrabold leading-tight">
              Sunita
              <small className="block font-body text-[10px] font-medium tracking-[0.14em] opacity-80">TOURS AND TRAVEL</small>
            </span>
          </div>
          <p className="mb-2">Visas, passports, flights, hotels, insurance and tours from one desk in Panvel.</p>
          <p>
            Owner: <b className="text-white">{BUSINESS.owner}</b>
          </p>
        </div>

        <div>
          <FootTitle>Explore</FootTitle>
          <ul className="space-y-2.5">
            {NAV_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="inline-block transition hover:translate-x-1.5 hover:text-accent-light">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <FootTitle>Services</FootTitle>
          <ul className="space-y-2.5">
            {FOOT_SERVICES.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>

        <div>
          <FootTitle>Reach us</FootTitle>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-3">
              <Phone size={18} className="mt-0.5 shrink-0 text-accent-light" />
              <span>
                {BUSINESS.phones[0]}
                <br />
                {BUSINESS.phones[1]}
              </span>
            </li>
            <li className="flex gap-3">
              <Mail size={18} className="mt-0.5 shrink-0 text-accent-light" />
              <span className="break-all">{BUSINESS.email}</span>
            </li>
            <li className="flex gap-3">
              <MapPin size={18} className="mt-0.5 shrink-0 text-accent-light" />
              <span>{BUSINESS.shortAddress}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-7xl flex-wrap justify-between gap-2 border-t border-white/15 pt-5 text-sm opacity-85">
        <span>&copy; {new Date().getFullYear()} Sunita Tours and Travel. All rights reserved.</span>
        <span>Made for happy travellers</span>
      </div>
    </footer>
  );
}
