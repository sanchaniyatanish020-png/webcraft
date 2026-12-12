import { motion } from 'framer-motion';
import {
  Gauge,
  Headphones,
  MousePointerClick,
  Sliders,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { EASE_PREMIUM, VIEWPORT_CONFIG } from '../utils/motion';

const REASONS = [
  {
    title: 'Modern & Creative Design',
    description:
      'Distinctive dark and futuristic visual systems tailored to make your brand stand out.',
    icon: Sparkles,
  },
  {
    title: 'Mobile-First Development',
    description:
      'Designed for smartphones first, then scaled seamlessly to tablets and desktop displays.',
    icon: Smartphone,
  },
  {
    title: 'Performance Optimization',
    description:
      'Clean code, lazy loading, and lightweight animations built for fast Core Web Vitals.',
    icon: Gauge,
  },
  {
    title: 'Smooth User Experience',
    description:
      'Intuitive navigation, clear typography, and responsive touch feedback on every interaction.',
    icon: MousePointerClick,
  },
  {
    title: 'Custom Solutions',
    description:
      'Engineered around your exact business goals rather than rigid off-the-shelf templates.',
    icon: Sliders,
  },
  {
    title: 'Dedicated Project Support',
    description:
      'Clear communication from initial discovery through testing, launch, and post-launch care.',
    icon: Headphones,
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-webcraft" className="bg-[#111111]/40 py-11 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="The WEBCRAFT Standard"
          title="WHY BUSINESSES CHOOSE WEBCRAFT."
          highlightWord="WEBCRAFT."
          subtitle="We pair creative visual direction with disciplined engineering so your website looks sharp and performs reliably."
        />

        <div className="mt-7 grid grid-cols-1 gap-3 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {REASONS.map((reason, idx) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.45, delay: (idx % 3) * 0.06, ease: EASE_PREMIUM }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                className="group flex items-start gap-3.5 rounded-2xl border border-white/10 bg-[#171717]/90 p-4 backdrop-blur-sm transition-colors duration-300 hover:border-[#FF6B2C]/45 sm:block sm:p-6"
              >
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#FF6B2C]/25 bg-[#FF6B2C]/10 text-[#FF6B2C] transition-colors group-hover:bg-[#FF6B2C] group-hover:text-white sm:mb-4 sm:h-11 sm:w-11">
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold leading-snug text-white sm:text-xl">
                    {reason.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA] sm:mt-2 sm:text-base">
                    {reason.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
