import React from 'react';
import { Phone } from 'lucide-react';
import { BUSINESS, getWhatsAppUrl } from '../data/business';
import { WhatsAppIcon } from './Icons';

export default function FloatingWhatsApp() {
  const whatsappHref = getWhatsAppUrl();

  return (
    <>
      {/* Desktop & Tablet Floating Action Pill Stack */}
      <div className="hidden md:flex fixed bottom-6 right-6 z-40 flex-col items-end gap-3">
        <a
          href={BUSINESS.telHref}
          aria-label={`Call ISHE at ${BUSINESS.phoneDisplay}`}
          data-contact-type="call"
          className="group flex items-center gap-2.5 rounded-full bg-[#FDF7F4]/95 backdrop-blur-md border border-[#C78E6B]/60 px-4 py-2.5 text-sm font-semibold text-[#5C1A28] shadow-lg hover:bg-[#F7EAE4] hover:border-[#C78E6B] transition-all duration-300"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#5C1A28] text-[#FDF7F4] group-hover:scale-105 transition-transform">
            <Phone className="w-4 h-4" />
          </span>
          <span className="pr-1">Call {BUSINESS.phoneDisplay}</span>
        </a>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with ISHE on WhatsApp"
          data-contact-type="whatsapp"
          className="group flex items-center gap-2.5 rounded-full bg-[#5C1A28] border border-[#C78E6B] px-5 py-3 text-sm font-semibold text-[#FDF7F4] shadow-xl hover:bg-[#742334] transition-all duration-300"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#25D366] text-white group-hover:scale-105 transition-transform">
            <WhatsAppIcon className="w-4 h-4" />
          </span>
          <span>WhatsApp Order &amp; Enquiry</span>
        </a>
      </div>

      {/* Mobile Sticky Bottom Contact Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#FDF7F4]/95 backdrop-blur-md border-t border-[#C78E6B]/40 px-3 py-2.5 shadow-[0_-6px_20px_rgba(92,26,40,0.08)]">
        <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
          <a
            href={BUSINESS.telHref}
            aria-label={`Call ISHE at ${BUSINESS.phoneDisplay}`}
            data-contact-type="call"
            className="flex items-center justify-center gap-2 rounded-full bg-[#F7EAE4] border border-[#C78E6B]/60 py-2.5 px-3 text-xs font-semibold text-[#5C1A28] active:scale-[0.98] transition"
          >
            <Phone className="w-4 h-4 text-[#5C1A28]" />
            <span>Call Now</span>
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with ISHE on WhatsApp"
            data-contact-type="whatsapp"
            className="flex items-center justify-center gap-2 rounded-full bg-[#5C1A28] border border-[#C78E6B] py-2.5 px-3 text-xs font-semibold text-[#FDF7F4] active:scale-[0.98] transition"
          >
            <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </>
  );
}
