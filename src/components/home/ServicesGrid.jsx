import Reveal from '../common/Reveal.jsx';
import { SERVICES } from '../../data/siteData.js';

export default function ServicesGrid() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {SERVICES.map((s, i) => {
        const Icon = s.icon;
        return (
          <Reveal key={s.title} delay={(i % 4) * 0.08} className="h-full">
            <div className="group relative h-full overflow-hidden rounded-2xl border border-line bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-transparent hover:shadow-2xl hover:shadow-navy/15">
              <div className="mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-navy text-accent-light transition duration-300 group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-accent group-hover:text-navy-deep">
                <Icon size={26} />
              </div>
              <h3 className="mb-1.5 text-xl font-bold text-navy">{s.title}</h3>
              <p className="text-[15px] text-mute">{s.text}</p>
              <span className="absolute bottom-0 left-0 h-1 w-0 bg-accent transition-all duration-500 group-hover:w-full" />
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
