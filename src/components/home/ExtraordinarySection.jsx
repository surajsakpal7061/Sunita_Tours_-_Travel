import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Reveal from '../common/Reveal.jsx';
import Button from '../common/Button.jsx';
import Counter from '../common/Counter.jsx';

const STATS = [
  { to: 8, suffix: '', label: 'services' },
  { to: 6, suffix: '+', label: 'featured cities' },
  { to: 2, suffix: '', label: 'phone lines' },
];

export default function ExtraordinarySection({ title = 'Some Journeys Deserve to Be Extraordinary.', text, showStats = true }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-navy-deep via-navy-2 to-navy-deep px-5 py-24 text-center text-white">
      <motion.span
        className="absolute -left-16 top-8 h-56 w-56 rounded-full border-2 border-accent/40"
        animate={{ y: [0, -14, 0] }}
        transition={{ repeat: Infinity, duration: 7, ease: 'easeInOut' }}
      />
      <motion.span
        className="absolute bottom-6 right-[6%] h-40 w-40 rounded-full border-2 border-accent/40"
        animate={{ y: [0, -14, 0] }}
        transition={{ repeat: Infinity, duration: 8, ease: 'easeInOut', delay: 1.5 }}
      />
      <div className="relative mx-auto max-w-7xl">
        <Reveal>
          <h2 className="mx-auto mb-4 max-w-4xl text-4xl font-extrabold md:text-6xl">{title}</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mb-8 max-w-xl text-lg text-white/90">
            {text || 'Tell us where you want to go. We will sort the tickets, stay and paperwork so you only have to pack.'}
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <Button to="/contact">
            Start planning <ArrowRight size={18} />
          </Button>
        </Reveal>
        {showStats && (
          <div className="mt-12 flex flex-wrap justify-center gap-10 md:gap-20">
            {STATS.map((s, i) => (
              <Reveal key={s.label} delay={0.2 + i * 0.1}>
                <b className="block font-display text-5xl font-extrabold text-accent-light">
                  <Counter to={s.to} suffix={s.suffix} />
                </b>
                <span>{s.label}</span>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
