import React from 'react';
import { motion } from 'framer-motion';
import { Award, Coffee, Droplets, Flame, MapPin } from 'lucide-react';

const PILLARS = [
  {
    icon: MapPin,
    title: 'Chikmagalur Origin',
    description:
      'Rooted in the renowned coffee hills of Chikmagalur, Karnataka—bringing authentic regional character to your cup.',
  },
  {
    icon: Coffee,
    title: 'Premium Coffee Collection',
    description:
      'From comforting South Indian filter coffee to effortless instant coffee, crafted for diverse daily rituals.',
  },
  {
    icon: Flame,
    title: 'Custom Roasting',
    description:
      'Tailored roast profiles thoughtfully developed around your preferred aroma, strength, and brewing method.',
  },
  {
    icon: Award,
    title: '100% Arabica Black Coffee',
    description:
      'Pure 100% Arabica black coffee powder delivering expressive depth and clarity without compromise.',
  },
  {
    icon: Droplets,
    title: 'Golden Honey Collection',
    description:
      'Luminous golden honey bottled in signature ISHE glass jars to complement your morning routine.',
  },
];

export default function WhyIshe({ reducedMotion = false }) {
  return (
    <section className="relative py-20 sm:py-28 bg-gradient-to-b from-[#F7EAE4] to-[#FDF7F4] border-y border-[#C78E6B]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#A96D4B]">
            <span className="h-[1px] w-8 bg-[#C78E6B]" />
            <span>Why ISHE</span>
            <span className="h-[1px] w-8 bg-[#C78E6B]" />
          </div>
          <h2 className="font-serif-luxury text-4xl sm:text-5xl lg:text-6xl font-bold text-[#5C1A28]">
            Discover the ISHE Difference
          </h2>
          <p className="text-base sm:text-lg text-[#4A252E] leading-relaxed">
            Five pillars that define every jar, pouch, and pour crafted under the ISHE emblem.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={reducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className="group rounded-[1.75rem] bg-[#FDF7F4] border border-[#C78E6B]/35 p-7 shadow-[0_12px_35px_rgba(92,26,40,0.06)] hover:border-[#C78E6B] hover:shadow-[0_20px_48px_rgba(92,26,40,0.13)] transition-all duration-300"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#5C1A28] text-[#C78E6B] mb-5 group-hover:scale-105 transition-transform duration-300">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-serif-luxury text-2xl font-bold text-[#5C1A28] mb-2">
                  {pillar.title}
                </h3>
                <p className="text-sm sm:text-base text-[#4A252E] leading-relaxed">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
