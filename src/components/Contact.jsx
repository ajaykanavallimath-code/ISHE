import React, { useState } from 'react';
import { MapPin, Phone, ShieldCheck } from 'lucide-react';
import { BUSINESS, getProductWhatsAppUrl, getWhatsAppUrl } from '../data/business';
import { PRODUCTS } from '../data/products';
import { WhatsAppIcon } from './Icons';

export default function Contact() {
  const [selectedProduct, setSelectedProduct] = useState(PRODUCTS[0].name);

  const generalWhatsappUrl = getWhatsAppUrl();
  const productWhatsappUrl = getProductWhatsAppUrl(selectedProduct);

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-28 bg-gradient-to-b from-[#F7EAE4] via-[#FDF7F4] to-[#F7EAE4] border-t border-[#C78E6B]/30"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#A96D4B]">
            <span className="h-[1px] w-8 bg-[#C78E6B]" />
            <span>Direct Ordering &amp; Enquiries</span>
            <span className="h-[1px] w-8 bg-[#C78E6B]" />
          </div>
          <h2 className="font-serif-luxury text-4xl sm:text-5xl lg:text-6xl font-bold text-[#5C1A28]">
            Connect With ISHE
          </h2>
          <p className="text-base sm:text-lg text-[#4A252E] leading-relaxed">
            Reach us directly by phone or WhatsApp for product details, pricing, custom roasting
            requests, and ordering information.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Official Phone & Direct Call + WhatsApp Card */}
          <div className="lg:col-span-6 rounded-[2rem] bg-[#FDF7F4] border border-[#C78E6B]/45 p-7 sm:p-10 shadow-[0_18px_50px_rgba(92,26,40,0.09)] flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#F7EAE4] border border-[#C78E6B]/50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#5C1A28]">
                <Phone className="w-3.5 h-3.5 text-[#C78E6B]" />
                <span>Official Customer Line</span>
              </div>

              <div>
                <p className="text-sm font-medium text-[#A96D4B] mb-1">
                  Tap to open your phone dialler
                </p>
                <a
                  href={BUSINESS.telHref}
                  data-contact-type="call"
                  className="inline-block font-serif-luxury text-4xl sm:text-5xl font-bold text-[#5C1A28] hover:text-[#C78E6B] transition-colors tracking-wide"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </div>

              <div className="space-y-3 pt-2 border-t border-[#EAD4CA]">
                <div className="flex items-start gap-3 text-sm text-[#4A252E]">
                  <MapPin className="w-5 h-5 text-[#C78E6B] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-[#5C1A28] block">Origin</span>
                    <span>{BUSINESS.origin}</span>
                  </div>
                </div>
                <div className="flex items-start gap-3 text-sm text-[#4A252E]">
                  <ShieldCheck className="w-5 h-5 text-[#C78E6B] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-[#5C1A28] block">Registered Details</span>
                    <span>GSTIN: {BUSINESS.gstin} &middot; FSSAI: {BUSINESS.fssai}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
              <a
                href={BUSINESS.telHref}
                aria-label={`Call Now at ${BUSINESS.phoneDisplay}`}
                data-contact-type="call"
                className="flex-1 inline-flex items-center justify-center gap-2.5 rounded-full bg-[#5C1A28] border border-[#C78E6B] px-6 py-4 text-sm font-semibold text-[#FDF7F4] shadow-md hover:bg-[#742334] transition"
              >
                <Phone className="w-4 h-4 text-[#C78E6B]" />
                <span>Call Now</span>
              </a>

              <a
                href={generalWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message ISHE on WhatsApp"
                data-contact-type="whatsapp"
                className="flex-1 inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#C78E6B] to-[#A96D4B] px-6 py-4 text-sm font-semibold text-[#FDF7F4] shadow-md hover:brightness-105 transition"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>

          {/* Right: Quick Product WhatsApp Enquiry Builder (No Email Form) */}
          <div className="lg:col-span-6 rounded-[2rem] bg-[#FDF7F4] border border-[#C78E6B]/45 p-7 sm:p-10 shadow-[0_18px_50px_rgba(92,26,40,0.09)] flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#F7EAE4] border border-[#C78E6B]/50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#5C1A28]">
                <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366]" />
                <span>Instant WhatsApp Enquiry</span>
              </div>

              <h3 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#5C1A28]">
                Choose a Product to Enquire
              </h3>
              <p className="text-sm sm:text-base text-[#4A252E] leading-relaxed">
                Select any ISHE coffee or honey offering below to open WhatsApp with your
                prefilled enquiry to{' '}
                <a
                  href={BUSINESS.telHref}
                  data-contact-type="call"
                  className="font-semibold text-[#5C1A28] underline decoration-[#C78E6B]/70 underline-offset-4 hover:text-[#C78E6B]"
                >
                  {BUSINESS.phoneDisplay}
                </a>
                .
              </p>

              {/* Product Selector Pills */}
              <div className="flex flex-wrap gap-2.5 pt-2" role="group" aria-label="Select product for WhatsApp enquiry">
                {PRODUCTS.map((product) => {
                  const active = selectedProduct === product.name;
                  return (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => setSelectedProduct(product.name)}
                      className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                        active
                          ? 'bg-[#5C1A28] text-[#FDF7F4] border border-[#C78E6B] shadow-sm'
                          : 'bg-[#F7EAE4] text-[#5C1A28] border border-[#C78E6B]/40 hover:border-[#C78E6B]'
                      }`}
                    >
                      {product.name}
                    </button>
                  );
                })}
              </div>

              {/* Prefilled Message Preview */}
              <div className="rounded-2xl bg-[#F7EAE4]/80 border border-[#C78E6B]/35 p-4 text-sm text-[#4A252E]">
                <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A96D4B] mb-1">
                  Prefilled WhatsApp Message
                </span>
                <p className="italic">
                  &ldquo;Hello ISHE! I am interested in your {selectedProduct}. Please share the
                  product details, prices and ordering information.&rdquo;
                </p>
              </div>
            </div>

            <a
              href={productWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-contact-type="whatsapp"
              data-product={selectedProduct}
              className="w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-[#5C1A28] border border-[#C78E6B] px-6 py-4 text-sm font-semibold text-[#FDF7F4] shadow-lg hover:bg-[#742334] transition"
            >
              <WhatsAppIcon className="w-5 h-5 text-[#25D366]" />
              <span>Send {selectedProduct} Enquiry on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
