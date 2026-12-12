import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ChevronDown, Compass, Target, Zap } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { EASE_PREMIUM, VIEWPORT_CONFIG } from '../utils/motion';

const PILLARS = [
  {
    id: 'vision',
    title: 'Our Vision',
    icon: Compass,
    content:
      'To set the standard for modern digital craftsmanship—empowering ambitious businesses worldwide with web experiences that feel effortless, memorable, and built for the future.',
  },
  {
    id: 'mission',
    title: 'Our Mission',
    icon: Target,
    content:
      'To combine thoughtful UI/UX design, mobile-first engineering, and scalable full-stack technology to turn complex business ideas into high-performing digital products.',
  },
  {
    id: 'approach',
    title: 'Our Approach',
    icon: Zap,
    content:
      'Every project starts on mobile screens, prioritizes clean architecture and speed, and moves through a transparent 5-step workflow from discovery to launch.',
  },
];

// Strictly factual agency capability & standard metrics (no invented client counts or fake numbers)
const AGENCY_METRICS = [
  { value: 100, suffix: '%', label: 'Mobile-First Architecture' },
  { value: 6, suffix: '', label: 'Specialized Services' },
  { value: 5, suffix: '', label: 'Structured Delivery Phases' },
  { value: 100, suffix: '%', label: 'Custom-Built Solutions' },
];

function AnimatedCounter({ value, suffix }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const duration = 900;
    const start = performance.now();
    let frame;

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

export default function About() {
  const [activePillar, setActivePillar] = useState('');

  return (
    <section id="about" className="bg-[#111111]/40 py-11 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:gap-14">
          {/* Left Narrative */}
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="About Agency"
              title="WE ARE WEBCRAFT."
              highlightWord="WEBCRAFT."
              subtitle="WEBCRAFT is a creative web development agency focused on building modern, functional, and visually engaging digital experiences. We combine creativity, technology, and strategy to help businesses establish a powerful online presence."
            />

            {/* Factual Animated Agency Standards Grid */}
            <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-4">
              {AGENCY_METRICS.map((metric, idx) => (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, y: 20, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{ duration: 0.45, delay: idx * 0.08, ease: EASE_PREMIUM }}
                  whileTap={{ scale: 0.98 }}
                  className="rounded-2xl border border-white/10 bg-[#171717]/90 p-3.5 backdrop-blur-sm sm:p-5"
                >
                  <div className="font-display text-2xl font-bold text-[#FF6B2C] sm:text-4xl">
                    <AnimatedCounter value={metric.value} suffix={metric.suffix} />
                  </div>
                  <p className="mt-1.5 text-xs font-medium text-[#A1A1AA] sm:text-sm">
                    {metric.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Vision / Mission / Approach Interactive Accordion */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="space-y-3.5">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                const isOpen = activePillar === pillar.id;

                return (
                  <motion.div
                    key={pillar.id}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT_CONFIG}
                    transition={{ duration: 0.45, ease: EASE_PREMIUM }}
                    className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
                      isOpen
                        ? 'border-[#FF6B2C]/50 bg-[#171717]'
                        : 'border-white/10 bg-[#090909]/60 hover:border-white/20'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setActivePillar(isOpen ? '' : pillar.id)}
                      aria-expanded={isOpen}
                      className="flex min-h-[60px] w-full items-center justify-between gap-4 px-5 py-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B2C]"
                    >
                      <div className="flex items-center gap-3.5">
                        <div
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                            isOpen
                              ? 'border-[#FF6B2C]/40 bg-[#FF6B2C]/15 text-[#FF6B2C]'
                              : 'border-white/10 bg-[#171717] text-[#A1A1AA]'
                          }`}
                        >
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <span className="font-display text-lg font-bold text-white sm:text-xl">
                          {pillar.title}
                        </span>
                      </div>

                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#A1A1AA] transition-transform duration-300 ${
                          isOpen ? 'rotate-180 text-[#FF6B2C]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <motion.div
                      initial={false}
                      animate={{
                        height: isOpen ? 'auto' : 0,
                        opacity: isOpen ? 1 : 0,
                      }}
                      transition={{ duration: 0.28, ease: EASE_PREMIUM }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 pl-[4.5rem] text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                        {pillar.content}
                      </p>
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
