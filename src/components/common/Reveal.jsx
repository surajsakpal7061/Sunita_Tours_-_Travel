import { motion } from 'framer-motion';

const OFFSETS = {
  up: { x: 0, y: 36 },
  left: { x: -50, y: 0 },
  right: { x: 50, y: 0 },
};

export default function Reveal({ children, delay = 0, direction = 'up', className = '' }) {
  const from = OFFSETS[direction] || OFFSETS.up;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, ...from }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}
