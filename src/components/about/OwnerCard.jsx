import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import Reveal from '../common/Reveal.jsx';
import Button from '../common/Button.jsx';
import { BUSINESS } from '../../data/siteData.js';
import ownerPhoto from '../../assets/images/owner.jpg';

export default function OwnerCard() {
  return (
    <Reveal>
      <div className="grid items-center gap-10 rounded-[30px] border border-line bg-white p-6 shadow-2xl shadow-navy/10 md:grid-cols-[minmax(240px,340px)_1fr] md:gap-12 md:p-9">
        <div className="relative mx-auto w-full max-w-[320px]">
          <span className="absolute inset-0 translate-x-3.5 translate-y-3.5 rounded-3xl border-[3px] border-accent" />
          <img
            src={ownerPhoto}
            alt={`${BUSINESS.owner}, owner of ${BUSINESS.name}`}
            className="relative aspect-square w-full rounded-3xl object-cover"
          />
        </div>

        <div>
          <span className="mb-2 flex items-center gap-3 font-semibold text-accent">
            <span className="h-[3px] w-9 rounded bg-accent" />
            Owner
          </span>
          <h2 className="text-4xl font-extrabold text-navy md:text-5xl">{BUSINESS.owner}</h2>
          <p className="mb-5 mt-1 font-semibold text-accent">Owner, {BUSINESS.name}</p>

          <ul className="mb-6 space-y-3">
            <li className="flex gap-3">
              <MapPin size={20} className="mt-1 shrink-0 text-accent" />
              <span>{BUSINESS.address}</span>
            </li>
            <li className="flex gap-3">
              <Phone size={20} className="mt-1 shrink-0 text-accent" />
              <span>{BUSINESS.phones.join(', ')}</span>
            </li>
            <li className="flex gap-3">
              <Mail size={20} className="mt-1 shrink-0 text-accent" />
              <span className="break-all">{BUSINESS.email}</span>
            </li>
          </ul>

          <div className="flex flex-wrap gap-3">
            <Button href={BUSINESS.phoneLink}>
              <Phone size={18} /> Call Vilas
            </Button>
            <Button href={`https://wa.me/${BUSINESS.whatsapp}`} target="_blank" rel="noopener noreferrer" variant="navy">
              <MessageCircle size={18} /> WhatsApp
            </Button>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
