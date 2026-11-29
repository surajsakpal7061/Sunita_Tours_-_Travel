import { CRAWLER_ITEMS } from '../../data/siteData.js';

export default function ImageCrawler() {
  const tiles = [...CRAWLER_ITEMS, ...CRAWLER_ITEMS];
  return (
    <div className="group overflow-hidden bg-navy py-5" aria-label="Travel photo strip">
      <div className="flex w-max animate-marquee gap-4 group-hover:[animation-play-state:paused]">
        {tiles.map((t, i) => (
          <figure
            key={`${t.label}-${i}`}
            className="relative h-[170px] w-[270px] shrink-0 overflow-hidden rounded-2xl border-2 border-white/15"
          >
            <img src={t.image} alt={t.label} loading="lazy" className="h-full w-full object-cover transition duration-500 hover:scale-110" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-deep/90 to-transparent px-3.5 pb-2.5 pt-6 font-display text-white">
              {t.label}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
