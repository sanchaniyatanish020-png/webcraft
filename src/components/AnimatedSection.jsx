import { motion } from 'framer-motion';
import { EASE_PREMIUM, VIEWPORT_CONFIG } from '../utils/motion';

export default function AnimatedSection({
  children,
  id,
  className = '',
  delay = 0,
  as = 'section',
}) {
  const Component = motion[as] || motion.section;

  return (
    <Component
      id={id}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_CONFIG}
      transition={{ duration: 0.55, delay, ease: EASE_PREMIUM }}
      className={className}
    >
      {children}
    </Component>
  );
}
