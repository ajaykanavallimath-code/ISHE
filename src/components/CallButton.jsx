import React from 'react';
import { Phone } from 'lucide-react';
import { BUSINESS } from '../data/business';

export default function CallButton({
  label = 'Call Now',
  variant = 'primary',
  className = '',
  showNumber = false,
}) {
  const variants = {
    primary:
      'bg-[#5C1A28] text-[#FDF7F4] hover:bg-[#742334] border border-[#C78E6B]/50 shadow-sm hover:shadow-md',
    gold:
      'bg-gradient-to-r from-[#C78E6B] to-[#A96D4B] text-[#FDF7F4] hover:brightness-105 shadow-md hover:shadow-lg',
    outline:
      'bg-[#FDF7F4] text-[#5C1A28] border border-[#5C1A28]/30 hover:border-[#C78E6B] hover:bg-[#F7EAE4]',
  };

  return (
    <a
      href={BUSINESS.telHref}
      aria-label={`Call ISHE at ${BUSINESS.phoneDisplay}`}
      data-contact-type="call"
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold tracking-wide transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C78E6B] ${variants[variant] || variants.primary} ${className}`}
    >
      <Phone className="w-4 h-4 shrink-0" />
      <span>{showNumber ? `${label} · ${BUSINESS.phoneDisplay}` : label}</span>
    </a>
  );
}
