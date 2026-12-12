import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import BrandLogo from './BrandLogo';
import Button from './Button';
import { GmailIcon, InstagramIcon, WhatsAppIcon } from './SocialBrandIcons';
import { getWhatsAppUrl, siteConfig } from '../config/siteConfig';
import { EASE_PREMIUM } from '../utils/motion';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState('#home');
  const [hoveredHref, setHoveredHref] = useState(null);
  const clickLockRef = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      if (clickLockRef.current) return;

      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80;
      if (nearBottom) {
        setActiveHref('#contact');
        return;
      }

      const scrollPos = window.scrollY + 140;
      for (let i = NAV_LINKS.length - 1; i >= 0; i -= 1) {
        const section = document.querySelector(NAV_LINKS[i].href);
        if (section && section.offsetTop <= scrollPos) {
          setActiveHref(NAV_LINKS[i].href);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  const handleNavClick = (href) => {
    setIsOpen(false);
    setActiveHref(href);
    clickLockRef.current = true;
    setTimeout(() => {
      clickLockRef.current = false;
    }, 750);

    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASE_PREMIUM }}
        className="sticky top-0 z-40 w-full px-3 pt-2.5 sm:px-6 sm:pt-3"
      >
        <div
          className={`mx-auto flex h-16 max-w-7xl items-center justify-between rounded-2xl px-4 transition-all duration-300 sm:px-6 ${scrolled
            ? 'border border-white/12 bg-[#090909]/65 shadow-[0_12px_40px_rgba(0,0,0,0.5)] backdrop-blur-xl'
            : 'border border-transparent bg-transparent'
            }`}
        >
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home');
            }}
            aria-label="WEBCRAFT Home"
            className="rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B2C]"
          >
            <BrandLogo />
          </a>

          {/* Desktop Center Floating Pill Nav */}
          <LayoutGroup id="desktop-nav">
            <nav
              aria-label="Main navigation"
              onMouseLeave={() => setHoveredHref(null)}
              className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1.5 backdrop-blur-md md:flex"
            >
              {NAV_LINKS.map((item) => {
                const isActive = activeHref === item.href;
                const isHovered = hoveredHref === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onMouseEnter={() => setHoveredHref(item.href)}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.href);
                    }}
                    className={`relative inline-flex min-h-[38px] items-center rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B2C] ${
                      isActive ? 'text-white' : 'text-[#A1A1AA] hover:text-white'
                    }`}
                  >
                    {isHovered && !isActive && (
                      <motion.span
                        layoutId="nav-hover-pill"
                        transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                        className="absolute inset-0 rounded-full bg-white/[0.07]"
                      />
                    )}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        className="absolute inset-0 rounded-full border border-[#FF6B2C]/40 bg-[#FF6B2C]/15 shadow-[0_0_18px_rgba(255,107,44,0.22)]"
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-1.5">
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-[#FF6B2C]" aria-hidden="true" />
                      )}
                      {item.label}
                    </span>
                  </a>
                );
              })}
            </nav>
          </LayoutGroup>

          {/* Desktop Right CTA */}
          <div className="hidden items-center md:flex">
            <motion.a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#contact');
              }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="group inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#FF6B2C]/70 bg-[#FF6B2C] px-5 py-2 text-sm font-semibold text-white shadow-[0_0_24px_rgba(255,107,44,0.35)] transition-colors hover:bg-[#FF7E47] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B2C]"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </motion.a>
          </div>

          {/* Animated Mobile Hamburger-to-X Trigger */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            aria-controls="mobile-nav-overlay"
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 text-white backdrop-blur-md transition-colors hover:border-[#FF6B2C]/50 md:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B2C]"
          >
            <motion.span
              animate={isOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.25, ease: EASE_PREMIUM }}
              className="block h-[2px] w-5 origin-center rounded-full bg-white"
            />
            <motion.span
              animate={isOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.2 }}
              className="block h-[2px] w-5 rounded-full bg-[#FF6B2C]"
            />
            <motion.span
              animate={isOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.25, ease: EASE_PREMIUM }}
              className="block h-[2px] w-5 origin-center rounded-full bg-white"
            />
          </motion.button>
        </div>
      </motion.header>

      {/* Full-Screen Mobile Navigation Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-nav-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: EASE_PREMIUM }}
            className="fixed inset-0 z-50 flex flex-col justify-between overflow-hidden bg-[#090909]/85 px-5 pb-8 pt-4 backdrop-blur-2xl md:hidden"
          >
            {/* Subtle ambient orange glow inside mobile menu */}
            <motion.div
              aria-hidden="true"
              animate={{ scale: [0.95, 1.1, 0.95], opacity: [0.18, 0.3, 0.18] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute -bottom-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[#FF6B2C]/25 blur-[90px]"
            />

            {/* Top bar inside overlay */}
            <div className="relative z-10 flex h-14 items-center justify-between">
              <BrandLogo />
              <motion.button
                type="button"
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 flex-col items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white backdrop-blur-md"
              >
                <span className="block h-[2px] w-5 translate-y-[1px] rotate-45 rounded-full bg-white" />
                <span className="block h-[2px] w-5 -translate-y-[1px] -rotate-45 rounded-full bg-white" />
              </motion.button>
            </div>

            {/* Middle/Lower Thumb-Friendly Links */}
            <nav aria-label="Mobile links" className="relative z-10 my-auto flex flex-col gap-2.5 py-6">
              {NAV_LINKS.map((item, idx) => {
                const isActive = activeHref === item.href;
                return (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.href);
                    }}
                    initial={{ opacity: 0, x: -24, scale: 0.97 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: -16, scale: 0.97 }}
                    transition={{
                      duration: 0.35,
                      delay: 0.04 + idx * 0.055,
                      ease: EASE_PREMIUM,
                    }}
                    whileTap={{ scale: 0.97 }}
                    className={`relative flex min-h-[54px] items-center justify-between overflow-hidden rounded-2xl border px-5 py-3 font-display text-2xl font-semibold backdrop-blur-md transition-colors ${isActive
                      ? 'border-[#FF6B2C]/50 bg-transparent text-white shadow-[0_0_24px_rgba(255,107,44,0.12)]'
                      : 'border-white/12 bg-transparent text-white/90 active:border-[#FF6B2C]/50'
                      }`}
                  >
                    {/* Animated light sweep inside each transparent box */}
                    <motion.span
                      aria-hidden="true"
                      initial={{ x: '-100%' }}
                      animate={{ x: '200%' }}
                      transition={{
                        duration: 3.2,
                        delay: idx * 0.35,
                        repeat: Infinity,
                        repeatDelay: 1.5,
                        ease: 'easeInOut',
                      }}
                      className={`pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 ${isActive
                        ? 'bg-gradient-to-r from-transparent via-[#FF6B2C]/20 to-transparent'
                        : 'bg-gradient-to-r from-transparent via-white/[0.06] to-transparent'
                        }`}
                    />

                    <span className="relative z-10 flex items-center gap-2.5">
                      {isActive && (
                        <motion.span
                          animate={{ scale: [1, 1.35, 1], opacity: [0.8, 1, 0.8] }}
                          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                          className="h-2 w-2 rounded-full bg-[#FF6B2C] shadow-[0_0_8px_#FF6B2C]"
                          aria-hidden="true"
                        />
                      )}
                      {item.label}
                    </span>

                    <ArrowUpRight
                      className={`relative z-10 h-4 w-4 transition-transform ${isActive ? 'text-[#FF6B2C]' : 'text-white/35'
                        }`}
                      aria-hidden="true"
                    />
                  </motion.a>
                );
              })}
            </nav>

            {/* Bottom One-Hand Reachable Socials + CTA */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 14 }}
              transition={{ duration: 0.32, delay: 0.28, ease: EASE_PREMIUM }}
              className="relative z-10 space-y-4 border-t border-white/10 pt-4"
            >
              <div className="flex items-center justify-center gap-6">
                <a
                  href={siteConfig.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WEBCRAFT on Instagram"
                  className="inline-flex h-11 w-11 items-center justify-center transition-transform active:scale-90"
                >
                  <InstagramIcon className="h-7 w-7" />
                </a>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat with WEBCRAFT on WhatsApp"
                  className="inline-flex h-11 w-11 items-center justify-center transition-transform active:scale-90"
                >
                  <WhatsAppIcon className="h-7 w-7" />
                </a>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  aria-label="Email WEBCRAFT"
                  className="inline-flex h-11 w-11 items-center justify-center transition-transform active:scale-90"
                >
                  <GmailIcon className="h-7 w-7" />
                </a>
              </div>

              <Button
                size="lg"
                className="w-full shadow-[0_0_24px_rgba(255,107,44,0.3)]"
                onClick={() => handleNavClick('#contact')}
              >
                Let&apos;s Talk — Start a Project
                <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
              </Button>
              <p className="text-center text-xs tracking-[0.18em] text-[#A1A1AA]">
                DESIGN. DEVELOP. GROW.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
