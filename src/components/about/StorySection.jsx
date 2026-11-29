import { ArrowRight } from 'lucide-react';
import Reveal from '../common/Reveal.jsx';
import Button from '../common/Button.jsx';
import jaipur from '../../assets/images/jaipur.jpg';

export default function StorySection() {
  return (
    <div className="grid items-center gap-12 md:grid-cols-2">
      <Reveal direction="left">
        <img src={jaipur} alt="Hawa Mahal, Jaipur" loading="lazy" className="w-full rounded-[26px] shadow-2xl shadow-navy/25" />
      </Reveal>
      <Reveal direction="right">
        <span className="mb-2 flex items-center gap-3 font-semibold text-accent">
          <span className="h-[3px] w-9 rounded bg-accent" />
          Our story
        </span>
        <h2 className="mb-4 text-3xl font-extrabold text-navy md:text-5xl">Travel help you can walk in and talk to</h2>
        <p className="mb-3 text-mute">
          Sunita Tours and Travel is based in Panvel, on the Mumbai-Goa Highway. We help families, couples and groups with
          air tickets, visas, passports, insurance, hotels and tours, in India and abroad.
        </p>
        <p className="mb-6 text-mute">
          One office, one team, and a straight answer when you ask what something costs or how long it takes.
        </p>
        <Button to="/services">
          See what we do <ArrowRight size={18} />
        </Button>
      </Reveal>
    </div>
  );
}
