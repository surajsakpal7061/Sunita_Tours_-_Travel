import { Link } from 'react-router-dom';
import Reveal from '../common/Reveal.jsx';
import SectionHeading from '../common/SectionHeading.jsx';
import { DESTINATIONS } from '../../data/siteData.js';

export default function ExploreIndia() {
  return (
    <section className="bg-white px-5 py-20">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="Destinations"
          title="Explore India"
          text="Backwaters, beaches, palaces and gateways. Pick a place and we will plan the rest."
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {DESTINATIONS.map((d, i) => (
            <Reveal key={d.name} delay={(i % 3) * 0.1}>
              <Link
                to="/contact"
                className="group relative block aspect-[4/3] overflow-hidden rounded-3xl bg-navy shadow-xl shadow-navy/20"
              >
                <img
                  src={d.image}
                  alt={d.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-[1200ms] group-hover:scale-110"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-transparent to-transparent" />
                <b className="absolute right-3.5 top-3.5 z-10 -translate-y-16 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-navy-deep transition duration-300 group-hover:translate-y-0">
                  {d.tag}
                </b>
                <div className="absolute inset-x-5 bottom-4 z-10 text-white transition duration-300 group-hover:-translate-y-2">
                  <h3 className="text-3xl font-bold">{d.name}</h3>
                  <span className="text-[15px] opacity-90">{d.text}</span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
