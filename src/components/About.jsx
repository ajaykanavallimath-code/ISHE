import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Coffee, Sparkles, Droplets } from 'lucide-react';
import plantationImg from '../assets/gallery/chikmagalur-plantation.svg';
import coffeePouchImg from '../assets/gallery/coffee-pouch.jpg';

const HIGHLIGHTS = [
  {
    icon: MapPin,
    title: 'Rooted in Chikmagalur',
    text: 'Originating from the misty, sunlit coffee hills of Chikmagalur, Karnataka, India.',
  },
  {
    icon: Coffee,
    title: 'Signature Coffee Craft',
    text: 'From traditional filter coffee and instant blends to 100% Arabica black coffee powder.',
  },
  {
    icon: Sparkles,
    title: 'Custom Roasting',
    text: 'Tailored roast profiles thoughtfully shaped around your personal taste and brew method.',
  },
  {
    icon: Droplets,
    title: 'Pure Honey Collection',
    text: 'Luminous golden honey crafted as a natural companion to your daily rituals.',
  },
];

export default function About({ reducedMotion = false }) {
  return (
    <section id="about" className="relative py-20 sm:py-28 bg-[#FDF7F4] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Editorial Visual Collage */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-[2rem] overflow-hidden border border-[#C78E6B]/40 shadow-[0_24px_60px_rgba(92,26,40,0.12)] bg-[#F7EAE4]">
              <img
                src={plantationImg}
                alt="Sunlit Chikmagalur coffee plantations in Karnataka, India"
                loading="lazy"
                className="w-full h-[360px] sm:h-[430px] object-cover"
              />
            </div>

            {/* Overlapping Secondary Product Frame */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.75, delay: 0.15 }}
              className="mt-6 sm:mt-0 sm:absolute sm:-bottom-8 sm:-right-6 w-full sm:w-64 rounded-2xl overflow-hidden border-2 border-[#C78E6B] bg-[#FDF7F4] shadow-xl p-1.5"
            >
              <img
                src={coffeePouchImg}
                alt="ISHE branded 100% Arabica coffee packaging with roasted beans"
                loading="lazy"
                className="w-full h-44 sm:h-48 object-cover rounded-xl"
              />
            </motion.div>
          </motion.div>

          {/* Right Editorial Narrative */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75 }}
            className="lg:col-span-6 space-y-6 lg:pl-4"
          >
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#A96D4B]">
              <span className="h-[1px] w-8 bg-[#C78E6B]" />
              <span>About ISHE</span>
            </div>

            <h2 className="font-serif-luxury text-4xl sm:text-5xl font-bold text-[#5C1A28] leading-tight">
              A Legacy in Every Sip
            </h2>

            <p className="text-base sm:text-lg text-[#4A252E] leading-relaxed">
              Born in the lush coffee hills of <strong className="text-[#5C1A28]">Chikmagalur, Karnataka</strong>,
              ISHE brings together India&apos;s timeless coffee heritage and a refined eye for purity,
              aroma, and everyday luxury.
            </p>

            <p className="text-base text-[#4A252E]/90 leading-relaxed">
              Whether it is the comforting ritual of traditional filter coffee, the ease of instant
              coffee, bespoke custom roasting tailored to your cup, expressive 100% Arabica black
              coffee powder, or golden pure honey, every ISHE offering is presented with enduring care.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3">
              {HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl bg-[#F7EAE4]/75 border border-[#C78E6B]/30 p-4 hover:border-[#C78E6B] hover:bg-[#F7EAE4] transition-colors duration-300"
                  >
                    <div className="flex items-center gap-2.5 mb-1.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#5C1A28] text-[#C78E6B]">
                        <Icon className="w-4 h-4" />
                      </span>
                      <h3 className="font-serif-luxury text-xl font-semibold text-[#5C1A28]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-[#4A252E] leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
