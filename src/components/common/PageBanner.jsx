import { motion } from 'framer-motion';

export default function PageBanner({ title, text }) {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-navy-deep via-navy-2 to-navy-deep px-5 pb-16 pt-24 text-center text-white">
      <motion.span
        className="absolute -left-16 top-6 h-56 w-56 rounded-full border-2 border-accent/40"
        animate={{ y: [0, -14, 0] }}
        transition={{ repeat: Infinity, duration: 7, ease: 'easeInOut' }}
      />
      <motion.span
        className="absolute -right-10 bottom-4 h-40 w-40 rounded-full border-2 border-accent/40"
        animate={{ y: [0, -14, 0] }}
        transition={{ repeat: Infinity, duration: 8, ease: 'easeInOut', delay: 1.5 }}
      />
      <motion.h1
        className="relative text-4xl font-extrabold md:text-6xl"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {title}
      </motion.h1>
      <motion.p
        className="relative mx-auto mt-3 max-w-xl text-lg text-white/90"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15 }}
      >
        {text}
      </motion.p>
      <span className="absolute bottom-0 left-1/2 h-1.5 w-32 -translate-x-1/2 rounded-t bg-accent" />
    </div>
  );
}
