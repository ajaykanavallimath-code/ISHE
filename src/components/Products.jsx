import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Phone, X } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { BUSINESS, getProductWhatsAppUrl } from '../data/business';
import { WhatsAppIcon } from './Icons';
import ProductCard from './ProductCard';

export default function Products({ reducedMotion = false }) {
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProduct(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section
      id="products"
      className="relative py-20 sm:py-28 bg-gradient-to-b from-[#F7EAE4] via-[#FDF7F4] to-[#F7EAE4]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#A96D4B]">
            <span className="h-[1px] w-8 bg-[#C78E6B]" />
            <span>Curated Range</span>
            <span className="h-[1px] w-8 bg-[#C78E6B]" />
          </div>
          <h2 className="font-serif-luxury text-4xl sm:text-5xl lg:text-6xl font-bold text-[#5C1A28]">
            Discover Our Collection
          </h2>
          <p className="text-base sm:text-lg text-[#4A252E] leading-relaxed">
            Five signature offerings from Chikmagalur—crafted for coffee purists and lovers of
            golden natural honey. Enquire directly on WhatsApp or call us for ordering details.
          </p>
        </div>

        {/* 5 Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
          {PRODUCTS.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              index={index}
              onViewDetails={setSelectedProduct}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>
      </div>

      {/* Product Details Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProduct(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#4A252E]/45 backdrop-blur-sm p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-modal-title"
          >
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reducedMotion ? false : { opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-[2rem] bg-[#FDF7F4] border-2 border-[#C78E6B] shadow-2xl overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                aria-label="Close product details"
                className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#FDF7F4]/95 border border-[#C78E6B] text-[#5C1A28] hover:bg-[#F7EAE4] transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 sm:grid-cols-12">
                <div className="sm:col-span-5 bg-[#F7EAE4]">
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.imageAlt}
                    className="h-64 sm:h-full w-full object-cover"
                  />
                </div>

                <div className="sm:col-span-7 p-6 sm:p-8 space-y-5">
                  <div>
                    <span className="inline-block rounded-full bg-[#F7EAE4] border border-[#C78E6B]/50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A96D4B] mb-2">
                      Product {selectedProduct.code} {selectedProduct.badge ? `· ${selectedProduct.badge}` : ''}
                    </span>
                    <h3
                      id="product-modal-title"
                      className="font-serif-luxury text-3xl font-bold text-[#5C1A28]"
                    >
                      {selectedProduct.name}
                    </h3>
                    <p className="text-sm font-medium text-[#A96D4B] mt-0.5">
                      {selectedProduct.subtitle}
                    </p>
                  </div>

                  <p className="text-sm sm:text-base text-[#4A252E] leading-relaxed">
                    {selectedProduct.detailsDescription}
                  </p>

                  <ul className="space-y-2">
                    {selectedProduct.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#5C1A28]">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#5C1A28] text-[#C78E6B]">
                          <Check className="w-3 h-3" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-2 flex flex-col sm:flex-row gap-3">
                    <a
                      href={getProductWhatsAppUrl(selectedProduct.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-contact-type="whatsapp"
                      data-product={selectedProduct.name}
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#5C1A28] border border-[#C78E6B] px-5 py-3 text-sm font-semibold text-[#FDF7F4] hover:bg-[#742334] transition"
                    >
                      <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                      <span>Enquire on WhatsApp</span>
                    </a>

                    <a
                      href={BUSINESS.telHref}
                      data-contact-type="call"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F7EAE4] border border-[#C78E6B] px-5 py-3 text-sm font-semibold text-[#5C1A28] hover:bg-[#EAD4CA] transition"
                    >
                      <Phone className="w-4 h-4 text-[#C78E6B]" />
                      <span>Call Now</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
