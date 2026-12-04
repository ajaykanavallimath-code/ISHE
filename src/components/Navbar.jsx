import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import isheLogo from '../assets/logo/ishe-logo.jpg';
import { BUSINESS, getWhatsAppUrl } from '../data/business';
import { WhatsAppIcon } from './Icons';
import CallButton from './CallButton';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About ISHE', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Our Story', href: '#story' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const whatsappHref = getWhatsAppUrl();

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#FDF7F4]/95 backdrop-blur-md border-b border-[#C78E6B]/30 shadow-[0_8px_30px_rgba(92,26,40,0.08)] py-2.5'
          : 'bg-gradient-to-b from-[#FDF7F4]/90 via-[#FDF7F4]/55 to-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Left: Official ISHE Logo */}
        <a
          href="#home"
          className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C78E6B] rounded-full pr-2"
        >
          <div className="relative h-12 w-12 sm:h-14 sm:w-14 rounded-full overflow-hidden border-2 border-[#C78E6B] bg-[#FDF7F4] shadow-sm group-hover:scale-105 transition-transform duration-300">
            <img
              src={isheLogo}
              alt="ISHE Official Circular Emblem Logo"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="leading-tight">
            <span className="block font-serif-luxury text-xl sm:text-2xl font-bold tracking-[0.14em] text-[#5C1A28]">
              {BUSINESS.brandName}
            </span>
            <span className="block text-[10px] sm:text-xs uppercase tracking-[0.2em] text-[#A96D4B] font-medium">
              {BUSINESS.tagline}
            </span>
          </div>
        </a>

        {/* Center: Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative text-sm font-medium text-[#5C1A28] hover:text-[#C78E6B] transition-colors py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#C78E6B] hover:after:w-full after:transition-all after:duration-300"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: WhatsApp & Call Now */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Message ISHE on WhatsApp"
            data-contact-type="whatsapp"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F7EAE4] border border-[#C78E6B]/60 px-4 py-2 text-sm font-semibold text-[#5C1A28] hover:bg-[#5C1A28] hover:text-[#FDF7F4] hover:border-[#5C1A28] transition-all duration-300 shadow-sm"
          >
            <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
            <span>WhatsApp</span>
          </a>

          <CallButton label="Call Now" variant="primary" />
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="lg:hidden inline-flex items-center justify-center h-11 w-11 rounded-full bg-[#FDF7F4] border border-[#C78E6B]/60 text-[#5C1A28] shadow-sm hover:bg-[#F7EAE4] transition"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden bg-[#FDF7F4]/98 backdrop-blur-lg border-b border-[#C78E6B]/30 shadow-xl"
          >
            <div className="px-5 py-5 space-y-4">
              <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
                {NAV_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl px-4 py-2.5 text-base font-medium text-[#5C1A28] hover:bg-[#F7EAE4] hover:text-[#A96D4B] transition"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              <div className="pt-3 border-t border-[#EAD4CA] flex flex-col sm:flex-row gap-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-contact-type="whatsapp"
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#5C1A28] border border-[#C78E6B] px-5 py-3 text-sm font-semibold text-[#FDF7F4]"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                  <span>WhatsApp ISHE</span>
                </a>
                <CallButton label="Call Now" showNumber variant="gold" className="flex-1 py-3" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
