import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import Reveal from '../common/Reveal.jsx';
import { BUSINESS } from '../../data/siteData.js';

const ITEMS = [
  {
    icon: Phone,
    title: 'Call',
    lines: BUSINESS.phones,
    href: BUSINESS.phoneLink,
  },
  {
    icon: MessageCircle,
    title: 'WhatsApp',
    lines: [BUSINESS.phones[0]],
    href: `https://wa.me/${BUSINESS.whatsapp}`,
  },
  {
    icon: Mail,
    title: 'Email',
    lines: [BUSINESS.email],
    href: `mailto:${BUSINESS.email}`,
  },
  {
    icon: MapPin,
    title: 'Visit',
    lines: [BUSINESS.address],
    href: null,
  },
];

export default function ContactInfo() {
  return (
    <div className="space-y-4">
      {ITEMS.map((item, i) => {
        const Icon = item.icon;
        const body = (
          <>
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-navy text-accent-light">
              <Icon size={22} />
            </span>
            <div className="min-w-0">
              <b>{item.title}</b>
              {item.lines.map((l) => (
                <div key={l} className="break-words">
                  {l}
                </div>
              ))}
            </div>
          </>
        );
        const cls =
          'flex items-start gap-4 rounded-2xl border border-line bg-white p-5 transition duration-300 hover:translate-x-2 hover:shadow-xl hover:shadow-navy/10';
        return (
          <Reveal key={item.title} direction="left" delay={i * 0.08}>
            {item.href ? (
              <a href={item.href} className={cls} {...(item.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                {body}
              </a>
            ) : (
              <div className={cls}>{body}</div>
            )}
          </Reveal>
        );
      })}
    </div>
  );
}
