import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Keyboard } from 'swiper/modules';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import 'swiper/css';
import 'swiper/css/effect-fade';
import { motion } from 'framer-motion';
import Button from '../common/Button.jsx';
import { HERO_SLIDES } from '../../data/siteData.js';

export default function HeroSlider() {
  const [swiper, setSwiper] = useState(null);
  const [active, setActive] = useState(0);

  return (
    <section className="relative h-[88vh] max-h-[780px] min-h-[560px] overflow-hidden bg-navy-deep text-white">
      <Swiper
        className="hero-swiper absolute inset-0 h-full w-full"
        modules={[Autoplay, EffectFade, Keyboard]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        speed={1400}
        loop
        keyboard={{ enabled: true }}
        autoplay={{ delay: 5500, disableOnInteraction: false }}
        onSwiper={setSwiper}
        onSlideChange={(s) => setActive(s.realIndex)}
      >
        {HERO_SLIDES.map((s) => (
          <SwiperSlide key={s.label}>
            <img src={s.image} alt={s.alt} className="h-full w-full object-cover" />
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-navy-deep/90 via-navy-deep/45 to-navy-deep/25" />

      <div className="absolute inset-x-0 top-1/2 z-20 -translate-y-1/2 px-5 sm:px-[5vw]">
        <div className="mx-auto max-w-7xl">
          <motion.h1
            className="max-w-3xl text-5xl font-extrabold leading-tight md:text-7xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Your next journey <span className="text-accent-light">starts here.</span>
          </motion.h1>
          <motion.p
            className="mb-7 mt-5 max-w-lg text-lg md:text-xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            Flights, visas, hotels and holidays, arranged by one friendly team in Panvel.
          </motion.p>
          <motion.div
            className="flex flex-wrap gap-3.5"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <Button to="/contact">
              Plan my trip <ArrowRight size={18} />
            </Button>
            <Button to="/services" variant="ghost">
              See our services
            </Button>
          </motion.div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-6 z-20 px-5 sm:px-[5vw]">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center gap-5">
            <b className="hidden min-w-[140px] font-display text-lg sm:block">{HERO_SLIDES[active].label}</b>
            <div className="flex gap-2">
              {HERO_SLIDES.map((s, i) => (
                <button
                  key={s.label}
                  type="button"
                  aria-label={`Show ${s.label}`}
                  onClick={() => swiper && swiper.slideToLoop(i)}
                  className={`h-[5px] rounded transition-all duration-300 ${
                    i === active ? 'w-14 bg-accent' : 'w-8 bg-white/40 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>
          </div>
          <div className="flex gap-2.5">
            <button
              type="button"
              aria-label="Previous slide"
              onClick={() => swiper && swiper.slidePrev()}
              className="grid h-11 w-11 place-items-center rounded-full border border-white/60 bg-navy-deep/40 transition hover:border-accent hover:bg-accent hover:text-navy-deep"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              type="button"
              aria-label="Next slide"
              onClick={() => swiper && swiper.slideNext()}
              className="grid h-11 w-11 place-items-center rounded-full border border-white/60 bg-navy-deep/40 transition hover:border-accent hover:bg-accent hover:text-navy-deep"
            >
              <ChevronRight size={22} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
