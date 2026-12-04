import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Phone, Sparkles } from 'lucide-react';
import plantationImg from '../assets/gallery/chikmagalur-plantation.svg';
import isheLogo from '../assets/logo/ishe-logo.jpg';
import { BUSINESS, getWhatsAppUrl } from '../data/business';
import { WhatsAppIcon } from './Icons';
import ThreeDScene from './ThreeDScene';

export default function Hero({ reducedMotion = false }) {
  const whatsappHref = getWhatsAppUrl();

  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 pb-16 sm:pt-32 sm:pb-20 overflow-hidden bg-gradient-to-br from-[#FDF7F4] via-[#F7EAE4] to-[#EAD4CA]"
    >
      {/* Subtle Sunlit Chikmagalur Plantation Backdrop */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src={plantationImg}
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover opacity-20 mix-blend-multiply"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#FDF7F4] via-[#FDF7F4]/88 to-[#F7EAE4]/75" />
        <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-[#C78E6B]/15 blur-3xl" />
        <div className="absolute bottom-0 right-10 h-80 w-80 rounded-full bg-[#A96D4B]/15 blur-3xl" />
      </div>

      {/* Animated Golden Accent Line */}
      <div className="absolute top-24 inset-x-0 h-[1px] gold-shimmer-line pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Editorial Content */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="lg:col-span-6 space-y-6 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-[#FDF7F4]/90 border border-[#C78E6B]/50 px-4 py-1.5 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#C78E6B]" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#5C1A28]">
                Chikmagalur, Karnataka, India
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="font-serif-luxury text-6xl sm:text-7xl lg:text-8xl font-bold tracking-[0.12em] text-[#5C1A28] leading-none">
                {BUSINESS.brandName}
              </h1>
              <p className="font-serif-luxury italic text-2xl sm:text-3xl lg:text-4xl text-[#A96D4B] font-medium">
                {BUSINESS.tagline}
              </p>
            </div>

            <p className="max-w-xl mx-auto lg:mx-0 text-base sm:text-lg text-[#4A252E] leading-relaxed">
              Experience the richness of Chikmagalur, where every sip tells a story.
              Discover handcrafted filter coffee, custom roasts, 100% Arabica black coffee powder,
              and golden honey.
            </p>

            {/* Primary Navigation CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2">
              <a
                href="#products"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#5C1A28] border border-[#C78E6B] px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-[#FDF7F4] shadow-lg hover:bg-[#742334] hover:shadow-xl transition-all duration-300"
              >
                <span>Explore Our Products</span>
                <ArrowDownRight className="w-4 h-4 text-[#C78E6B]" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FDF7F4] border border-[#5C1A28]/35 px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-[#5C1A28] shadow-sm hover:border-[#C78E6B] hover:bg-[#F7EAE4] transition-all duration-300"
              >
                <span>Contact Us</span>
              </a>
            </div>

            {/* Direct Hero WhatsApp & Call Now Links */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Order or enquire on WhatsApp"
                data-contact-type="whatsapp"
                className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#C78E6B] to-[#A96D4B] px-6 py-3 text-sm font-semibold text-[#FDF7F4] shadow-md hover:brightness-105 transition-all duration-300"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>WhatsApp Enquiry</span>
              </a>

              <a
                href={BUSINESS.telHref}
                aria-label={`Call ISHE at ${BUSINESS.phoneDisplay}`}
                data-contact-type="call"
                className="inline-flex items-center gap-2 rounded-full bg-[#FDF7F4]/90 border border-[#C78E6B]/60 px-5 py-3 text-sm font-semibold text-[#5C1A28] hover:bg-[#F7EAE4] transition-all duration-300"
              >
                <Phone className="w-4 h-4 text-[#C78E6B]" />
                <span>Call {BUSINESS.phoneDisplay}</span>
              </a>
            </div>
          </motion.div>

          {/* Right 3D Interactive Coffee Scene + Floating Emblem */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-[2.25rem] bg-gradient-to-b from-[#FDF7F4]/85 via-[#F7EAE4]/75 to-[#EAD4CA]/70 border border-[#C78E6B]/40 shadow-[0_25px_70px_rgba(92,26,40,0.14)] p-4 sm:p-6 overflow-hidden">
              {/* Floating ISHE Brand Emblem */}
              <motion.div
                animate={reducedMotion ? undefined : { y: [0, -8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-5 right-5 z-20 h-20 w-20 sm:h-24 sm:w-24 rounded-full border-2 border-[#C78E6B] bg-[#FDF7F4] shadow-lg overflow-hidden"
              >
                <img
                  src={isheLogo}
                  alt="ISHE floating emblem"
                  className="h-full w-full object-cover"
                />
              </motion.div>

              <ThreeDScene reducedMotion={reducedMotion} />

              <div className="mt-2 flex items-center justify-between text-xs text-[#4A252E]/85 px-2">
                <span className="font-medium tracking-wide">Interactive 3D Brew Experience</span>
                <span className="text-[#A96D4B] font-semibold">Move pointer to explore</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
