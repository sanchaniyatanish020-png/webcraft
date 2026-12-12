import { motion } from 'framer-motion';
import {
  ArrowRight,
  Cpu,
  Globe,
  Layers,
  Palette,
  ShoppingBag,
  Smartphone,
} from 'lucide-react';
import { EASE_PREMIUM, VIEWPORT_CONFIG } from '../utils/motion';

const ICON_MAP = {
  Globe,
  ShoppingBag,
  Layers,
  Cpu,
  Palette,
  Smartphone,
};

export default function ServiceCard({ service, index, onLearnMore }) {
  const IconComponent = ICON_MAP[service.icon] || Globe;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={VIEWPORT_CONFIG}
      transition={{ duration: 0.48, delay: (index % 3) * 0.08, ease: EASE_PREMIUM }}
      whileHover={{ y: -5 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onLearnMore(service)}
      className="group relative flex w-[78vw] max-w-[295px] shrink-0 snap-center cursor-pointer flex-col justify-between rounded-2xl border border-white/10 bg-[#171717]/90 p-5 backdrop-blur-sm transition-colors duration-300 hover:border-[#FF6B2C]/50 focus-within:border-[#FF6B2C]/50 sm:w-auto sm:max-w-none sm:p-7"
    >
      <div>
        <div className="mb-4 flex items-center justify-between sm:mb-5">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#FF6B2C]/25 bg-[#FF6B2C]/10 text-[#FF6B2C] transition-colors duration-300 group-hover:bg-[#FF6B2C] group-hover:text-white sm:h-12 sm:w-12">
            <IconComponent className="h-5 w-5" aria-hidden="true" />
          </div>
          <span className="font-display text-xs font-semibold tracking-widest text-white/30">
            0{index + 1}
          </span>
        </div>

        <h3 className="font-display text-lg font-bold leading-snug text-white transition-colors group-hover:text-[#FF6B2C] sm:text-xl">
          {service.title}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA] sm:mt-2.5 sm:text-base">
          {service.shortDescription}
        </p>
      </div>

      <div className="mt-5 border-t border-white/5 pt-3 sm:mt-6 sm:pt-4">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onLearnMore(service);
          }}
          className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-white transition-colors group-hover:text-[#FF6B2C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B2C] rounded-lg sm:min-h-[44px]"
        >
          Learn More
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </button>
      </div>
    </motion.article>
  );
}
