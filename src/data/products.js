import filterCoffeeImg from '../assets/products/filter-coffee.svg';
import instantCoffeeImg from '../assets/products/instant-coffee.svg';
import customRoastingImg from '../assets/products/custom-roasting.svg';
import pureHoneyImg from '../assets/products/pure-honey.svg';
import blackCoffeeImg from '../assets/products/black-coffee.jpg';

export const PRODUCTS = [
  {
    id: 'premium-filter-coffee',
    code: '01',
    name: 'Premium Filter Coffee',
    subtitle: 'Traditional South Indian Brew',
    badge: 'Chikmagalur Classic',
    image: filterCoffeeImg,
    imageAlt: 'ISHE Premium Filter Coffee poured into a traditional brass davara and tumbler',
    shortDescription: 'Discover the comforting experience of premium filter coffee.',
    detailsDescription:
      'Crafted in the coffee heartland of Chikmagalur for an authentic South Indian filter coffee ritual—aromatic decoction, rich crema, and comforting warmth in every sip.',
    highlights: [
      'Traditional South Indian filter coffee character',
      'Roasted beans & fine aromatic coffee powder',
      'Balanced richness crafted for brass davara & tumbler',
    ],
  },
  {
    id: 'instant-coffee',
    code: '02',
    name: 'Instant Coffee',
    subtitle: 'Effortless Daily Ritual',
    badge: 'Quick Brew',
    image: instantCoffeeImg,
    imageAlt: 'ISHE Instant Coffee glass jar with aromatic coffee granules and freshly brewed cup',
    shortDescription: 'Enjoy a convenient coffee experience whenever you need it.',
    detailsDescription:
      'A refined instant coffee presentation crafted for moments when convenience meets quality—dissolving smoothly into an aromatic, comforting cup in seconds.',
    highlights: [
      'Effortless preparation in hot water or milk',
      'Smooth, rounded aroma and taste',
      'Ideal for home, work, and travel',
    ],
  },
  {
    id: 'custom-roasting',
    code: '03',
    name: 'Custom Roasting',
    subtitle: 'Bespoke Roast Profiles',
    badge: 'Made to Preference',
    image: customRoastingImg,
    imageAlt: 'Freshly roasted golden-brown coffee beans tumbling inside an artisanal roaster',
    shortDescription: 'Explore custom coffee roasting crafted around your preferences.',
    detailsDescription:
      'Thoughtfully roasted coffee tailored to your preferred roast level and brewing style—celebrating fresh beans and the craft of controlled heat.',
    highlights: [
      'Roast profiles tailored around your preferences',
      'Carefully selected freshly roasted coffee beans',
      'Crafted for filter, espresso, pour-over, or French press',
    ],
  },
  {
    id: 'pure-honey',
    code: '04',
    name: 'Pure Honey',
    subtitle: 'Golden Harvest Collection',
    badge: 'Golden Honey',
    image: pureHoneyImg,
    imageAlt: 'ISHE Pure Honey in a clear glass jar with wooden honey dipper and golden droplets',
    shortDescription: "Discover ISHE's golden honey collection.",
    detailsDescription:
      'Luminous golden honey presented in our signature ISHE glass jar—naturally aromatic and crafted to elevate your morning beverages and culinary pairings.',
    highlights: [
      'Luminous golden colour and rich natural texture',
      'Signature ISHE glass jar presentation',
      'A natural companion to warm beverages and daily rituals',
    ],
  },
  {
    id: 'black-coffee-powder',
    code: '05',
    name: 'Black Coffee Powder',
    subtitle: 'Pure Arabica Character',
    badge: '100% ARABICA',
    image: blackCoffeeImg,
    imageAlt: 'ISHE 100% Arabica Black Coffee Powder with roasted Arabica coffee beans and branded pouch',
    shortDescription: 'Experience the character of 100% Arabica black coffee powder.',
    detailsDescription:
      'Crafted exclusively from 100% Arabica beans for a clean, expressive black coffee cup with unmistakable Chikmagalur elegance and aromatic clarity.',
    highlights: [
      '100% Arabica coffee beans',
      'Clean, expressive black coffee profile',
      'Signature ISHE branded packaging',
    ],
  },
];
