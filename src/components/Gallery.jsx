import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Expand, Instagram, X } from 'lucide-react';
import isheLogo from '../assets/logo/ishe-logo.jpg';
import pureHoneyImg from '../assets/products/pure-honey.svg';
import coffeePouchImg from '../assets/gallery/coffee-pouch.jpg';
import plantationImg from '../assets/gallery/chikmagalur-plantation.svg';
import filterCoffeeImg from '../assets/products/filter-coffee.svg';
import customRoastingImg from '../assets/products/custom-roasting.svg';
import { BUSINESS } from '../data/business';

const GALLERY_ITEMS = [
  {
    id: 'pouch',
    title: 'ISHE 100% Arabica Packaging',
    category: 'Brand Packaging',
    image: coffeePouchImg,
    alt: 'ISHE 100% Arabica forest green and gold coffee pouch with roasted beans',
    span: 'md:col-span-6 lg:col-span-5',
  },
  {
    id: 'plantation',
    title: 'Chikmagalur Morning Mist',
    category: 'Origin',
    image: plantationImg,
    alt: 'Sunlit Chikmagalur coffee estate hills in Karnataka',
    span: 'md:col-span-6 lg:col-span-7',
  },
  {
    id: 'honey',
    title: 'ISHE Pure Honey Jar',
    category: 'Golden Harvest',
    image: pureHoneyImg,
    alt: 'ISHE Pure Honey glass jar with wooden dipper',
    span: 'md:col-span-6 lg:col-span-4',
  },
  {
    id: 'filter',
    title: 'Brass Davara & Tumbler Ritual',
    category: 'Filter Coffee',
    image: filterCoffeeImg,
    alt: 'South Indian filter coffee poured into a traditional brass tumbler',
    span: 'md:col-span-6 lg:col-span-4',
  },
  {
    id: 'roasting',
    title: 'Custom Small-Batch Roasting',
    category: 'Craftsmanship',
    image: customRoastingImg,
    alt: 'Freshly roasted coffee beans in copper roaster',
    span: 'md:col-span-6 lg:col-span-4',
  },
  {
    id: 'emblem',
    title: 'Official ISHE Crest Emblem',
    category: 'Brand Identity',
    image: isheLogo,
    alt: 'Official ISHE circular green and gold brand emblem',
    span: 'md:col-span-6 lg:col-span-12',
    isLogoCard: true,
  },
];

export default function Gallery({ reducedMotion = false }) {
  const [lightboxItem, setLightboxItem] = useState(null);
  const [copiedHandle, setCopiedHandle] = useState(false);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleCopyInstagram = async () => {
    try {
      await navigator.clipboard.writeText(`@${BUSINESS.instagramHandle}`);
      setCopiedHandle(true);
      setTimeout(() => setCopiedHandle(false), 2400);
    } catch {
      setCopiedHandle(false);
    }
  };

  return (
    <section id="gallery" className="relative py-20 sm:py-28 bg-[#FDF7F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#A96D4B]">
            <span className="h-[1px] w-8 bg-[#C78E6B]" />
            <span>Editorial Showcase</span>
            <span className="h-[1px] w-8 bg-[#C78E6B]" />
          </div>
          <h2 className="font-serif-luxury text-4xl sm:text-5xl lg:text-6xl font-bold text-[#5C1A28]">
            The World of ISHE
          </h2>
          <p className="text-base sm:text-lg text-[#4A252E] leading-relaxed">
            Explore our brand emblem, signature honey and coffee presentations, and the sunlit
            hills of Chikmagalur. Click any image to view in full detail.
          </p>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-6">
          {GALLERY_ITEMS.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setLightboxItem(item)}
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: idx * 0.06 }}
              className={`${item.span} group relative text-left rounded-[1.75rem] overflow-hidden border border-[#C78E6B]/40 bg-[#F7EAE4] shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C78E6B]`}
            >
              <div
                className={`w-full overflow-hidden flex items-center justify-center bg-[#FDF7F4] ${
                  item.isLogoCard ? 'h-64 sm:h-72 p-6' : 'h-72 sm:h-80'
                }`}
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className={
                    item.isLogoCard
                      ? 'max-h-full w-auto object-contain rounded-full border-2 border-[#C78E6B]/60 shadow-md group-hover:scale-105 transition-transform duration-500'
                      : 'h-full w-full object-cover group-hover:scale-105 transition-transform duration-700'
                  }
                />
              </div>

              <div className="p-4 sm:p-5 bg-[#FDF7F4]/95 border-t border-[#C78E6B]/25 flex items-center justify-between gap-3">
                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A96D4B]">
                    {item.category}
                  </span>
                  <h3 className="font-serif-luxury text-xl font-bold text-[#5C1A28]">
                    {item.title}
                  </h3>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F7EAE4] border border-[#C78E6B]/50 text-[#5C1A28] group-hover:bg-[#5C1A28] group-hover:text-[#FDF7F4] transition-colors">
                  <Expand className="w-4 h-4" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Instagram Social Media Feature */}
        <div className="mt-14 rounded-[2rem] bg-gradient-to-r from-[#F7EAE4] via-[#FDF7F4] to-[#F7EAE4] border border-[#C78E6B]/45 p-7 sm:p-10 shadow-md flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-center md:text-left flex-col sm:flex-row">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#5C1A28] text-[#C78E6B] shadow-md">
              <Instagram className="w-7 h-7" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A96D4B]">
                Follow Our Journey
              </p>
              <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#5C1A28]">
                @{BUSINESS.instagramHandle} on Instagram
              </h3>
              <p className="text-sm text-[#4A252E]">
                Connect with ISHE for brew stories, Chikmagalur moments, and collection updates.
              </p>
            </div>
          </div>

          {BUSINESS.instagramUrl ? (
            <a
              href={BUSINESS.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#5C1A28] border border-[#C78E6B] px-6 py-3 text-sm font-semibold text-[#FDF7F4] hover:bg-[#742334] transition shadow-md"
            >
              <Instagram className="w-4 h-4 text-[#C78E6B]" />
              <span>Visit @{BUSINESS.instagramHandle}</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={handleCopyInstagram}
              className="inline-flex items-center gap-2.5 rounded-full bg-[#5C1A28] border border-[#C78E6B] px-6 py-3 text-sm font-semibold text-[#FDF7F4] hover:bg-[#742334] transition shadow-md cursor-pointer"
            >
              {copiedHandle ? (
                <>
                  <Check className="w-4 h-4 text-[#25D366]" />
                  <span>Copied @{BUSINESS.instagramHandle}</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-[#C78E6B]" />
                  <span>Copy @{BUSINESS.instagramHandle}</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#4A252E]/55 backdrop-blur-sm p-4"
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.title}
          >
            <motion.div
              initial={reducedMotion ? false : { scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={reducedMotion ? false : { scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full rounded-[2rem] bg-[#FDF7F4] border-2 border-[#C78E6B] shadow-2xl overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close image preview"
                className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#FDF7F4] border border-[#C78E6B] text-[#5C1A28] hover:bg-[#F7EAE4] transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="bg-[#F7EAE4] flex items-center justify-center max-h-[75vh] overflow-hidden p-4">
                <img
                  src={lightboxItem.image}
                  alt={lightboxItem.alt}
                  className="max-h-[70vh] w-auto object-contain rounded-xl"
                />
              </div>
              <div className="px-6 py-4 bg-[#FDF7F4] border-t border-[#C78E6B]/30">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A96D4B]">
                  {lightboxItem.category}
                </p>
                <h4 className="font-serif-luxury text-2xl font-bold text-[#5C1A28]">
                  {lightboxItem.title}
                </h4>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
