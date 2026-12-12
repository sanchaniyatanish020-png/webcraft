import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { testimonials } from '../data/testimonials';
import { EASE_PREMIUM } from '../utils/motion';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  // Only render this section when genuine testimonials are available
  if (!testimonials || testimonials.length === 0) {
    return null;
  }

  const current = testimonials[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="testimonials" className="bg-[#111111] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Client Feedback"
          title="WHAT PEOPLE SAY."
          highlightWord="SAY."
        />

        <div className="mt-10 rounded-3xl border border-white/10 bg-[#171717] p-6 sm:p-10">
          <Quote className="h-8 w-8 text-[#FF6B2C]" aria-hidden="true" />

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id || activeIndex}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: EASE_PREMIUM }}
              className="mt-5"
            >
              <blockquote className="font-display text-xl font-medium leading-relaxed text-white sm:text-2xl">
                &ldquo;{current.quote}&rdquo;
              </blockquote>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                <div>
                  <p className="font-display text-base font-bold text-white">{current.name}</p>
                  <p className="text-sm text-[#A1A1AA]">
                    {current.role}
                    {current.project ? ` • ${current.project}` : ''}
                  </p>
                </div>

                {testimonials.length > 1 && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous testimonial"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#111111] text-white hover:border-[#FF6B2C]"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next testimonial"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#111111] text-white hover:border-[#FF6B2C]"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
