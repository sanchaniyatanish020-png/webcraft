import { motion } from 'framer-motion';
import { EASE_PREMIUM, VIEWPORT_CONFIG } from '../utils/motion';

export default function SectionHeading({
  eyebrow,
  title,
  highlightWord,
  subtitle,
  align = 'left',
  className = '',
}) {
  const alignment = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  const renderTitle = () => {
    if (!highlightWord || !title.includes(highlightWord)) {
      return title;
    }
    const parts = title.split(highlightWord);
    return (
      <>
        {parts[0]}
        <span className="text-[#FF6B2C]">{highlightWord}</span>
        {parts.slice(1).join(highlightWord)}
      </>
    );
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_CONFIG}
      className={`flex max-w-3xl flex-col ${alignment} ${className}`}
    >
      {eyebrow && (
        <motion.span
          variants={{
            hidden: { opacity: 0, y: 10 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.4, ease: EASE_PREMIUM },
            },
          }}
          className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#FF6B2C]/30 bg-[#FF6B2C]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#FF6B2C]"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#FF6B2C]" aria-hidden="true" />
          {eyebrow}
        </motion.span>
      )}

      <motion.h2
        variants={{
          hidden: { opacity: 0, y: 16 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5, delay: 0.06, ease: EASE_PREMIUM },
          },
        }}
        className="font-display text-2xl font-bold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-5xl"
      >
        {renderTitle()}
      </motion.h2>

      {subtitle && (
        <motion.p
          variants={{
            hidden: { opacity: 0, y: 14 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.5, delay: 0.12, ease: EASE_PREMIUM },
            },
          }}
          className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#A1A1AA] sm:mt-4 sm:text-lg"
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}
