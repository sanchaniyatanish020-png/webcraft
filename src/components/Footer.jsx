import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { GmailIcon, InstagramIcon, WhatsAppIcon } from './SocialBrandIcons';
import { services } from '../data/services';
import { getWhatsAppUrl, siteConfig } from '../config/siteConfig';
import { VIEWPORT_CONFIG } from '../utils/motion';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-[#090909]/45 pt-8 pb-6 sm:pt-14 sm:pb-10">
      {/* Subtle animated orange line */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative h-px w-full overflow-hidden bg-white/10">
          <motion.div
            initial={{ x: '-100%' }}
            whileInView={{ x: '100%' }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 2.4, ease: 'easeInOut' }}
            className="h-full w-1/2 bg-gradient-to-r from-transparent via-[#FF6B2C] to-transparent"
          />
        </div>
      </div>

      {/* Compact Left-Aligned Mobile Footer (< md) */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_CONFIG}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto mt-6 max-w-7xl px-4 md:hidden"
      >
        <BrandLogo showTagline />

        <div className="mt-5 grid grid-cols-2 gap-6">
          {/* Left: Quick Links */}
          <div>
            <p className="font-display text-[11px] font-semibold uppercase tracking-wider text-[#FF6B2C]">
              Links
            </p>
            <nav aria-label="Footer quick links" className="mt-2.5 grid grid-cols-2 gap-x-2 gap-y-2">
              {QUICK_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-xs font-medium text-[#A1A1AA] transition-colors hover:text-[#FF6B2C]"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Right: Connect & Real-Color Icons */}
          <div>
            <p className="font-display text-[11px] font-semibold uppercase tracking-wider text-[#FF6B2C]">
              Connect
            </p>
            <div className="mt-2 flex items-center gap-4">
              <a
                href={siteConfig.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WEBCRAFT on Instagram"
                className="inline-flex h-10 w-10 items-center justify-center transition-transform active:scale-90"
              >
                <InstagramIcon className="h-6 w-6" />
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with WEBCRAFT on WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center transition-transform active:scale-90"
              >
                <WhatsAppIcon className="h-6 w-6" />
              </a>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                aria-label="Email WEBCRAFT"
                className="inline-flex h-10 w-10 items-center justify-center transition-transform active:scale-90"
              >
                <GmailIcon className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-5 border-t border-white/10 pt-3.5 text-[11px] text-[#A1A1AA]">
          <p>© {year} {siteConfig.brandName}. All rights reserved.</p>
        </div>
      </motion.div>

      {/* Full Desktop Footer (>= md) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_CONFIG}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto mt-12 hidden max-w-7xl px-6 md:block lg:px-8"
      >
        <div className="grid grid-cols-2 gap-10 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <BrandLogo showTagline />
            <p className="max-w-xs text-sm leading-relaxed text-[#A1A1AA]">
              Creative digital web development agency crafting modern websites, e-commerce
              platforms, and custom web applications.
            </p>
            <div className="flex items-center gap-4 pt-1">
              <a
                href={siteConfig.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WEBCRAFT on Instagram"
                className="inline-flex h-11 w-11 items-center justify-center transition-transform hover:scale-110 active:scale-95"
              >
                <InstagramIcon className="h-7 w-7" />
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with WEBCRAFT on WhatsApp"
                className="inline-flex h-11 w-11 items-center justify-center transition-transform hover:scale-110 active:scale-95"
              >
                <WhatsAppIcon className="h-7 w-7" />
              </a>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                aria-label="Email WEBCRAFT"
                className="inline-flex h-11 w-11 items-center justify-center transition-transform hover:scale-110 active:scale-95"
              >
                <GmailIcon className="h-7 w-7" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-[#FF6B2C]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-[36px] items-center text-sm text-[#A1A1AA] transition-colors hover:text-[#FF6B2C]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-[#FF6B2C]">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {services.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="inline-flex min-h-[36px] items-center text-sm text-[#A1A1AA] transition-colors hover:text-[#FF6B2C]"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-[#FF6B2C]">
              Get in Touch
            </h3>
            <div className="mt-4 space-y-3 text-sm text-[#A1A1AA]">
              <p>{siteConfig.contact.location}</p>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="inline-flex items-center gap-1.5 font-medium text-white transition-colors hover:text-[#FF6B2C]"
              >
                {siteConfig.contact.email}
                <ArrowUpRight className="h-4 w-4 text-[#FF6B2C]" aria-hidden="true" />
              </a>
              <div className="pt-2">
                <a
                  href="#contact"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#FF6B2C]/40 bg-[#FF6B2C]/10 px-4 py-2 text-sm font-medium text-[#FF6B2C] transition-colors hover:bg-[#FF6B2C] hover:text-white"
                >
                  Start a Project
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-row items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#A1A1AA]">
          <p>© {year} {siteConfig.brandName}. All rights reserved.</p>
          <p className="font-display tracking-[0.18em] text-white/70">
            {siteConfig.tagline}
          </p>
        </div>
      </motion.div>
    </footer>
  );
}
