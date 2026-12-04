import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import plantationImg from '../assets/gallery/chikmagalur-plantation.svg';
import coffeePouchImg from '../assets/gallery/coffee-pouch.jpg';
import filterCoffeeImg from '../assets/products/filter-coffee.svg';
import customRoastingImg from '../assets/products/custom-roasting.svg';

gsap.registerPlugin(ScrollTrigger);

const STAGES = [
  {
    step: '01',
    title: 'Chikmagalur Hills',
    desc: 'Shade-grown coffee nurtured amid cool mountain mists and golden Karnataka morning sun.',
    image: plantationImg,
    alt: 'Chikmagalur coffee plantation in morning light',
  },
  {
    step: '02',
    title: 'Thoughtful Roasting',
    desc: 'Carefully roasted coffee beans developed for expressive aroma, body, and balance.',
    image: customRoastingImg,
    alt: 'Roasted coffee beans inside an artisan roaster',
  },
  {
    step: '03',
    title: 'Signature Packaging',
    desc: 'Protected in our forest-green and champagne-gold ISHE pouches to preserve freshness.',
    image: coffeePouchImg,
    alt: 'ISHE 100% Arabica branded coffee pouch with roasted beans',
  },
  {
    step: '04',
    title: 'Traditional Pour',
    desc: 'Served hot and fragrant—whether in a gleaming brass davara tumbler or pure black cup.',
    image: filterCoffeeImg,
    alt: 'Traditional South Indian filter coffee poured into brass tumbler',
  },
];

export default function CoffeeExperience({ reducedMotion = false }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.experience-stage-card', {
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.14,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative py-20 sm:py-28 bg-[#FDF7F4] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#A96D4B]">
            <span className="h-[1px] w-8 bg-[#C78E6B]" />
            <span>Our Story &amp; Craft</span>
            <span className="h-[1px] w-8 bg-[#C78E6B]" />
          </div>
          <h2 className="font-serif-luxury text-4xl sm:text-5xl lg:text-6xl font-bold text-[#5C1A28]">
            From Chikmagalur to Your Cup
          </h2>
          <p className="text-base sm:text-lg text-[#4A252E] leading-relaxed">
            Every chapter of the ISHE coffee journey honours warm hospitality, artisanal roasting,
            and the enduring beauty of Karnataka&apos;s coffee country.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STAGES.map((stage) => (
            <div
              key={stage.step}
              className="experience-stage-card group rounded-[1.75rem] bg-[#F7EAE4]/80 border border-[#C78E6B]/35 overflow-hidden shadow-md hover:shadow-xl hover:border-[#C78E6B] transition-all duration-300 flex flex-col"
            >
              <div className="relative h-56 overflow-hidden bg-[#EAD4CA]">
                <img
                  src={stage.image}
                  alt={stage.alt}
                  loading="lazy"
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <span className="absolute top-3.5 left-3.5 rounded-full bg-[#FDF7F4]/95 border border-[#C78E6B] px-3 py-1 text-xs font-bold tracking-[0.16em] text-[#5C1A28]">
                  {stage.step}
                </span>
              </div>
              <div className="p-6 space-y-2 flex-1">
                <h3 className="font-serif-luxury text-2xl font-bold text-[#5C1A28]">
                  {stage.title}
                </h3>
                <p className="text-sm text-[#4A252E] leading-relaxed">
                  {stage.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
