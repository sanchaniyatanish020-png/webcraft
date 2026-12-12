import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import Button from '../components/Button';
import { services } from '../data/services';
import { EASE_PREMIUM } from '../utils/motion';

export default function Services({ onSelectService }) {
  const [selectedService, setSelectedService] = useState(null);

  const handleStartWithService = (serviceTitle) => {
    setSelectedService(null);
    if (onSelectService) {
      onSelectService(serviceTitle);
    }
    const contactEl = document.querySelector('#contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="bg-transparent py-11 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Capabilities"
          title="WHAT WE CREATE."
          highlightWord="CREATE."
          subtitle="From high-converting business websites to full-stack custom web applications, every solution is engineered mobile-first."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.65, ease: EASE_PREMIUM }}
          className="-mx-4 mt-7 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:mt-12 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3"
        >
          {services.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={index}
              onLearnMore={setSelectedService}
            />
          ))}
        </motion.div>

        <p className="mt-2 flex items-center gap-1.5 text-[11px] font-medium text-[#A1A1AA]/80 sm:hidden">
          <span className="h-1.5 w-1.5 rounded-full bg-[#FF6B2C]" aria-hidden="true" />
          Swipe to explore all 6 services
        </p>
      </div>

      {/* Service Details Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedService(null)}
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/80 p-0 backdrop-blur-sm sm:items-center sm:p-4"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="service-modal-title"
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
              transition={{ duration: 0.3, ease: EASE_PREMIUM }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-t-3xl border border-white/15 bg-[#111111] p-6 shadow-2xl sm:rounded-3xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FF6B2C]">
                    Service Overview
                  </span>
                  <h3
                    id="service-modal-title"
                    className="mt-1 font-display text-2xl font-bold text-white"
                  >
                    {selectedService.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  aria-label="Close service details"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#171717] text-[#A1A1AA] hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                {selectedService.overview}
              </p>

              <div className="mt-6">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-white/80">
                  What&apos;s Included
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {selectedService.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#A1A1AA]">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B2C]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button
                  className="w-full"
                  onClick={() => handleStartWithService(selectedService.title)}
                >
                  Request This Service
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
