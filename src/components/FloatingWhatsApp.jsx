import { WhatsAppIcon } from './SocialBrandIcons';
import { getWhatsAppUrl } from '../config/siteConfig';

export default function FloatingWhatsApp() {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with WEBCRAFT on WhatsApp"
      className="fixed bottom-5 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full shadow-[0_6px_24px_rgba(37,211,102,0.4)] transition-transform duration-200 hover:scale-110 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090909] sm:bottom-6 sm:right-6 sm:h-14 sm:w-14"
    >
      <WhatsAppIcon className="h-12 w-12 sm:h-14 sm:w-14" />
    </a>
  );
}
