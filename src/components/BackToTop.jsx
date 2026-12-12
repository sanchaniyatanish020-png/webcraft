import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { EASE_PREMIUM } from '../utils/motion';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          initial={{ opacity: 0, scale: 0.8, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 16 }}
          transition={{ duration: 0.25, ease: EASE_PREMIUM }}
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.9 }}
          className="fixed bottom-20 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#090909]/85 text-white shadow-[0_8px_28px_rgba(0,0,0,0.6),0_0_20px_rgba(255,107,44,0.22)] backdrop-blur-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B2C] sm:bottom-24 sm:right-6"
        >
          {/* Circular scroll progress ring */}
          <svg
            viewBox="0 0 44 44"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
          >
            <circle
              cx="22"
              cy="22"
              r="20"
              fill="none"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="2"
            />
            <motion.circle
              cx="22"
              cy="22"
              r="20"
              fill="none"
              stroke="#FF6B2C"
              strokeWidth="2.2"
              strokeLinecap="round"
              style={{ pathLength: scrollYProgress }}
            />
          </svg>

          <ArrowUp className="relative z-10 h-5 w-5 text-[#FF6B2C]" aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
