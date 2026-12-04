import React from 'react';
import { motion } from 'framer-motion';
import { Droplets, Phone, Sparkles } from 'lucide-react';
import pureHoneyImg from '../assets/products/pure-honey.svg';
import { BUSINESS, getProductWhatsAppUrl } from '../data/business';
import { WhatsAppIcon } from './Icons';

const PARTICLES = [
  { top: '14%', left: '10%', size: 10, delay: 0 },
  { top: '28%', left: '84%', size: 14, delay: 0.7 },
  { top: '65%', left: '16%', size: 8, delay: 1.2 },
  { top: '76%', left: '88%', size: 12, delay: 0.4 },
  { top: '42%', left: '52%', size: 9, delay: 1.6 },
];

export default function HoneyShowcase({ reducedMotion = false }) {
  const honeyWhatsappUrl = getProductWhatsAppUrl('Pure Honey');

  return (
    <section className="relative py-20 sm:py-28 overflow-hidden bg-gradient-to-br from-[#FDF7F4] via-[#FBECE6] to-[#F7EAE4] border-y border-[#C78E6B]/25">
      {/* Floating Golden Honey Particles */}
      {!reducedMotion &&
        PARTICLES.map((p, idx) => (
          <motion.span
            key={idx}
            aria-hidden="true"
            animate={{ y: [0, -18, 0], opacity: [0.35, 0.85, 0.35] }}
            transition={{ duration: 4.5 + idx * 0.6, repeat: Infinity, delay: p.delay, ease: 'easeInOut' }}
            style={{ top: p.top, left: p.left, width: p.size, height: p.size }}
            className="absolute rounded-full bg-gradient-to-br from-[#FFE082] to-[#C78E6B] pointer-events-none shadow-[0_0_16px_rgba(199,142,107,0.45)]"
          />
        ))}

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Signature ISHE Honey Jar Showcase */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-[2.25rem] overflow-hidden border-2 border-[#C78E6B]/60 bg-[#FDF7F4] shadow-[0_28px_70px_rgba(199,142,107,0.22)]">
              <img
                src={pureHoneyImg}
                alt="ISHE Pure Honey signature glass jar with wooden honey dipper and golden honey droplets"
                loading="lazy"
                className="w-full h-[360px] sm:h-[440px] object-cover"
              />

              {/* Animated Flowing Golden Droplet Badge */}
              {!reducedMotion && (
                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full bg-[#FDF7F4]/95 backdrop-blur-sm border border-[#C78E6B] px-4 py-2 shadow-md"
                >
                  <Droplets className="w-4 h-4 text-[#C78E6B]" />
                  <span className="text-xs font-semibold tracking-wider text-[#5C1A28] uppercase">
                    ISHE Golden Collection
                  </span>
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Right: Editorial Storytelling & Direct CTAs */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-[#FDF7F4] border border-[#C78E6B]/50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#A96D4B]">
              <Sparkles className="w-3.5 h-3.5 text-[#C78E6B]" />
              <span>Signature Honey Experience</span>
            </div>

            <h2 className="font-serif-luxury text-4xl sm:text-5xl lg:text-6xl font-bold text-[#5C1A28] leading-tight">
              Nature&apos;s Golden Goodness
            </h2>

            <p className="text-base sm:text-lg text-[#4A252E] leading-relaxed">
              Bottled in clear glass with the unmistakable ISHE seal, our golden honey collection
              brings luminous warmth, delicate floral aroma, and natural sweetness to every morning
              table.
            </p>

            <div className="rounded-2xl bg-[#FDF7F4]/85 border border-[#C78E6B]/35 p-5 space-y-2">
              <p className="font-serif-luxury text-2xl font-semibold text-[#5C1A28]">
                Presented in Signature ISHE Packaging
              </p>
              <p className="text-sm text-[#4A252E] leading-relaxed">
                Pair with warm Chikmagalur filter coffee moments, artisan breakfasts, or gift boxes.
                Reach out directly on WhatsApp or call us for available pack details and ordering.
              </p>
            </div>

            <div className="flex flex-wrap gap-3.5 pt-2">
              <a
                href={honeyWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-contact-type="whatsapp"
                data-product="Pure Honey"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#5C1A28] border border-[#C78E6B] px-6 py-3.5 text-sm font-semibold text-[#FDF7F4] shadow-lg hover:bg-[#742334] transition"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                <span>Order Pure Honey on WhatsApp</span>
              </a>

              <a
                href={BUSINESS.telHref}
                data-contact-type="call"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FDF7F4] border border-[#C78E6B] px-6 py-3.5 text-sm font-semibold text-[#5C1A28] hover:bg-[#EAD4CA] transition"
              >
                <Phone className="w-4 h-4 text-[#C78E6B]" />
                <span>Call {BUSINESS.phoneDisplay}</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
