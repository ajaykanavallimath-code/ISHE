import React from 'react';
import { MapPin, Phone } from 'lucide-react';
import isheLogo from '../assets/logo/ishe-logo.jpg';
import { BUSINESS, getWhatsAppUrl } from '../data/business';
import { PRODUCTS } from '../data/products';
import { WhatsAppIcon } from './Icons';

export default function Footer() {
  const whatsappUrl = getWhatsAppUrl();

  return (
    <footer className="bg-[#F7EAE4] border-t-2 border-[#C78E6B]/45 text-[#5C1A28] pb-20 md:pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#C78E6B]/30">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#home" className="inline-flex items-center gap-3.5 group">
              <div className="h-16 w-16 rounded-full overflow-hidden border-2 border-[#C78E6B] bg-[#FDF7F4] shadow-sm">
                <img
                  src={isheLogo}
                  alt="ISHE Official Brand Logo"
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <span className="block font-serif-luxury text-2xl font-bold tracking-[0.14em] text-[#5C1A28]">
                  {BUSINESS.brandName}
                </span>
                <span className="block text-xs uppercase tracking-[0.18em] text-[#A96D4B] font-semibold">
                  {BUSINESS.tagline}
                </span>
              </div>
            </a>

            <p className="text-sm text-[#4A252E] leading-relaxed max-w-sm">
              Premium coffee and golden honey rooted in Chikmagalur, Karnataka, India—crafted with
              warmth, purity, and timeless tradition.
            </p>

            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#5C1A28] bg-[#FDF7F4] border border-[#C78E6B]/40 rounded-full px-3.5 py-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#C78E6B]" />
              <span>{BUSINESS.origin}</span>
            </div>
          </div>

          {/* Product Navigation */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-serif-luxury text-2xl font-bold text-[#5C1A28]">
              Our Collection
            </h3>
            <ul className="space-y-2 text-sm text-[#4A252E]">
              {PRODUCTS.map((product) => (
                <li key={product.id}>
                  <a
                    href="#products"
                    className="hover:text-[#C78E6B] transition-colors inline-block"
                  >
                    {product.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-serif-luxury text-2xl font-bold text-[#5C1A28]">
              Direct Contact
            </h3>
            <div>
              <span className="block text-xs uppercase tracking-[0.16em] text-[#A96D4B] font-semibold mb-1">
                Mobile &amp; WhatsApp
              </span>
              <a
                href={BUSINESS.telHref}
                data-contact-type="call"
                className="text-lg font-bold text-[#5C1A28] hover:text-[#C78E6B] transition-colors"
              >
                {BUSINESS.phoneDisplay}
              </a>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href={BUSINESS.telHref}
                data-contact-type="call"
                className="inline-flex items-center gap-2 rounded-full bg-[#5C1A28] border border-[#C78E6B] px-4 py-2 text-xs font-semibold text-[#FDF7F4] hover:bg-[#742334] transition"
              >
                <Phone className="w-3.5 h-3.5 text-[#C78E6B]" />
                <span>Call Now</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-contact-type="whatsapp"
                className="inline-flex items-center gap-2 rounded-full bg-[#FDF7F4] border border-[#C78E6B] px-4 py-2 text-xs font-semibold text-[#5C1A28] hover:bg-[#EAD4CA] transition"
              >
                <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366]" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Regulatory & Compliance */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-serif-luxury text-2xl font-bold text-[#5C1A28]">
              Compliance
            </h3>
            <div className="space-y-2.5 text-xs text-[#4A252E]">
              <div className="rounded-xl bg-[#FDF7F4] border border-[#C78E6B]/35 p-3">
                <span className="block font-semibold text-[#5C1A28] uppercase tracking-wider">
                  GSTIN
                </span>
                <span className="font-mono text-[12px] text-[#4A252E]">{BUSINESS.gstin}</span>
              </div>
              <div className="rounded-xl bg-[#FDF7F4] border border-[#C78E6B]/35 p-3">
                <span className="block font-semibold text-[#5C1A28] uppercase tracking-wider">
                  FSSAI License
                </span>
                <span className="font-mono text-[12px] text-[#4A252E]">{BUSINESS.fssai}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#4A252E]">
          <p>
            &copy; {new Date().getFullYear()} {BUSINESS.brandName} &ndash; {BUSINESS.tagline}. All
            rights reserved.
          </p>
          <p className="font-medium text-[#5C1A28]">
            Origin: {BUSINESS.origin} &middot; Instagram: @{BUSINESS.instagramHandle}
          </p>
        </div>
      </div>
    </footer>
  );
}
