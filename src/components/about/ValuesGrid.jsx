import Reveal from '../common/Reveal.jsx';
import { VALUES } from '../../data/siteData.js';

export default function ValuesGrid() {
  return (
    <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {VALUES.map((v, i) => {
        const Icon = v.icon;
        const dark = i % 2 === 0;
        return (
          <Reveal key={v.title} delay={i * 0.1} className="h-full">
            <div
              className={`h-full rounded-2xl p-6 transition duration-300 hover:-translate-y-2 ${
                dark ? 'bg-navy text-[#dbe6f5]' : 'border border-line bg-white text-mute'
              }`}
            >
              <Icon size={28} className="mb-3 text-accent" />
              <h3 className={`mb-1 text-xl font-bold ${dark ? 'text-white' : 'text-navy'}`}>{v.title}</h3>
              <p>{v.text}</p>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
