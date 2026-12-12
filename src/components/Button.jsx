import { motion } from 'framer-motion';

const VARIANTS = {
  primary:
    'bg-[#FF6B2C] text-white hover:bg-[#FF7E47] shadow-orange-soft border border-[#FF6B2C]',
  secondary:
    'bg-[#171717] text-white border border-white/15 hover:border-[#FF6B2C]/60 hover:bg-[#1F1F1F]',
  ghost:
    'bg-transparent text-white border border-white/10 hover:border-white/25 hover:bg-white/5',
};

const SIZES = {
  sm: 'min-h-[44px] px-4 py-2 text-sm',
  md: 'min-h-[48px] px-6 py-3 text-sm sm:text-base',
  lg: 'min-h-[52px] px-7 py-3.5 text-base',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  type = 'button',
  className = '',
  disabled = false,
  target,
  rel,
  ariaLabel,
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B2C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090909] disabled:opacity-50 disabled:pointer-events-none select-none ${VARIANTS[variant]} ${SIZES[size]} ${className}`;

  if (href) {
    return (
      <motion.a
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        whileTap={{ scale: 0.97 }}
        transition={{ duration: 0.12 }}
        className={classes}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      whileTap={disabled ? undefined : { scale: 0.97 }}
      transition={{ duration: 0.12 }}
      className={classes}
    >
      {children}
    </motion.button>
  );
}
