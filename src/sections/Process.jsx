import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { processSteps } from '../data/process';
import { EASE_PREMIUM, VIEWPORT_CONFIG, staggerContainer } from '../utils/motion';

export default function Process() {
  const mobileTimelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: mobileTimelineRef,
    offset: ['start 78%', 'end 68%'],
  });
  const lineProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section id="process" className="bg-transparent py-11 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Work Process"
          title="FROM IDEA TO REALITY."
          highlightWord="REALITY."
          subtitle="A transparent, five-stage workflow designed to keep every project on schedule and built to high engineering standards."
        />

        {/* Mobile Scroll-Linked Vertical Timeline (< lg) */}
        <div ref={mobileTimelineRef} className="relative mt-7 pl-6 lg:hidden">
          {/* Background static track */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-[11px] top-2 w-[2px] rounded-full bg-white/10"
          />

          {/* Live scroll-drawn glowing orange progress line */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineProgress }}
            className="absolute bottom-4 left-[11px] top-2 w-[2px] origin-top rounded-full bg-gradient-to-b from-[#FF6B2C] via-[#FF8C5A] to-[#FF6B2C] shadow-[0_0_12px_rgba(255,107,44,0.85)]"
          />

          <div className="space-y-3.5">
            {processSteps.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0.35, x: 18, scale: 0.97 }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                  scale: 1,
                  borderColor: 'rgba(255, 107, 44, 0.38)',
                }}
                viewport={{ once: false, amount: 0.55 }}
                transition={{ duration: 0.45, delay: idx * 0.02, ease: EASE_PREMIUM }}
                whileTap={{ scale: 0.98 }}
                className="relative rounded-2xl border border-white/10 bg-[#171717]/90 p-4 shadow-[0_8px_24px_rgba(0,0,0,0.3)] backdrop-blur-sm"
              >
                {/* Animated glowing step node */}
                <motion.span
                  aria-hidden="true"
                  initial={{ scale: 0.85 }}
                  whileInView={{ scale: 1.2 }}
                  viewport={{ once: false, amount: 0.55 }}
                  transition={{ duration: 0.35, ease: EASE_PREMIUM }}
                  className="absolute -left-[22px] top-5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#FF6B2C] bg-[#090909] shadow-[0_0_12px_rgba(255,107,44,0.75)]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF6B2C]" />
                </motion.span>

                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#FF6B2C]">
                    STEP {item.step}
                  </span>
                  <h3 className="font-display text-base font-bold text-white">{item.title}</h3>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Desktop Horizontal Timeline (>= lg) */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="relative mt-14 hidden lg:block"
        >
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-6 h-px bg-gradient-to-r from-[#FF6B2C] via-[#FF6B2C]/40 to-white/10"
          />

          <div className="grid grid-cols-5 gap-5">
            {processSteps.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: EASE_PREMIUM }}
                className="relative pt-12"
              >
                <div
                  aria-hidden="true"
                  className="absolute left-0 top-3.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#FF6B2C] bg-[#090909]"
                >
                  <span className="h-2 w-2 rounded-full bg-[#FF6B2C]" />
                </div>

                <div className="h-full rounded-2xl border border-white/10 bg-[#171717] p-5 transition-colors duration-300 hover:border-[#FF6B2C]/45">
                  <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#FF6B2C]">
                    STEP {item.step}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm font-medium text-white/90">{item.description}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">{item.detail}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
