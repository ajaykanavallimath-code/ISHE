import React from 'react';
import { motion } from 'framer-motion';
import { Eye } from 'lucide-react';
import { getProductWhatsAppUrl } from '../data/business';
import { WhatsAppIcon } from './Icons';

export default function ProductCard({ product, index, onViewDetails, reducedMotion = false }) {
  const whatsappUrl = getProductWhatsAppUrl(product.name);

  return (
    <motion.article
      initial={reducedMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      whileHover={reducedMotion ? undefined : { y: -6 }}
      className="group relative flex flex-col rounded-[1.75rem] bg-[#FDF7F4] border border-[#C78E6B]/35 shadow-[0_14px_40px_rgba(92,26,40,0.08)] hover:shadow-[0_24px_55px_rgba(92,26,40,0.16)] hover:border-[#C78E6B] transition-all duration-300 overflow-hidden"
    >
      {/* Top Product Image */}
      <div className="relative h-64 sm:h-72 bg-[#F7EAE4] overflow-hidden">
        <img
          src={product.image}
          alt={product.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
        />

        {/* Product Number & Highlight Badge */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 pointer-events-none">
          <span className="rounded-full bg-[#FDF7F4]/92 backdrop-blur-sm border border-[#C78E6B]/50 px-3 py-1 text-xs font-semibold tracking-[0.18em] text-[#5C1A28]">
            PRODUCT {product.code}
          </span>
          {product.badge && (
            <span className="rounded-full bg-[#5C1A28]/95 border border-[#C78E6B] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.15em] text-[#FDF7F4] shadow-sm">
              {product.badge}
            </span>
          )}
        </div>
      </div>

      {/* Product Body */}
      <div className="flex flex-1 flex-col justify-between p-6 space-y-5">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A96D4B]">
            {product.subtitle}
          </p>
          <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#5C1A28] leading-snug">
            {product.name}
          </h3>
          <p className="text-sm text-[#4A252E] leading-relaxed">
            {product.shortDescription}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
          <button
            type="button"
            onClick={() => onViewDetails(product)}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#F7EAE4] border border-[#C78E6B]/60 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#5C1A28] hover:bg-[#EAD4CA] transition-colors cursor-pointer"
          >
            <Eye className="w-4 h-4 text-[#A96D4B]" />
            <span>View Details</span>
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`WhatsApp enquiry for ${product.name}`}
            data-contact-type="whatsapp"
            data-product={product.name}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#5C1A28] border border-[#C78E6B] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#FDF7F4] hover:bg-[#742334] transition-colors shadow-sm"
          >
            <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
            <span>WhatsApp Enquiry</span>
          </a>
        </div>
      </div>
    </motion.article>
  );
}
