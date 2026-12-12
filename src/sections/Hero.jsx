import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Globe, Palette, TrendingUp, Zap } from 'lucide-react';
import Button from '../components/Button';
import heroVisual from '../assets/hero-visual.jpg';
import { EASE_PREMIUM } from '../utils/motion';

const FLOATING_BADGES = [
  {
    id: 'design',
    label: 'Creative Design',
    icon: Palette,
    position: 'left-2 top-4 sm:left-4 sm:top-6',
    yRange: [-5, 5, -5],
    duration: 4.6,
  },
  {
    id: 'develop',
    label: 'Custom Websites',
    icon: Globe,
    position: 'left-4 bottom-3 sm:left-6 sm:bottom-5',
    yRange: [-4, 4, -4],
    duration: 5.8,
  },
  {
    id: 'grow',
    label: 'Business Growth',
    icon: TrendingUp,
    position: 'right-2 bottom-6 sm:right-4 sm:bottom-8',
    yRange: [5, -5, 5],
    duration: 5.2,
  },
];

const SPECIALTIES = [
  'Business Websites',
  'E-Commerce Platforms',
  'Custom Web Applications',
  'Mobile-First UI/UX',
];

function AnimatedLetters({ text, baseDelay = 0, className = '' }) {
  return (
    <span className={`inline-flex flex-wrap ${className}`} aria-label={text}>
      {text.split('').map((char, idx) => (
        <motion.span
          key={`${text}-${idx}`}
          aria-hidden="true"
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.42,
            delay: baseDelay + idx * 0.028,
            ease: EASE_PREMIUM,
          }}
          className="inline-block"
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </span>
  );
}

export default function Hero() {
  const [waves, setWaves] = useState([]);
  const [specialtyIdx, setSpecialtyIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSpecialtyIdx((prev) => (prev + 1) % SPECIALTIES.length);
    }, 2600);
    return () => clearInterval(timer);
  }, []);

  const scrollTo = (selector) => {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const triggerPulse = () => {
    const id = Date.now() + Math.random();
    setWaves((prev) => [...prev.slice(-4), id]);
    setTimeout(() => {
      setWaves((prev) => prev.filter((item) => item !== id));
    }, 1350);
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-transparent pb-10 pt-5 sm:pb-24 sm:pt-16 lg:pb-28 lg:pt-20"
    >
      {/* Subtle grid & lightweight breathing orange ambient glow */}
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-35" aria-hidden="true" />
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0.3, scale: 0.95 }}
        animate={{ opacity: [0.3, 0.55, 0.3], scale: [0.95, 1.06, 0.95] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-28 left-1/2 h-[300px] w-[300px] -translate-x-1/2 rounded-full bg-[#FF6B2C]/20 blur-[95px] sm:h-[460px] sm:w-[460px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-8">
          {/* Left Copy Column */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_PREMIUM }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#111111]/90 px-4 py-1.5 text-[11px] font-medium tracking-[0.18em] text-[#A1A1AA] sm:text-xs"
            >
              <motion.span
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                className="h-2 w-2 rounded-full bg-[#FF6B2C]"
                aria-hidden="true"
              />
              DESIGN. DEVELOP. GROW.
            </motion.div>

            {/* Kinetic Letter-by-Letter Hero Heading */}
            <h1 className="font-display text-[2.55rem] font-bold leading-[1.03] tracking-tight text-white sm:text-6xl lg:text-[4.25rem]">
              <span className="block">
                <AnimatedLetters text="WE BUILD" baseDelay={0.04} />
              </span>

              <span className="relative inline-block">
                <motion.span
                  animate={{
                    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                  }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                  style={{ backgroundSize: '200% 200%' }}
                  className="bg-gradient-to-r from-[#FF6B2C] via-[#FFA97A] to-[#FF6B2C] bg-clip-text text-transparent"
                >
                  <AnimatedLetters text="DIGITAL" baseDelay={0.22} />
                </motion.span>
                <motion.span
                  aria-hidden="true"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.65, delay: 0.55, ease: EASE_PREMIUM }}
                  className="absolute -bottom-1 left-0 h-[3px] w-full origin-left rounded-full bg-gradient-to-r from-[#FF6B2C] to-transparent"
                />
              </span>

              <span className="block">
                <AnimatedLetters text="EXPERIENCES." baseDelay={0.38} />
              </span>
            </h1>

            {/* Animated Specialty Ticker (works smoothly on mobile & desktop) */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.55, ease: EASE_PREMIUM }}
              className="mt-5 flex items-center gap-2 text-xs font-medium leading-none text-white/80 sm:text-sm"
            >
              <span className="leading-none text-[#FF6B2C]">Crafting:</span>
              <div className="relative flex h-6 items-center overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={SPECIALTIES[specialtyIdx]}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.32, ease: EASE_PREMIUM }}
                    className="inline-flex items-center font-display font-semibold leading-none text-white"
                  >
                    {SPECIALTIES[specialtyIdx]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.62, ease: EASE_PREMIUM }}
              className="mt-3 max-w-xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg"
            >
              We transform ideas into powerful digital experiences through creative design, modern
              technology, and innovative development.
            </motion.p>

            {/* Full-width mobile CTAs -> inline on sm+ */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.7, ease: EASE_PREMIUM }}
              className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center sm:gap-3.5"
            >
              <Button
                variant="primary"
                size="lg"
                onClick={() => scrollTo('#services')}
                className="w-full sm:w-auto"
              >
                Explore Services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                variant="secondary"
                size="lg"
                onClick={() => scrollTo('#contact')}
                className="w-full sm:w-auto"
              >
                Start a Project
              </Button>
            </motion.div>
          </div>

          {/* Right Unique Artwork + Interactive Kinetic Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: EASE_PREMIUM }}
            className="relative lg:col-span-6"
          >
            <motion.div
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.97 }}
              onClick={triggerPulse}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  triggerPulse();
                }
              }}
              aria-label="Interactive WEBCRAFT digital sculpture"
              className="group relative mx-auto flex aspect-square max-w-[260px] cursor-pointer items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B2C] sm:max-w-[440px] lg:max-w-[500px]"
            >
              {/* Outer slow orbital ring */}
              <motion.div
                aria-hidden="true"
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                className="pointer-events-none absolute inset-2 rounded-full border border-dashed border-white/15"
              >
                <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#FF6B2C] shadow-[0_0_12px_#FF6B2C]" />
              </motion.div>

              {/* Inner counter-rotating ring */}
              <motion.div
                aria-hidden="true"
                animate={{ rotate: -360 }}
                transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
                className="pointer-events-none absolute inset-7 rounded-full border border-[#FF6B2C]/25 sm:inset-9"
              >
                <span className="absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-white/70" />
              </motion.div>

              {/* Multi-Ring Concentric Tap / Click Waves */}
              {waves.map((waveId) => (
                <div key={waveId} aria-hidden="true" className="pointer-events-none absolute inset-0">
                  <motion.span
                    initial={{ opacity: 0.9, scale: 0.55 }}
                    animate={{ opacity: 0, scale: 1.45 }}
                    transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-3 rounded-full border-2 border-[#FF6B2C] shadow-[0_0_24px_rgba(255,107,44,0.75)]"
                  />
                  <motion.span
                    initial={{ opacity: 0.75, scale: 0.55 }}
                    animate={{ opacity: 0, scale: 1.6 }}
                    transition={{ duration: 1.05, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-3 rounded-full border border-[#FFA97A]"
                  />
                  <motion.span
                    initial={{ opacity: 0.5, scale: 0.6 }}
                    animate={{ opacity: 0, scale: 1.75 }}
                    transition={{ duration: 1.25, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-3 rounded-full border border-[#FF6B2C]/60 bg-[#FF6B2C]/10"
                  />
                </div>
              ))}

              {/* Rotating Artwork (compositor-thread 60fps spin) */}
              <div className="relative h-[82%] w-[82%] overflow-hidden rounded-full border border-white/10 bg-[#090909] shadow-[0_0_60px_rgba(255,107,44,0.18)]">
                <div className="h-full w-full scale-110">
                  <img
                    src={heroVisual}
                    alt="Futuristic 3D geometric digital sculpture representing WEBCRAFT engineering"
                    className="h-full w-full animate-[spin_20s_linear_infinite] object-cover will-change-transform motion-reduce:animate-none"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,transparent_50%,#090909_100%)]"
                />
              </div>

              {/* Floating Interactive Capability Badges */}
              {FLOATING_BADGES.map((badge) => {
                const Icon = badge.icon;
                return (
                  <motion.div
                    key={badge.id}
                    animate={{ y: badge.yRange }}
                    transition={{
                      duration: badge.duration,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className={`pointer-events-none absolute z-20 flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#111111]/90 px-3 py-1.5 text-[11px] font-medium text-white shadow-lg backdrop-blur-md sm:px-3.5 sm:py-2 sm:text-xs ${badge.position}`}
                  >
                    <Icon className="h-3.5 w-3.5 text-[#FF6B2C]" aria-hidden="true" />
                    <span>{badge.label}</span>
                  </motion.div>
                );
              })}

              {/* Subtle Tap hint on mobile */}
              <div className="pointer-events-none absolute -bottom-2 right-4 flex items-center gap-1 rounded-full border border-white/10 bg-[#171717]/90 px-2.5 py-1 text-[10px] font-medium text-[#A1A1AA] sm:hidden">
                <Zap className="h-3 w-3 text-[#FF6B2C]" aria-hidden="true" />
                Tap
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
