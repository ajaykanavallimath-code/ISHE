import React, { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';
import originalHoneyJarImg from './assets/original/ishe-honey-jar.jpg';
import originalMonogramImg from './assets/original/ishe-monogram.jpg';
import originalCoffeePouchImg from './assets/original/ishe-coffee-pouch.jpg';
import originalBrandCardImg from './assets/original/ishe-brand-card.jpg';
import originalLogoPortraitImg from './assets/original/ishe-logo-portrait.jpg';
import originalLogoCircleImg from './assets/original/ishe-logo-circle.jpg';
import originalInstantCoffeeImg from './assets/original/ishe-instant-coffee.jpg';
import originalBlackCoffeeImg from './assets/original/ishe-black-coffee.jpg';
import coffeeRoastingImg from './assets/products/coffee-roasting.jpg';
import {
  Phone,
  MessageCircle,
  Menu,
  X,
  ArrowRight,
  Sparkles,
  Coffee,
  Droplets,
  MapPin,
  Award,
  Flame,
  CheckCircle2,
  Instagram,
  Maximize2,
  ChevronRight,
  Info,
  Volume2,
  VolumeX,
} from 'lucide-react';

/**
 * ============================================================================
 * ISHE – A LEGACY IN EVERY SIP
 * Official Digital Flagship & Luxury Brand Experience
 * Origin: Chikmagalur, Karnataka, India
 * Theme: Coffee Cherry Burgundy & Pearl
 * ============================================================================
 */

// --- 1. CENTRALIZED BUSINESS CONFIGURATION ---
const BUSINESS_CONFIG = {
  brandName: 'ISHE',
  tagline: 'A Legacy in Every Sip',
  origin: 'Chikmagalur, Karnataka, India',
  address: 'Gowri Kaluve, Chikmagalur - 577101, Karnataka, India',
  phoneDisplay: '+91 8095173269',
  phoneRaw: '+918095173269',
  telHref: 'tel:+918095173269',
  whatsappNumber: '918095173269',
  gstin: '29BXNPG1169D1ZE',
  fssai: '21226052000991',
  instagramHandle: 'ishe_legacy',
  instagramUrl: 'https://instagram.com/ishe_legacy',
  defaultWhatsappMessage:
    'Hello ISHE! I am interested in your premium coffee products and honey. Please share the product details, prices and ordering information.',
};

const getWhatsAppUrl = (customText) => {
  const message = customText || BUSINESS_CONFIG.defaultWhatsappMessage;
  return `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
};

// --- 2. OFFICIAL BRAND ARTWORK & ORIGINAL PRODUCT PHOTOGRAPHS ---

const IsheMonogram = ({ className = 'w-14 h-14' }) => (
  <div
    className={`rounded-full overflow-hidden border-2 border-[#C78E6B] bg-[#FDF7F4] shadow-md ${className}`}
  >
    <img
      src={originalLogoCircleImg}
      alt="ISHE Official Brand Emblem"
      className="w-full h-full object-cover"
    />
  </div>
);

const IsheFullLogo = ({ showBadge = true, compact = false }) =>
  compact ? (
    <div className="inline-flex items-center gap-2.5">
      {showBadge && <IsheMonogram className="w-11 h-11 shrink-0" />}
      <div className="text-left">
        <div className="flex items-baseline tracking-wider font-serif-luxury select-none">
          <span className="text-2xl font-bold text-[#174B2A]">I</span>
          <span className="text-2xl font-bold bg-gradient-to-b from-[#DFB858] via-[#C99A32] to-[#9A6F1B] bg-clip-text text-transparent">
            S
          </span>
          <span className="text-2xl font-bold text-[#5A3918]">HE</span>
          <sup className="text-[9px] font-sans font-bold text-[#5C1A28] ml-0.5">TM</sup>
        </div>
        <p className="font-serif-luxury tracking-wide text-[#5C1A28] font-medium text-[10px] -mt-1">
          A Legacy in Every Sip
        </p>
      </div>
    </div>
  ) : (
    <div className="inline-flex flex-col items-center text-center">
      <div className="w-44 sm:w-52 rounded-2xl overflow-hidden border-2 border-[#C78E6B] shadow-md bg-[#FDF7F4]">
        <img
          src={originalLogoPortraitImg}
          alt="ISHE – A Legacy in Every Sip Official Logo"
          className="w-full h-auto object-contain"
        />
      </div>
    </div>
  );

const IsheHoneyJarVisual = ({ className = 'w-full max-w-sm mx-auto' }) => (
  <div className={`relative select-none ${className}`}>
    <div className="absolute inset-4 bg-gradient-to-tr from-[#C78E6B]/30 via-[#F8D06B]/35 to-transparent rounded-full blur-2xl pointer-events-none" />
    <div className="relative z-10 rounded-3xl overflow-hidden border-2 border-[#C78E6B]/55 shadow-2xl bg-[#FDF7F4]">
      <img
        src={originalHoneyJarImg}
        alt="ISHE Pure Natural Golden Honey in hexagonal glass jar"
        loading="lazy"
        className="w-full h-auto object-contain block"
      />
    </div>
  </div>
);

const IsheCoffeePouchVisual = ({ className = 'w-full max-w-md mx-auto' }) => (
  <div className={`relative select-none ${className}`}>
    <div className="relative z-10 rounded-3xl overflow-hidden border-2 border-[#C78E6B]/55 shadow-xl bg-[#F7EAE4]">
      <img
        src={originalCoffeePouchImg}
        alt="ISHE Chikmagalur Whole Bean & Ground Coffee Packaging Pouch"
        loading="lazy"
        className="w-full h-auto object-contain block"
      />
    </div>
  </div>
);

// --- 3. PRODUCTS DATA ---
const PRODUCTS = [
  {
    id: 'filter-coffee',
    number: '01',
    name: 'Premium Filter Coffee',
    subtitle: 'Traditional South Indian Heritage',
    shortDescription: 'Discover the comforting experience of premium filter coffee.',
    fullDescription:
      'Crafted from carefully selected Chikmagalur coffee beans roasted and ground for an authentic South Indian filter decoction. Experience rich crema, deep aroma, and the timeless warmth of traditional davara-tumbler coffee culture.',
    highlights: [
      'Authentic Chikmagalur estate coffee character',
      'Balanced roast profile for traditional brass filter brewing',
      'Rich, aromatic decoction in every cup',
    ],
    visualType: 'filter',
    whatsappText:
      'Hello ISHE! I am interested in your Premium Filter Coffee. Please share the product details, prices and ordering information.',
  },
  {
    id: 'instant-coffee',
    number: '02',
    name: 'Instant Coffee',
    subtitle: 'Effortless Elegance Anywhere',
    shortDescription: 'Enjoy a convenient coffee experience whenever you need it.',
    fullDescription:
      'Designed for refined coffee moments at home, at work, or while travelling. ISHE Instant Coffee dissolves smoothly to deliver a fragrant, satisfying cup without compromising on depth or warmth.',
    highlights: [
      'Quick preparation with rich coffee aroma',
      'Smooth finish tailored for hot or iced preparations',
      'Crafted with ISHE quality standards from Chikmagalur',
    ],
    visualType: 'instant',
    whatsappText:
      'Hello ISHE! I am interested in your Instant Coffee. Please share the product details, prices and ordering information.',
  },
  {
    id: 'custom-roasting',
    number: '03',
    name: 'Custom Roasting',
    subtitle: 'Tailored to Your Palate',
    shortDescription: 'Explore custom coffee roasting crafted around your preferences.',
    fullDescription:
      'From light aromatic roasts to medium-dark bold profiles, our Chikmagalur roasting craft adapts to your preferred brewing style—whether filter, French press, pour-over, or espresso.',
    highlights: [
      'Roast levels tailored to your brewing method',
      'Freshly roasted in small, attentive batches',
      'Personalized consultation directly with the ISHE team',
    ],
    visualType: 'roast',
    whatsappText:
      'Hello ISHE! I am interested in your Custom Roasting service. Please share the product details, prices and ordering information.',
  },
  {
    id: 'pure-honey',
    number: '04',
    name: 'Pure Honey',
    subtitle: "Nature's Golden Goodness",
    shortDescription: "Discover ISHE's golden honey collection.",
    fullDescription:
      'Harvested with care and presented in our signature hexagonal glass jar, ISHE Pure Honey captures golden clarity, floral notes, and natural sweetness straight from the lush landscapes of Karnataka.',
    highlights: [
      '100% Pure, Natural & Golden collection',
      'Signature hexagonal glass jar with tamper-evident bee seal',
      'Pairs exquisitely with morning brews, toast, and culinary creations',
    ],
    visualType: 'honey',
    whatsappText:
      'Hello ISHE! I am interested in your Pure Honey. Please share the product details, prices and ordering information.',
  },
  {
    id: 'black-coffee-powder',
    number: '05',
    name: 'Black Coffee Powder',
    badge: '100% ARABICA',
    subtitle: 'Single-Origin Clarity & Depth',
    shortDescription: 'Experience the character of 100% Arabica black coffee powder.',
    fullDescription:
      'Made exclusively from 100% Arabica beans grown in the misty hills of Chikmagalur. Delivers delicate aroma, smooth body, mild natural acidity, and clean lingering notes ideal for black coffee connoisseurs.',
    highlights: [
      '100% Arabica coffee beans from Chikmagalur',
      'Delicate aroma with smooth, nuanced taste',
      'Ideal for black coffee, pour-over, and French press',
    ],
    visualType: 'arabica',
    whatsappText:
      'Hello ISHE! I am interested in your 100% Arabica Black Coffee Powder. Please share the product details, prices and ordering information.',
  },
];

// --- 4. PRODUCT VISUALIZER CARDS (Original Uploaded Brand & Product Images) ---
const ProductVisual = ({ type }) => {
  if (type === 'honey') {
    return (
      <IsheHoneyJarVisual className="w-full max-w-[235px] mx-auto transform group-hover:scale-105 transition-transform duration-700" />
    );
  }
  if (type === 'filter') {
    return (
      <IsheCoffeePouchVisual className="w-full max-w-[285px] mx-auto transform group-hover:scale-105 transition-transform duration-700" />
    );
  }
  if (type === 'instant') {
    return (
      <div className="w-full max-w-[205px] mx-auto rounded-2xl overflow-hidden border-2 border-[#C78E6B]/60 shadow-xl bg-[#FDF7F4] transform group-hover:scale-105 transition-transform duration-700">
        <img
          src={originalInstantCoffeeImg}
          alt="ISHE Instant Coffee From Chikmagalur 2g Sachet"
          loading="lazy"
          className="w-full max-h-[265px] mx-auto object-contain block"
        />
      </div>
    );
  }
  if (type === 'roast') {
    return (
      <div className="w-full max-w-[285px] mx-auto rounded-3xl overflow-hidden border-2 border-[#C78E6B]/60 shadow-xl bg-[#FDF7F4] transform group-hover:scale-105 transition-transform duration-700">
        <img
          src={coffeeRoastingImg}
          alt="Freshly roasted coffee seeds tumbling in a copper coffee roaster cooling tray"
          loading="lazy"
          className="w-full h-auto object-contain block"
        />
      </div>
    );
  }
  // 100% Arabica Black Coffee Powder
  return (
    <div className="w-full max-w-[245px] mx-auto rounded-3xl overflow-hidden border-2 border-[#C78E6B]/60 shadow-xl bg-[#FDF7F4] transform group-hover:scale-105 transition-transform duration-700">
      <img
        src={originalBlackCoffeeImg}
        alt="ISHE Black Coffee Instant 100% Pure Coffee Pouch"
        loading="lazy"
        className="w-full max-h-[265px] mx-auto object-contain block"
      />
    </div>
  );
};

// --- 5. THREE.JS 3D TRADITIONAL BRASS/BRONZE DAVARA & TUMBLER POUR, SMOKE & WATER-POUR SOUND ---
const createSmokeTexture = () => {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(64, 64, 6, 64, 64, 62);
  grad.addColorStop(0, 'rgba(255, 250, 245, 0.72)');
  grad.addColorStop(0.45, 'rgba(253, 244, 236, 0.34)');
  grad.addColorStop(1, 'rgba(253, 244, 236, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
};

const createBrassEngravedTextures = () => {
  const w = 1024;
  const h = 256;

  // Color map: warm brushed brass/bronze with engraved South Indian dot + zigzag bands
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = w;
  colorCanvas.height = h;
  const cctx = colorCanvas.getContext('2d');

  const grad = cctx.createLinearGradient(0, 0, w, 0);
  grad.addColorStop(0, '#BA8A34');
  grad.addColorStop(0.28, '#D7AC56');
  grad.addColorStop(0.55, '#B6832E');
  grad.addColorStop(0.82, '#DFB662');
  grad.addColorStop(1, '#BA8A34');
  cctx.fillStyle = grad;
  cctx.fillRect(0, 0, w, h);

  // Subtle horizontal brushed-metal lines
  cctx.strokeStyle = 'rgba(255, 240, 200, 0.12)';
  cctx.lineWidth = 1;
  for (let y = 0; y < h; y += 3) {
    cctx.beginPath();
    cctx.moveTo(0, y);
    cctx.lineTo(w, y);
    cctx.stroke();
  }

  // Bump map
  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = w;
  bumpCanvas.height = h;
  const bctx = bumpCanvas.getContext('2d');
  bctx.fillStyle = '#c8c8c8';
  bctx.fillRect(0, 0, w, h);

  const drawEngravedPattern = (ctx2d, dotColor, zigColor) => {
    const step = 32;
    // Upper & lower dotted bands
    [76, 180].forEach((rowY) => {
      ctx2d.fillStyle = dotColor;
      for (let x = 8; x < w; x += step / 2) {
        ctx2d.beginPath();
        ctx2d.arc(x, rowY, 3.2, 0, Math.PI * 2);
        ctx2d.fill();
      }
    });

    // Zigzag dotted chevron border
    ctx2d.fillStyle = zigColor;
    for (let x = 0; x < w; x += step) {
      const pts = [
        [x, 128],
        [x + step * 0.25, 110],
        [x + step * 0.5, 96],
        [x + step * 0.75, 110],
        [x + step, 128],
        [x + step * 0.25, 146],
        [x + step * 0.5, 160],
        [x + step * 0.75, 146],
      ];
      pts.forEach(([px, py]) => {
        ctx2d.beginPath();
        ctx2d.arc(px, py, 2.8, 0, Math.PI * 2);
        ctx2d.fill();
      });
    }
  };

  drawEngravedPattern(cctx, '#523410', '#4A2E0D');
  drawEngravedPattern(bctx, '#282828', '#202020');

  const map = new THREE.CanvasTexture(colorCanvas);
  map.wrapS = THREE.RepeatWrapping;
  map.needsUpdate = true;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.needsUpdate = true;

  return { map, bumpMap };
};

const createCoffeeFoamTexture = () => {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  const bg = ctx.createRadialGradient(256, 256, 25, 256, 256, 256);
  bg.addColorStop(0, '#EAD0AA');
  bg.addColorStop(0.55, '#D7A972');
  bg.addColorStop(0.88, '#B67D42');
  bg.addColorStop(1, '#855022');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, size, size);

  // Frothy South Indian filter coffee micro-bubbles
  for (let i = 0; i < 520; i++) {
    const angle = Math.random() * Math.PI * 2;
    const dist = Math.sqrt(Math.random()) * 240;
    const x = 256 + Math.cos(angle) * dist;
    const y = 256 + Math.sin(angle) * dist;
    const r = 1.5 + Math.random() * 6.5;

    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle =
      Math.random() > 0.45 ? 'rgba(255, 244, 224, 0.52)' : 'rgba(150, 95, 45, 0.28)';
    ctx.fill();

    if (r > 4.2) {
      ctx.beginPath();
      ctx.arc(x - r * 0.28, y - r * 0.28, r * 0.32, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 252, 245, 0.72)';
      ctx.fill();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
};

const createCoffeePourAudio = () => {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;

  const ctx = new AudioCtx();
  const masterGain = ctx.createGain();
  masterGain.gain.value = 0.0001;
  masterGain.connect(ctx.destination);

  // Seamless 3-second realistic liquid pouring noise buffer
  const bufferSize = ctx.sampleRate * 3;
  const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = noiseBuffer.getChannelData(0);
  let lastOut = 0;
  for (let i = 0; i < bufferSize; i++) {
    const white = Math.random() * 2 - 1;
    data[i] = (lastOut + 0.1 * white) / 1.1;
    lastOut = data[i];
    data[i] *= 2.8;
  }

  const noiseSrc = ctx.createBufferSource();
  noiseSrc.buffer = noiseBuffer;
  noiseSrc.loop = true;

  // Main steady water/coffee stream body
  const streamFilter = ctx.createBiquadFilter();
  streamFilter.type = 'bandpass';
  streamFilter.frequency.value = 880;
  streamFilter.Q.value = 0.95;

  // Crisp water-hitting-liquid splash layer
  const splashFilter = ctx.createBiquadFilter();
  splashFilter.type = 'bandpass';
  splashFilter.frequency.value = 2350;
  splashFilter.Q.value = 1.15;

  // Hollow brass tumbler resonance layer
  const cupResonance = ctx.createBiquadFilter();
  cupResonance.type = 'bandpass';
  cupResonance.frequency.value = 540;
  cupResonance.Q.value = 3.2;

  const streamGain = ctx.createGain();
  streamGain.gain.value = 0.48;

  const splashGain = ctx.createGain();
  splashGain.gain.value = 0.24;

  const cupGain = ctx.createGain();
  cupGain.gain.value = 0.22;

  // Gentle organic flow modulation
  const lfo = ctx.createOscillator();
  lfo.frequency.value = 0.28;
  const lfoGain = ctx.createGain();
  lfoGain.gain.value = 160;
  lfo.connect(lfoGain);
  lfoGain.connect(streamFilter.frequency);
  lfoGain.connect(cupResonance.frequency);

  noiseSrc.connect(streamFilter);
  streamFilter.connect(streamGain);
  streamGain.connect(masterGain);

  noiseSrc.connect(splashFilter);
  splashFilter.connect(splashGain);
  splashGain.connect(masterGain);

  noiseSrc.connect(cupResonance);
  cupResonance.connect(cupGain);
  cupGain.connect(masterGain);

  noiseSrc.start();
  lfo.start();

  // Realistic organic water-droplet splashes into the lower tumbler
  let alive = true;
  let timerId = null;

  const scheduleDroplet = () => {
    if (!alive) return;
    if (ctx.state === 'running') {
      const now = ctx.currentTime;
      const dropOsc = ctx.createOscillator();
      const dropGain = ctx.createGain();
      const startFreq = 720 + Math.random() * 950;
      dropOsc.type = 'sine';
      dropOsc.frequency.setValueAtTime(startFreq, now);
      dropOsc.frequency.exponentialRampToValueAtTime(startFreq * 1.55, now + 0.045);

      dropGain.gain.setValueAtTime(0.028 + Math.random() * 0.02, now);
      dropGain.gain.exponentialRampToValueAtTime(0.0004, now + 0.055);

      dropOsc.connect(dropGain);
      dropGain.connect(masterGain);
      dropOsc.start(now);
      dropOsc.stop(now + 0.065);
    }
    timerId = window.setTimeout(scheduleDroplet, 75 + Math.random() * 110);
  };
  scheduleDroplet();

  return {
    start: async () => {
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }
      masterGain.gain.cancelScheduledValues(ctx.currentTime);
      masterGain.gain.linearRampToValueAtTime(0.65, ctx.currentTime + 0.35);
    },
    pause: () => {
      if (ctx.state === 'running') {
        masterGain.gain.cancelScheduledValues(ctx.currentTime);
        masterGain.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.25);
      }
    },
    destroy: () => {
      alive = false;
      if (timerId) window.clearTimeout(timerId);
      try {
        noiseSrc.stop();
        lfo.stop();
        ctx.close();
      } catch {
        // Ignore already-closed audio context errors
      }
    },
  };
};

const HeroThreeDCanvas = () => {
  const mountRef = useRef(null);
  const audioRef = useRef(null);
  const mutedByUserRef = useRef(false);
  const [soundOn, setSoundOn] = useState(false);

  const toggleSound = async (e) => {
    if (e) e.stopPropagation();
    if (!audioRef.current) {
      audioRef.current = createCoffeePourAudio();
    }
    if (!audioRef.current) return;

    if (soundOn) {
      mutedByUserRef.current = true;
      audioRef.current.pause();
      setSoundOn(false);
    } else {
      mutedByUserRef.current = false;
      await audioRef.current.start();
      setSoundOn(true);
    }
  };

  const handleSceneInteractionStart = async () => {
    if (mutedByUserRef.current || soundOn) return;
    if (!audioRef.current) {
      audioRef.current = createCoffeePourAudio();
    }
    if (audioRef.current) {
      try {
        await audioRef.current.start();
        setSoundOn(true);
      } catch {
        // Browser may require explicit button click
      }
    }
  };

  useEffect(() => {
    if (!mountRef.current) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const container = mountRef.current;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      40,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 1.15, 7.8);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xfff6ec, 1.6);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffe7c7, 2.45);
    keyLight.position.set(5, 8, 6);
    scene.add(keyLight);

    const bronzeRimLight = new THREE.DirectionalLight(0xd9a84e, 1.55);
    bronzeRimLight.position.set(-6, 4, -4);
    scene.add(bronzeRimLight);

    const specPoint = new THREE.PointLight(0xfff3df, 1.5, 12);
    specPoint.position.set(1.2, 2.8, 4.2);
    scene.add(specPoint);

    const heroGroup = new THREE.Group();
    scene.add(heroGroup);

    // Procedural Engraved Brass/Bronze & Frothy Coffee Foam Textures
    const engravedTex = createBrassEngravedTextures();
    const foamTexture = createCoffeeFoamTexture();

    const brassSmoothMat = new THREE.MeshStandardMaterial({
      color: 0xc99a3e,
      roughness: 0.22,
      metalness: 0.88,
    });
    const brassBrightMat = new THREE.MeshStandardMaterial({
      color: 0xe3bb64,
      roughness: 0.16,
      metalness: 0.92,
    });
    const brassEngravedMat = new THREE.MeshStandardMaterial({
      map: engravedTex.map,
      bumpMap: engravedTex.bumpMap,
      bumpScale: 0.035,
      roughness: 0.28,
      metalness: 0.82,
      side: THREE.DoubleSide,
    });
    const foamMat = new THREE.MeshStandardMaterial({
      map: foamTexture,
      roughness: 0.38,
      metalness: 0.05,
    });

    // --- 1. LOWER DAVARA & NESTED TUMBLER (Matching uploaded traditional South Indian photo) ---
    const lowerGroup = new THREE.Group();
    lowerGroup.position.set(-0.22, -1.02, 0);
    heroGroup.add(lowerGroup);

    // Wide Cylindrical Davara Bowl with flared rolled rim (no handle)
    const davaraProfile = [
      new THREE.Vector2(0.0, -0.78),
      new THREE.Vector2(1.16, -0.78),
      new THREE.Vector2(1.22, -0.7),
      new THREE.Vector2(1.24, -0.02),
      new THREE.Vector2(1.48, 0.1),
      new THREE.Vector2(1.52, 0.06),
      new THREE.Vector2(1.44, 0.02),
      new THREE.Vector2(1.18, -0.06),
      new THREE.Vector2(1.15, -0.72),
      new THREE.Vector2(0.0, -0.72),
    ];
    const davaraMesh = new THREE.Mesh(
      new THREE.LatheGeometry(davaraProfile, 64),
      brassSmoothMat
    );
    lowerGroup.add(davaraMesh);

    // Engraved dotted + zigzag band wrapped around the Davara outer wall
    const davaraEngravedBand = new THREE.Mesh(
      new THREE.CylinderGeometry(1.255, 1.225, 0.62, 64, 1, true),
      brassEngravedMat
    );
    davaraEngravedBand.position.y = -0.37;
    lowerGroup.add(davaraEngravedBand);

    const davaraLipRim = new THREE.Mesh(
      new THREE.TorusGeometry(1.48, 0.028, 16, 64),
      brassBrightMat
    );
    davaraLipRim.rotation.x = Math.PI / 2;
    davaraLipRim.position.y = 0.08;
    lowerGroup.add(davaraLipRim);

    // Lower Tumbler nested inside the Davara (rising above Davara rim)
    const lowerTumblerProfile = [
      new THREE.Vector2(0.0, -0.58),
      new THREE.Vector2(0.68, -0.58),
      new THREE.Vector2(0.84, 0.1),
      new THREE.Vector2(0.92, 0.64),
      new THREE.Vector2(1.14, 0.78),
      new THREE.Vector2(1.16, 0.74),
      new THREE.Vector2(1.08, 0.7),
      new THREE.Vector2(0.87, 0.58),
      new THREE.Vector2(0.64, -0.5),
      new THREE.Vector2(0.0, -0.5),
    ];
    const lowerTumblerMesh = new THREE.Mesh(
      new THREE.LatheGeometry(lowerTumblerProfile, 64),
      brassSmoothMat
    );
    lowerGroup.add(lowerTumblerMesh);

    // Engraved dotted + zigzag band around upper wall of the lower Tumbler
    const lowerTumblerBand = new THREE.Mesh(
      new THREE.CylinderGeometry(0.925, 0.85, 0.44, 64, 1, true),
      brassEngravedMat
    );
    lowerTumblerBand.position.y = 0.36;
    lowerGroup.add(lowerTumblerBand);

    const lowerTumblerLip = new THREE.Mesh(
      new THREE.TorusGeometry(1.14, 0.025, 16, 64),
      brassBrightMat
    );
    lowerTumblerLip.rotation.x = Math.PI / 2;
    lowerTumblerLip.position.y = 0.76;
    lowerGroup.add(lowerTumblerLip);

    // Bubbly Frothy Filter Coffee Surface inside the Lower Tumbler
    const lowerCoffeeSurface = new THREE.Mesh(new THREE.CircleGeometry(0.91, 48), foamMat);
    lowerCoffeeSurface.rotation.x = -Math.PI / 2;
    lowerCoffeeSurface.position.y = 0.62;
    lowerGroup.add(lowerCoffeeSurface);

    const cremaRipple = new THREE.Mesh(
      new THREE.RingGeometry(0.12, 0.38, 48),
      new THREE.MeshBasicMaterial({
        color: 0xf4dcba,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.76,
      })
    );
    cremaRipple.rotation.x = -Math.PI / 2;
    cremaRipple.position.y = 0.628;
    lowerGroup.add(cremaRipple);

    // --- 2. UPPER POURING TUMBLER (Pivoted right at its pouring lip so stream never detaches) ---
    const lipWorldPos = new THREE.Vector3(-0.02, 1.62, 0);
    const upperPivot = new THREE.Group();
    upperPivot.position.copy(lipWorldPos);
    heroGroup.add(upperPivot);

    const upperTiltAngle = 0.84;
    const upperGroup = new THREE.Group();
    upperGroup.rotation.z = upperTiltAngle;
    // Offset cup so its inner pouring lip (-0.84, 0.56, 0) sits exactly at upperPivot's (0, 0, 0)
    const lipOffset = new THREE.Vector3(-0.84, 0.56, 0).applyAxisAngle(
      new THREE.Vector3(0, 0, 1),
      upperTiltAngle
    );
    upperGroup.position.set(-lipOffset.x, -lipOffset.y, 0);
    upperPivot.add(upperGroup);

    const upperTumblerProfile = [
      new THREE.Vector2(0.0, -0.56),
      new THREE.Vector2(0.56, -0.56),
      new THREE.Vector2(0.7, 0.08),
      new THREE.Vector2(0.76, 0.52),
      new THREE.Vector2(0.95, 0.64),
      new THREE.Vector2(0.96, 0.6),
      new THREE.Vector2(0.9, 0.57),
      new THREE.Vector2(0.72, 0.47),
      new THREE.Vector2(0.52, -0.48),
      new THREE.Vector2(0.0, -0.48),
    ];
    const upperTumblerMesh = new THREE.Mesh(
      new THREE.LatheGeometry(upperTumblerProfile, 56),
      brassSmoothMat
    );
    upperGroup.add(upperTumblerMesh);

    const upperTumblerBand = new THREE.Mesh(
      new THREE.CylinderGeometry(0.765, 0.65, 0.46, 56, 1, true),
      brassEngravedMat
    );
    upperTumblerBand.position.y = 0.14;
    upperGroup.add(upperTumblerBand);

    const upperTumblerLip = new THREE.Mesh(
      new THREE.TorusGeometry(0.94, 0.022, 16, 56),
      brassBrightMat
    );
    upperTumblerLip.rotation.x = Math.PI / 2;
    upperTumblerLip.position.y = 0.62;
    upperGroup.add(upperTumblerLip);

    // Keep coffee inside upper tumbler visually level with gravity right up to the pouring lip
    const upperCoffee = new THREE.Mesh(new THREE.CircleGeometry(0.58, 40), foamMat);
    upperCoffee.rotation.order = 'ZYX';
    upperCoffee.rotation.z = -upperTiltAngle * 0.68;
    upperCoffee.rotation.x = -Math.PI / 2;
    upperCoffee.position.set(-0.12, 0.38, 0);
    upperGroup.add(upperCoffee);

    // --- 3. TAPERED FALLING FROTHY COFFEE STREAM (Lip -> Exact Center of Lower Tumbler) ---
    const pourCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(lipWorldPos.x, lipWorldPos.y, 0),
      new THREE.Vector3(-0.12, 1.15, 0),
      new THREE.Vector3(-0.19, 0.42, 0),
      new THREE.Vector3(-0.22, -0.43, 0),
    ]);

    const streamSegs = 44;
    const radialSegs = 16;
    const streamGeo = new THREE.TubeGeometry(pourCurve, streamSegs, 1, radialSegs, false);
    // Taper radius realistically from 0.068 at the brass lip down to 0.026 at impact
    const posAttr = streamGeo.attributes.position;
    const ringVerts = radialSegs + 1;
    for (let i = 0; i <= streamSegs; i++) {
      const u = i / streamSegs;
      const center = pourCurve.getPointAt(u);
      const r = 0.068 * (1 - u * 0.62);
      for (let j = 0; j < ringVerts; j++) {
        const idx = i * ringVerts + j;
        const vx = posAttr.getX(idx) - center.x;
        const vy = posAttr.getY(idx) - center.y;
        const vz = posAttr.getZ(idx) - center.z;
        posAttr.setXYZ(idx, center.x + vx * r, center.y + vy * r, center.z + vz * r);
      }
    }
    streamGeo.computeVertexNormals();

    const streamMesh = new THREE.Mesh(
      streamGeo,
      new THREE.MeshStandardMaterial({
        color: 0xb0733d,
        roughness: 0.16,
        metalness: 0.14,
        emissive: 0x6b3c18,
        emissiveIntensity: 0.25,
      })
    );
    heroGroup.add(streamMesh);

    const streamBeads = [];
    const beadGeo = new THREE.SphereGeometry(0.032, 12, 12);
    const beadMat = new THREE.MeshStandardMaterial({
      color: 0xedd0a3,
      roughness: 0.18,
      metalness: 0.18,
    });
    for (let i = 0; i < 10; i++) {
      const bead = new THREE.Mesh(beadGeo, beadMat);
      heroGroup.add(bead);
      streamBeads.push({ mesh: bead, offset: i / 10 });
    }

    // Center splash foam droplets bouncing slightly on the lower cup's coffee surface
    const splashDrops = [];
    for (let i = 0; i < 6; i++) {
      const drop = new THREE.Mesh(new THREE.SphereGeometry(0.024, 10, 10), beadMat);
      heroGroup.add(drop);
      splashDrops.push({
        mesh: drop,
        angle: (i / 6) * Math.PI * 2,
        phase: i / 6,
      });
    }

    // --- 4. REALISTIC RISING COFFEE SMOKE / STEAM WISPS ---
    const smokeTexture = createSmokeTexture();
    const smokeWisps = [];
    const isMobile = window.innerWidth < 768;
    const smokeCount = isMobile ? 16 : 26;

    for (let i = 0; i < smokeCount; i++) {
      const spriteMat = new THREE.SpriteMaterial({
        map: smokeTexture,
        color: 0xfff8f2,
        transparent: true,
        opacity: 0,
        depthWrite: false,
      });
      const sprite = new THREE.Sprite(spriteMat);
      const fromUpper = i >= smokeCount - 6;
      const originX = fromUpper ? 0.96 : -0.22;
      const originY = fromUpper ? 1.72 : -0.35;
      heroGroup.add(sprite);
      smokeWisps.push({
        sprite,
        mat: spriteMat,
        originX: originX + (Math.random() - 0.5) * 0.42,
        originY,
        originZ: (Math.random() - 0.5) * 0.38,
        phase: Math.random(),
        speed: 0.2 + Math.random() * 0.14,
        drift: 0.18 + Math.random() * 0.18,
        maxScale: fromUpper ? 0.85 : 1.25 + Math.random() * 0.45,
      });
    }

    // --- 5. FLOATING ROASTED COFFEE BEANS ---
    const beans = [];
    const beanGeo = new THREE.SphereGeometry(0.14, 18, 14);
    beanGeo.scale(0.75, 1.15, 0.58);
    const beanMat = new THREE.MeshStandardMaterial({
      color: 0x4e242b,
      roughness: 0.36,
      metalness: 0.12,
    });

    const beanCount = isMobile ? 8 : 14;
    for (let i = 0; i < beanCount; i++) {
      const bean = new THREE.Mesh(beanGeo, beanMat);
      const angle = (i / beanCount) * Math.PI * 2;
      const radius = 2.4 + Math.random() * 1.15;
      const yOffset = (Math.random() - 0.5) * 2.8;
      bean.position.set(Math.cos(angle) * radius, yOffset, Math.sin(angle) * radius - 0.5);
      bean.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
      heroGroup.add(bean);
      beans.push({
        mesh: bean,
        baseAngle: angle,
        radius,
        baseY: yOffset,
        speed: 0.18 + Math.random() * 0.25,
        bobOffset: Math.random() * Math.PI * 2,
      });
    }

    let targetMouseX = 0;
    let targetMouseY = 0;
    const handlePointerMove = (e) => {
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      targetMouseX = (clientX / window.innerWidth - 0.5) * 0.68;
      targetMouseY = (clientY / window.innerHeight - 0.5) * 0.36;
    };
    window.addEventListener('mousemove', handlePointerMove, { passive: true });
    window.addEventListener('touchmove', handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    let animId;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        // Rock upper tumbler gently around its exact pouring lip pivot
        upperPivot.rotation.z = Math.sin(t * 1.35) * 0.035;

        // Subtle liquid shimmer without shifting stream start/end anchors
        streamMesh.material.emissiveIntensity = 0.22 + Math.sin(t * 10) * 0.08;

        const rippleScale = 0.85 + ((t * 1.15) % 1) * 0.95;
        cremaRipple.scale.set(rippleScale, rippleScale, 1);
        cremaRipple.material.opacity = (1 - ((t * 1.15) % 1)) * 0.76;

        streamBeads.forEach((b) => {
          const u = (t * 1.35 + b.offset) % 1;
          const pt = pourCurve.getPointAt(u);
          b.mesh.position.copy(pt);
          b.mesh.scale.setScalar((1 - u * 0.45) * 0.75);
        });

        splashDrops.forEach((d) => {
          const p = (t * 1.65 + d.phase) % 1;
          const arcY = -0.39 + Math.sin(p * Math.PI) * 0.14;
          const dist = 0.04 + p * 0.18;
          d.mesh.position.set(
            -0.22 + Math.cos(d.angle + t * 0.8) * dist,
            arcY,
            Math.sin(d.angle + t * 0.8) * dist
          );
          d.mesh.scale.setScalar(1 - p * 0.65);
        });

        smokeWisps.forEach((w) => {
          const p = (t * w.speed + w.phase) % 1;
          w.sprite.position.set(
            w.originX + Math.sin(p * 5 + w.phase * 6) * w.drift,
            w.originY + p * 2.15,
            w.originZ + Math.cos(p * 4 + w.phase * 5) * 0.12
          );
          const scale = 0.35 + p * w.maxScale;
          w.sprite.scale.set(scale, scale * 1.15, 1);
          w.mat.opacity = Math.sin(p * Math.PI) * 0.36;
        });

        beans.forEach((b) => {
          const currentAngle = b.baseAngle + t * b.speed * 0.32;
          b.mesh.position.x = Math.cos(currentAngle) * b.radius;
          b.mesh.position.z = Math.sin(currentAngle) * b.radius - 0.5;
          b.mesh.position.y = b.baseY + Math.sin(t * 1.3 + b.bobOffset) * 0.14;
          b.mesh.rotation.x += 0.01;
          b.mesh.rotation.y += 0.012;
        });

        heroGroup.rotation.y += (targetMouseX - heroGroup.rotation.y) * 0.05;
        heroGroup.rotation.x += (targetMouseY - heroGroup.rotation.x) * 0.05;
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('touchmove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      smokeTexture.dispose();
      engravedTex.map.dispose();
      engravedTex.bumpMap.dispose();
      foamTexture.dispose();
      if (audioRef.current) {
        audioRef.current.destroy();
        audioRef.current = null;
      }
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div
      className="relative w-full"
      onPointerDown={handleSceneInteractionStart}
    >
      <div
        ref={mountRef}
        className="w-full h-[380px] sm:h-[460px] lg:h-[540px] relative cursor-grab active:cursor-grabbing"
        aria-label="Interactive 3D Traditional Brass Davara and Tumbler Coffee Pour with Rising Smoke"
      />

      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 px-3 pb-2">
        <span className="px-3.5 py-1.5 rounded-full bg-[#FDF7F4]/90 border border-[#C78E6B]/40 text-[11px] font-medium text-[#4A252E] tracking-wider uppercase shadow-sm">
          Interactive 3D Davara &amp; Tumbler • Drag or move cursor
        </span>

        <button
          type="button"
          onClick={toggleSound}
          aria-label={soundOn ? 'Mute water and coffee pouring sound' : 'Play water and coffee pouring sound'}
          className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide shadow-sm border transition-all cursor-pointer ${
            soundOn
              ? 'bg-[#5C1A28] text-[#FDF7F4] border-[#C78E6B]'
              : 'bg-[#FDF7F4] text-[#5C1A28] border-[#C78E6B]/60 hover:bg-[#F7EAE4]'
          }`}
        >
          {soundOn ? (
            <Volume2 className="w-3.5 h-3.5 text-[#F2C6A0]" />
          ) : (
            <VolumeX className="w-3.5 h-3.5 text-[#C78E6B]" />
          )}
          <span>{soundOn ? 'Pouring Sound On' : 'Play Pouring Sound'}</span>
        </button>
      </div>
    </div>
  );
};

// --- 6. STICKY NAVIGATION BAR ---
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About ISHE', href: '#about' },
    { label: 'Products', href: '#products' },
    { label: 'Our Story', href: '#coffee-experience' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#FDF7F4]/95 backdrop-blur-md shadow-md border-b border-[#C78E6B]/30 py-2.5'
          : 'bg-gradient-to-b from-[#FDF7F4]/90 to-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="focus:outline-none group"
          aria-label="ISHE Home"
        >
          <IsheFullLogo showBadge={true} compact={true} />
        </a>

        <nav className="hidden lg:flex items-center space-x-8" aria-label="Main Navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="relative text-sm font-semibold tracking-wide text-[#5C1A28] hover:text-[#C78E6B] transition-colors py-1 group"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#C78E6B] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="hidden sm:flex items-center gap-3">
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with ISHE on WhatsApp"
            data-contact-type="whatsapp"
            className="w-10 h-10 rounded-full bg-[#5C1A28]/10 hover:bg-[#5C1A28] text-[#5C1A28] hover:text-[#FDF7F4] border border-[#5C1A28]/25 flex items-center justify-center transition-all duration-300 shadow-sm"
          >
            <MessageCircle className="w-5 h-5" />
          </a>
          <a
            href={BUSINESS_CONFIG.telHref}
            aria-label={`Call ISHE at ${BUSINESS_CONFIG.phoneDisplay}`}
            data-contact-type="call"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#5C1A28] to-[#742334] hover:from-[#C78E6B] hover:to-[#A96D4B] text-[#FDF7F4] text-sm font-semibold tracking-wide shadow-md hover:shadow-lg transition-all duration-300"
          >
            <Phone className="w-4 h-4" />
            <span>Call Now</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle Menu"
          aria-expanded={mobileOpen}
          className="lg:hidden p-2.5 rounded-xl bg-[#F7EAE4] border border-[#C78E6B]/40 text-[#5C1A28] hover:bg-[#EAD4CA] transition-colors"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-[#FDF7F4] border-b border-[#C78E6B]/40 shadow-2xl px-6 pt-4 pb-7 space-y-4">
          <nav className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-base font-serif-luxury font-semibold text-[#5C1A28] hover:text-[#C78E6B] py-2 border-b border-[#EAD4CA]/60 flex items-center justify-between"
              >
                <span>{link.label}</span>
                <ChevronRight className="w-4 h-4 text-[#C78E6B]" />
              </a>
            ))}
          </nav>
          <div className="grid grid-cols-2 gap-3 pt-2">
            <a
              href={BUSINESS_CONFIG.telHref}
              onClick={() => setMobileOpen(false)}
              data-contact-type="call"
              className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#5C1A28] text-[#FDF7F4] font-semibold text-sm shadow"
            >
              <Phone className="w-4 h-4" />
              <span>Call Now</span>
            </a>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              data-contact-type="whatsapp"
              className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#C78E6B] text-[#FDF7F4] font-semibold text-sm shadow"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

// --- 7. CINEMATIC HERO SECTION ---
const HeroSection = () => {
  const scrollToSection = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen pt-24 pb-16 flex items-center overflow-hidden bg-gradient-to-br from-[#FDF7F4] via-[#F7EAE4] to-[#EAD4CA]"
    >
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-24 -right-24 w-[520px] h-[520px] rounded-full bg-gradient-to-br from-[#F2C6A0]/45 via-[#C78E6B]/20 to-transparent blur-3xl" />
        <div className="absolute top-1/3 -left-24 w-[420px] h-[420px] rounded-full bg-gradient-to-tr from-[#5C1A28]/10 via-[#EAD4CA]/40 to-transparent blur-3xl" />

        <svg className="absolute inset-0 w-full h-full opacity-35" viewBox="0 0 1440 800" fill="none">
          <path
            d="M -100 620 C 320 460, 680 740, 1540 380"
            stroke="#C78E6B"
            strokeWidth="1.5"
            strokeDasharray="10 6"
          />
          <path
            d="M -100 680 C 380 510, 760 780, 1540 440"
            stroke="#5C1A28"
            strokeWidth="1"
            opacity="0.35"
          />
        </svg>

        <svg
          className="absolute bottom-0 left-0 right-0 w-full h-36 sm:h-48 text-[#5C1A28]/[0.06]"
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
          fill="currentColor"
        >
          <path d="M0,160 C240,80 480,190 720,110 C960,30 1200,150 1440,90 L1440,220 L0,220 Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          <div className="lg:col-span-6 text-center lg:text-left space-y-6">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#FDF7F4]/90 border border-[#C78E6B]/50 shadow-sm">
              <MapPin className="w-3.5 h-3.5 text-[#C78E6B]" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5C1A28]">
                Chikmagalur, Karnataka, India
              </span>
            </div>

            <div className="flex flex-col items-center lg:items-start">
              <div className="mb-3">
                <IsheMonogram className="w-20 h-20 sm:w-24 sm:h-24 drop-shadow-md" />
              </div>
              <h1 className="font-serif-luxury text-6xl sm:text-7xl lg:text-8xl font-bold tracking-wider leading-none">
                <span className="text-[#174B2A]">I</span>
                <span className="bg-gradient-to-b from-[#DFB858] via-[#C99A32] to-[#9A6F1B] bg-clip-text text-transparent">
                  S
                </span>
                <span className="text-[#5A3918]">HE</span>
              </h1>
              <p className="font-serif-luxury text-2xl sm:text-3xl lg:text-4xl text-[#5C1A28] font-medium mt-3 tracking-wide">
                A Legacy in Every Sip
              </p>
            </div>

            <p className="text-base sm:text-lg text-[#4A252E] max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Experience the richness of Chikmagalur, where every sip tells a story. Discover small-batch heritage coffee and pure golden honey crafted with care.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                type="button"
                onClick={() => scrollToSection('#products')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-[#5C1A28] to-[#742334] hover:from-[#43111C] hover:to-[#5C1A28] text-[#FDF7F4] font-semibold text-sm tracking-[0.15em] uppercase shadow-xl hover:shadow-2xl transform hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
              >
                <span>EXPLORE OUR PRODUCTS</span>
                <ArrowRight className="w-4 h-4 text-[#F2C6A0]" />
              </button>

              <a
                href={BUSINESS_CONFIG.telHref}
                aria-label={`Call ISHE at ${BUSINESS_CONFIG.phoneDisplay}`}
                data-contact-type="call"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#FDF7F4]/90 hover:bg-[#FDF7F4] text-[#5C1A28] border-2 border-[#C78E6B] font-semibold text-sm tracking-[0.15em] uppercase shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300"
              >
                <Phone className="w-4 h-4 text-[#C78E6B]" />
                <span>CONTACT US</span>
              </a>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Order or enquire on WhatsApp"
                data-contact-type="whatsapp"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-4 rounded-full bg-gradient-to-r from-[#C78E6B] to-[#A96D4B] hover:from-[#5C1A28] hover:to-[#742334] text-[#FDF7F4] font-semibold text-sm tracking-[0.15em] uppercase shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WHATSAPP</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl bg-gradient-to-b from-[#FDF7F4]/60 to-[#EAD4CA]/40 border border-[#C78E6B]/35 backdrop-blur-sm shadow-2xl p-2 sm:p-4">
              <HeroThreeDCanvas />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- 8. ABOUT ISHE SECTION ---
const AboutSection = () => {
  return (
    <section id="about" className="py-20 sm:py-28 bg-[#FDF7F4] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl bg-gradient-to-br from-[#F7EAE4] via-[#FDF7F4] to-[#EAD4CA] p-6 sm:p-10 border border-[#C78E6B]/40 shadow-xl">
              <div className="flex items-center justify-between border-b border-[#C78E6B]/30 pb-4 mb-6">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#5C1A28]">
                  The Land of Coffee
                </span>
                <span className="text-xs font-serif-luxury italic text-[#A96D4B]">
                  Chikmagalur, Karnataka
                </span>
              </div>

              <div className="space-y-4">
                <div className="transform hover:-translate-y-1 transition-transform duration-500">
                  <IsheCoffeePouchVisual className="w-full" />
                </div>
                <div className="grid grid-cols-2 gap-4 items-center">
                  <div className="transform hover:-translate-y-1 transition-transform duration-500">
                    <IsheHoneyJarVisual className="w-full" />
                  </div>
                  <div className="transform hover:-translate-y-1 transition-transform duration-500 rounded-3xl overflow-hidden border-2 border-[#C78E6B]/55 shadow-xl bg-[#FDF7F4]">
                    <img
                      src={originalBrandCardImg}
                      alt="ISHE Official Brand Identity Card"
                      loading="lazy"
                      className="w-full h-auto object-contain block"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#C78E6B]/30 flex items-center justify-center gap-3">
                <IsheMonogram className="w-9 h-9" />
                <span className="font-serif-luxury text-sm sm:text-base font-semibold text-[#5C1A28]">
                  ISHE — Coffee Roasters &amp; Golden Honey Collection
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#C78E6B]">
              <Sparkles className="w-4 h-4" />
              <span>About ISHE</span>
            </div>

            <h2 className="font-serif-luxury text-4xl sm:text-5xl font-bold text-[#5C1A28] leading-tight">
              A Legacy in Every Sip
            </h2>

            <div className="w-20 h-1 bg-gradient-to-r from-[#C78E6B] to-[#5C1A28] rounded-full" />

            <p className="text-base sm:text-lg text-[#4A252E] leading-relaxed">
              Rooted in the lush, mist-draped hills of <strong className="text-[#5C1A28]">Chikmagalur, Karnataka</strong>, ISHE celebrates India&apos;s treasured coffee heritage alongside the pure golden bounty of nature.
            </p>

            <p className="text-base text-[#4A252E] leading-relaxed">
              At ISHE, coffee is more than a daily ritual—it is an experience to be savoured. From comforting traditional filter coffee and convenient instant coffee to bespoke custom roasting and 100% Arabica black coffee powder, every batch is crafted with devotion to aroma, freshness, and character.
            </p>

            <p className="text-base text-[#4A252E] leading-relaxed">
              Complementing our coffee collection is <strong className="text-[#5C1A28]">ISHE Pure Honey</strong>—golden, natural, and bottled in signature hexagonal glass jars to preserve its delicate floral richness.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3">
              {[
                { title: 'Chikmagalur Heritage', desc: 'Ethically sourced from Karnataka’s famed coffee hills.' },
                { title: 'Artisanal Coffee Range', desc: 'Filter, Instant, Custom Roasts & 100% Arabica.' },
                { title: 'Custom Roasting Craft', desc: 'Roasted around your personal taste and brew style.' },
                { title: 'Pure Golden Honey', desc: '100% natural golden honey collection.' },
              ].map((item) => (
                <div
                  key={item.title}
                  className="p-4 rounded-2xl bg-[#F7EAE4]/80 border border-[#C78E6B]/30 hover:border-[#C78E6B] transition-colors"
                >
                  <h3 className="font-serif-luxury font-bold text-[#5C1A28] text-base">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-[#4A252E] mt-1">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- 9. COMPLETE PRODUCTS SECTION ---
const ProductsSection = () => {
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <section id="products" className="py-20 sm:py-28 bg-gradient-to-b from-[#F7EAE4] via-[#FDF7F4] to-[#F7EAE4] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.25em] text-[#C78E6B]">
            Curated From Chikmagalur
          </span>
          <h2 className="font-serif-luxury text-4xl sm:text-5xl font-bold text-[#5C1A28]">
            Discover Our Collection
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#C78E6B] to-transparent mx-auto" />
          <p className="text-base sm:text-lg text-[#4A252E]">
            Explore five signature creations crafted for discerning coffee lovers and connoisseurs of pure natural honey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRODUCTS.map((product) => (
            <article
              key={product.id}
              className="group relative rounded-3xl bg-[#FDF7F4] border border-[#C78E6B]/40 hover:border-[#C78E6B] shadow-lg hover:shadow-2xl transition-all duration-500 flex flex-col justify-between overflow-hidden"
            >
              <div className="px-6 pt-6 flex items-center justify-between">
                <span className="font-serif-luxury text-sm font-bold text-[#C78E6B] tracking-widest">
                  PRODUCT {product.number}
                </span>
                {product.badge && (
                  <span className="px-3 py-1 rounded-full bg-[#5C1A28] text-[#FDF7F4] text-[10px] font-bold tracking-[0.15em] uppercase shadow-sm">
                    {product.badge}
                  </span>
                )}
              </div>

              <div className="px-6 py-4 flex items-center justify-center min-h-[260px] bg-gradient-to-b from-transparent via-[#F7EAE4]/50 to-transparent">
                <ProductVisual type={product.visualType} />
              </div>

              <div className="p-6 pt-2 flex-1 flex flex-col justify-between space-y-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#A96D4B]">
                    {product.subtitle}
                  </p>
                  <h3 className="font-serif-luxury text-2xl font-bold text-[#5C1A28] mt-1 group-hover:text-[#A96D4B] transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-sm text-[#4A252E] mt-2 leading-relaxed">
                    {product.shortDescription}
                  </p>
                </div>

                <div className="pt-2 space-y-2.5">
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(product)}
                    className="w-full py-3 px-4 rounded-xl bg-[#F7EAE4] hover:bg-[#EAD4CA] text-[#5C1A28] border border-[#C78E6B]/50 font-semibold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Info className="w-4 h-4 text-[#C78E6B]" />
                    <span>View Details</span>
                  </button>

                  <a
                    href={getWhatsAppUrl(product.whatsappText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-contact-type="whatsapp"
                    data-product={product.name}
                    className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#5C1A28] to-[#742334] hover:from-[#C78E6B] hover:to-[#A96D4B] text-[#FDF7F4] font-semibold text-sm shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp Enquiry</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 bg-[#5C1A28]/40 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="bg-[#FDF7F4] border-2 border-[#C78E6B] rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProduct(null)}
              aria-label="Close Product Details"
              className="absolute top-5 right-5 w-10 h-10 rounded-full bg-[#F7EAE4] hover:bg-[#EAD4CA] text-[#5C1A28] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
              <div className="sm:col-span-5 bg-[#F7EAE4] rounded-2xl p-4 border border-[#C78E6B]/30">
                <ProductVisual type={selectedProduct.visualType} />
              </div>

              <div className="sm:col-span-7 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold tracking-widest text-[#C78E6B] uppercase">
                    Product {selectedProduct.number}
                  </span>
                  {selectedProduct.badge && (
                    <span className="px-2.5 py-0.5 rounded-full bg-[#5C1A28] text-[#FDF7F4] text-[10px] font-bold">
                      {selectedProduct.badge}
                    </span>
                  )}
                </div>

                <h3 className="font-serif-luxury text-3xl font-bold text-[#5C1A28]">
                  {selectedProduct.name}
                </h3>

                <p className="text-sm text-[#4A252E] leading-relaxed">
                  {selectedProduct.fullDescription}
                </p>

                <ul className="space-y-2 pt-1">
                  {selectedProduct.highlights.map((pt) => (
                    <li key={pt} className="flex items-start gap-2 text-xs sm:text-sm text-[#5C1A28]">
                      <CheckCircle2 className="w-4 h-4 text-[#C78E6B] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-3 flex flex-col sm:flex-row gap-3">
                  <a
                    href={getWhatsAppUrl(selectedProduct.whatsappText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-contact-type="whatsapp"
                    data-product={selectedProduct.name}
                    className="flex-1 py-3.5 px-5 rounded-xl bg-[#5C1A28] hover:bg-[#742334] text-[#FDF7F4] font-semibold text-sm flex items-center justify-center gap-2 shadow-lg"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Enquire on WhatsApp</span>
                  </a>
                  <a
                    href={BUSINESS_CONFIG.telHref}
                    data-contact-type="call"
                    className="py-3.5 px-5 rounded-xl bg-[#F7EAE4] hover:bg-[#EAD4CA] text-[#5C1A28] border border-[#C78E6B] font-semibold text-sm flex items-center justify-center gap-2"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Call Now</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

// --- 10. SIGNATURE HONEY EXPERIENCE SECTION ---
const HoneyShowcaseSection = () => {
  const honeyMsg =
    'Hello ISHE! I am interested in your Pure Honey. Please share the product details, prices and ordering information.';
  return (
    <section className="py-20 sm:py-28 bg-gradient-to-br from-[#FDF7F4] via-[#FBECE6] to-[#F3DDD4] relative overflow-hidden border-y border-[#C78E6B]/30">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-12 left-12 w-72 h-72 rounded-full bg-[#F2C6A0]/25 blur-3xl" />
        <div className="absolute bottom-12 right-12 w-96 h-96 rounded-full bg-[#C78E6B]/20 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FDF7F4] border border-[#C78E6B]/50 shadow-sm">
              <Droplets className="w-4 h-4 text-[#C78E6B]" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#5C1A28]">
                Signature Honey Collection
              </span>
            </div>

            <h2 className="font-serif-luxury text-4xl sm:text-5xl lg:text-6xl font-bold text-[#5C1A28] leading-tight">
              Nature&apos;s Golden Goodness
            </h2>

            <p className="text-base sm:text-lg text-[#4A252E] leading-relaxed">
              Bottled in our signature faceted hexagonal glass jar, <strong className="text-[#5C1A28]">ISHE Pure Honey</strong> brings warm amber brilliance and delicate floral sweetness straight to your table.
            </p>

            <div className="grid grid-cols-3 gap-4 py-2">
              <div className="p-4 rounded-2xl bg-[#FDF7F4]/90 border border-[#C78E6B]/40 text-center shadow-sm">
                <p className="font-serif-luxury text-xl sm:text-2xl font-bold text-[#C78E6B]">Pure</p>
                <p className="text-xs text-[#4A252E] mt-1">Unadulterated</p>
              </div>
              <div className="p-4 rounded-2xl bg-[#FDF7F4]/90 border border-[#C78E6B]/40 text-center shadow-sm">
                <p className="font-serif-luxury text-xl sm:text-2xl font-bold text-[#5C1A28]">Natural</p>
                <p className="text-xs text-[#4A252E] mt-1">100% Natural</p>
              </div>
              <div className="p-4 rounded-2xl bg-[#FDF7F4]/90 border border-[#C78E6B]/40 text-center shadow-sm">
                <p className="font-serif-luxury text-xl sm:text-2xl font-bold text-[#A96D4B]">Golden</p>
                <p className="text-xs text-[#4A252E] mt-1">Rich Clarity</p>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={getWhatsAppUrl(honeyMsg)}
                target="_blank"
                rel="noopener noreferrer"
                data-contact-type="whatsapp"
                data-product="Pure Honey"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-[#C78E6B] to-[#A96D4B] hover:from-[#5C1A28] hover:to-[#742334] text-[#FDF7F4] font-semibold text-sm tracking-[0.15em] uppercase shadow-xl transition-all duration-300"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Order Pure Honey on WhatsApp</span>
              </a>

              <a
                href={BUSINESS_CONFIG.telHref}
                data-contact-type="call"
                className="inline-flex items-center gap-2.5 px-6 py-4 rounded-full bg-[#FDF7F4] border border-[#C78E6B] text-[#5C1A28] hover:bg-[#EAD4CA] font-semibold text-sm tracking-wider uppercase shadow-sm transition-all duration-300"
              >
                <Phone className="w-4 h-4 text-[#C78E6B]" />
                <span>Call {BUSINESS_CONFIG.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-center">
            <div className="relative p-6 sm:p-10 rounded-[2.5rem] bg-[#FDF7F4]/75 border border-[#C78E6B]/45 shadow-2xl">
              <IsheHoneyJarVisual className="w-64 sm:w-80 mx-auto" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- 11. COFFEE EXPERIENCE SECTION ---
const CoffeeExperienceSection = () => {
  const [activeStep, setActiveStep] = useState(0);

  const journeySteps = [
    {
      step: '01',
      title: 'Chikmagalur Hills',
      desc: 'Sourced from the misty, shade-grown coffee estates of Chikmagalur—widely revered as the cradle of Indian coffee.',
    },
    {
      step: '02',
      title: 'Precision Roasting',
      desc: 'Carefully roasted to unlock delicate aromatics, rich chocolatey depth, and balanced body.',
    },
    {
      step: '03',
      title: 'Freshly Ground & Sealed',
      desc: 'Packed in protective resealable pouches bearing the ISHE emblem to preserve peak aroma.',
    },
    {
      step: '04',
      title: 'Traditional & Modern Brewing',
      desc: 'Equally extraordinary in a traditional brass South Indian filter, pour-over, or French press.',
    },
  ];

  return (
    <section id="coffee-experience" className="py-20 sm:py-28 bg-[#FDF7F4] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#C78E6B]">
            The Craft of ISHE
          </span>
          <h2 className="font-serif-luxury text-4xl sm:text-5xl font-bold text-[#5C1A28]">
            From Chikmagalur to Your Cup
          </h2>
          <p className="text-base sm:text-lg text-[#4A252E]">
            Every pouch of ISHE coffee carries the spirit of Karnataka&apos;s highlands and our dedication to timeless coffee craftsmanship.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-gradient-to-b from-[#F7EAE4] to-[#EAD4CA] p-6 sm:p-8 border border-[#C78E6B]/40 shadow-xl text-center">
              <IsheCoffeePouchVisual className="w-full max-w-md mx-auto" />
              <p className="mt-4 font-serif-luxury italic text-sm text-[#5C1A28]">
                &ldquo;Sourced from Chikmagalur — The Land of Coffee&rdquo;
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {journeySteps.map((item, idx) => {
              const isActive = activeStep === idx;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`w-full text-left p-6 rounded-2xl border transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-[#F7EAE4] to-[#FDF7F4] border-[#C78E6B] shadow-lg'
                      : 'bg-[#FDF7F4] border-[#EAD4CA] hover:border-[#C78E6B]/60'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <span
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-serif-luxury font-bold text-sm shrink-0 ${
                        isActive
                          ? 'bg-[#5C1A28] text-[#FDF7F4]'
                          : 'bg-[#F7EAE4] text-[#C78E6B] border border-[#C78E6B]/40'
                      }`}
                    >
                      {item.step}
                    </span>
                    <div>
                      <h3 className="font-serif-luxury text-xl font-bold text-[#5C1A28]">{item.title}</h3>
                      <p className="text-sm sm:text-base text-[#4A252E] mt-1.5 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

// --- 12. WHY ISHE SECTION ---
const WhyIsheSection = () => {
  const pillars = [
    {
      icon: MapPin,
      title: 'Chikmagalur Origin',
      desc: 'Authentic roots in Chikmagalur, Karnataka—celebrated across India for high-grown shade coffee.',
    },
    {
      icon: Coffee,
      title: 'Premium Coffee Collection',
      desc: 'Thoughtfully curated range spanning traditional filter coffee and convenient instant blends.',
    },
    {
      icon: Flame,
      title: 'Custom Roasting',
      desc: 'Personalized roast profiles tailored to match your preferred strength, aroma, and brewing style.',
    },
    {
      icon: Award,
      title: '100% Arabica Black Coffee',
      desc: 'Pure Arabica character crafted for smooth clarity, delicate aroma, and refined black coffee enjoyment.',
    },
    {
      icon: Droplets,
      title: 'Pure Honey Collection',
      desc: 'Golden, 100% natural honey presented in signature glass jars with timeless elegance.',
    },
  ];

  return (
    <section className="py-20 sm:py-28 bg-gradient-to-b from-[#F7EAE4] to-[#FDF7F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#C78E6B]">
            Our Promise of Quality
          </span>
          <h2 className="font-serif-luxury text-4xl sm:text-5xl font-bold text-[#5C1A28]">
            Discover the ISHE Difference
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#C78E6B] to-transparent mx-auto" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {pillars.map((pillar) => {
            const IconComponent = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="p-6 rounded-3xl bg-[#FDF7F4] border border-[#C78E6B]/35 hover:border-[#C78E6B] shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#5C1A28] to-[#742334] text-[#F2C6A0] flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif-luxury text-xl font-bold text-[#5C1A28] mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#4A252E] leading-relaxed">{pillar.desc}</p>
                </div>
                <div className="mt-6 h-1 w-10 bg-[#C78E6B]/60 rounded-full group-hover:w-full transition-all duration-500" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// --- 13. BRAND GALLERY SECTION ---
const GallerySection = () => {
  const [lightboxItem, setLightboxItem] = useState(null);

  const galleryItems = [
    {
      id: 'emblem-circle',
      title: 'Official ISHE Circular Emblem',
      caption: 'Green & golden monogram uniting coffee beans with timeless typography.',
      render: () => (
        <div className="p-6 flex items-center justify-center bg-gradient-to-br from-[#FDF7F4] to-[#EAD4CA] h-full w-full">
          <img
            src={originalLogoCircleImg}
            alt="ISHE Official Circular Emblem"
            loading="lazy"
            className="max-h-64 w-auto object-contain rounded-full border-2 border-[#C78E6B] shadow-md"
          />
        </div>
      ),
    },
    {
      id: 'honey-jar',
      title: 'ISHE Pure Golden Honey',
      caption: '100% Natural Golden Honey in our signature hexagonal glass jar.',
      render: () => (
        <div className="p-5 flex items-center justify-center bg-gradient-to-b from-[#FBECE6] to-[#EAD4CA] h-full w-full">
          <img
            src={originalHoneyJarImg}
            alt="ISHE Pure Natural Golden Honey Jar"
            loading="lazy"
            className="max-h-64 w-auto object-contain rounded-2xl shadow-md"
          />
        </div>
      ),
    },
    {
      id: 'coffee-pouch',
      title: 'ISHE Chikmagalur Coffee Packaging',
      caption: 'Ethically sourced whole bean & freshly ground coffee pouches.',
      render: () => (
        <div className="p-5 flex items-center justify-center bg-gradient-to-b from-[#F7EAE4] to-[#EAD4CA] h-full w-full">
          <img
            src={originalCoffeePouchImg}
            alt="ISHE Whole Bean Coffee Kraft Pouch Front and Back"
            loading="lazy"
            className="max-h-64 w-auto object-contain rounded-2xl shadow-md"
          />
        </div>
      ),
    },
    {
      id: 'brand-card',
      title: 'ISHE Official Brand Identity Card',
      caption: 'Chikmagalur heritage credentials, GSTIN & FSSAI certified quality.',
      render: () => (
        <div className="p-5 flex items-center justify-center bg-gradient-to-br from-[#FDF7F4] via-[#F7EAE4] to-[#EAD4CA] h-full w-full">
          <img
            src={originalBrandCardImg}
            alt="ISHE Official Brand Card with Chikmagalur Address, Phone, GSTIN & FSSAI"
            loading="lazy"
            className="max-h-64 w-auto object-contain rounded-2xl shadow-md"
          />
        </div>
      ),
    },
    {
      id: 'logo-portrait',
      title: 'ISHE Heritage Crest & Wordmark',
      caption: 'A Legacy in Every Sip — Official ISHE brand presentation.',
      render: () => (
        <div className="p-5 flex items-center justify-center bg-gradient-to-b from-[#FDF7F4] to-[#F7EAE4] h-full w-full">
          <img
            src={originalLogoPortraitImg}
            alt="ISHE Official Brand Portrait Logo"
            loading="lazy"
            className="max-h-64 w-auto object-contain rounded-2xl shadow-md"
          />
        </div>
      ),
    },
    {
      id: 'monogram-seal',
      title: 'ISHE Twin-Bean Monogram',
      caption: 'Signature emerald and gold coffee-bean crest.',
      render: () => (
        <div className="p-5 flex items-center justify-center bg-gradient-to-b from-[#F7EAE4] to-[#EAD4CA] h-full w-full">
          <img
            src={originalMonogramImg}
            alt="ISHE Signature Green and Gold Coffee Bean Monogram"
            loading="lazy"
            className="max-h-64 w-auto object-contain rounded-2xl border-2 border-[#C78E6B] shadow-md"
          />
        </div>
      ),
    },
  ];

  return (
    <section id="gallery" className="py-20 sm:py-28 bg-[#FDF7F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#C78E6B]">
            Visual Showcase
          </span>
          <h2 className="font-serif-luxury text-4xl sm:text-5xl font-bold text-[#5C1A28]">
            The World of ISHE
          </h2>
          <p className="text-base sm:text-lg text-[#4A252E]">
            A closer look at our official emblems, Chikmagalur coffee packaging, and golden honey collection.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setLightboxItem(item)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && setLightboxItem(item)}
              className="group relative rounded-3xl overflow-hidden border border-[#C78E6B]/40 bg-[#F7EAE4] shadow-md hover:shadow-2xl transition-all duration-500 cursor-pointer flex flex-col justify-between min-h-[320px]"
            >
              <div className="flex-1 flex items-center justify-center group-hover:scale-[1.03] transition-transform duration-500">
                {item.render()}
              </div>

              <div className="p-5 bg-[#FDF7F4]/95 border-t border-[#C78E6B]/30 flex items-center justify-between">
                <div>
                  <h3 className="font-serif-luxury font-bold text-[#5C1A28] text-base">{item.title}</h3>
                  <p className="text-xs text-[#4A252E] mt-0.5">{item.caption}</p>
                </div>
                <span className="w-9 h-9 rounded-full bg-[#F7EAE4] text-[#5C1A28] flex items-center justify-center shrink-0 group-hover:bg-[#C78E6B] group-hover:text-[#FDF7F4] transition-colors">
                  <Maximize2 className="w-4 h-4" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-[#5C1A28]/50 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="bg-[#FDF7F4] border-2 border-[#C78E6B] rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close Lightbox"
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#F7EAE4] text-[#5C1A28] flex items-center justify-center hover:bg-[#EAD4CA] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="min-h-[300px] flex items-center justify-center rounded-2xl overflow-hidden mb-5">
              {lightboxItem.render()}
            </div>
            <h3 className="font-serif-luxury text-2xl font-bold text-[#5C1A28]">{lightboxItem.title}</h3>
            <p className="text-sm text-[#4A252E] mt-1">{lightboxItem.caption}</p>
          </div>
        </div>
      )}
    </section>
  );
};

// --- 14. CONTACT & SOCIAL MEDIA SECTION ---
const ContactSection = () => {
  return (
    <section
      id="contact"
      className="py-20 sm:py-28 bg-gradient-to-br from-[#F7EAE4] via-[#FDF7F4] to-[#EAD4CA] relative border-t border-[#C78E6B]/30"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2.5rem] bg-[#FDF7F4] border-2 border-[#C78E6B]/50 shadow-2xl p-8 sm:p-12 lg:p-16 relative overflow-hidden">
          <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full border border-[#C78E6B]/25 pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full border border-[#5C1A28]/15 pointer-events-none" />

          <div className="text-center max-w-2xl mx-auto space-y-4">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#C78E6B]">
              Connect With ISHE
            </span>
            <h2 className="font-serif-luxury text-4xl sm:text-5xl font-bold text-[#5C1A28]">
              Begin Your ISHE Experience
            </h2>
            <p className="text-base sm:text-lg text-[#4A252E]">
              Reach out directly via phone or WhatsApp to request our product catalogue, pricing, or custom roasting consultations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
            {/* A. Direct Call Card */}
            <div className="p-8 rounded-3xl bg-gradient-to-br from-[#F7EAE4] to-[#FDF7F4] border border-[#C78E6B]/45 flex flex-col justify-between space-y-6 shadow-md">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-[#5C1A28] text-[#F2C6A0] flex items-center justify-center">
                  <Phone className="w-6 h-6" />
                </div>
                <h3 className="font-serif-luxury text-2xl font-bold text-[#5C1A28]">Direct Phone Call</h3>
                <p className="text-sm text-[#4A252E]">
                  Speak directly with our team in Chikmagalur for orders, bulk inquiries, and roasting preferences.
                </p>
                <a
                  href={BUSINESS_CONFIG.telHref}
                  data-contact-type="call"
                  className="inline-block font-serif-luxury text-2xl sm:text-3xl font-bold text-[#5C1A28] hover:text-[#C78E6B] transition-colors pt-1"
                >
                  {BUSINESS_CONFIG.phoneDisplay}
                </a>
              </div>

              <a
                href={BUSINESS_CONFIG.telHref}
                data-contact-type="call"
                className="w-full py-4 px-6 rounded-2xl bg-[#5C1A28] hover:bg-[#742334] text-[#FDF7F4] font-semibold text-sm tracking-wider uppercase flex items-center justify-center gap-3 shadow-lg transition-all"
              >
                <Phone className="w-4 h-4" />
                <span>Call Now ({BUSINESS_CONFIG.phoneDisplay})</span>
              </a>
            </div>

            {/* B. Direct WhatsApp Card */}
            <div className="p-8 rounded-3xl bg-gradient-to-br from-[#F7EAE4] to-[#FDF7F4] border border-[#C78E6B]/45 flex flex-col justify-between space-y-6 shadow-md">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-[#C78E6B] text-[#FDF7F4] flex items-center justify-center">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <h3 className="font-serif-luxury text-2xl font-bold text-[#5C1A28]">WhatsApp Catalogue &amp; Orders</h3>
                <p className="text-sm text-[#4A252E]">
                  Message us instantly on WhatsApp with a prefilled enquiry to receive our latest catalogue and prices.
                </p>
                <a
                  href={BUSINESS_CONFIG.telHref}
                  data-contact-type="call"
                  className="inline-block font-serif-luxury text-xl sm:text-2xl font-bold text-[#A96D4B] hover:text-[#5C1A28] transition-colors pt-1"
                >
                  {BUSINESS_CONFIG.phoneDisplay}
                </a>
              </div>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                data-contact-type="whatsapp"
                className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-[#C78E6B] to-[#A96D4B] hover:from-[#5C1A28] hover:to-[#742334] text-[#FDF7F4] font-semibold text-sm tracking-wider uppercase flex items-center justify-center gap-3 shadow-lg transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="mt-10 pt-8 border-t border-[#C78E6B]/30 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-sm text-[#4A252E]">
              <MapPin className="w-5 h-5 text-[#5C1A28] shrink-0" />
              <span>{BUSINESS_CONFIG.address}</span>
            </div>

            <a
              href={BUSINESS_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#F7EAE4] hover:bg-[#EAD4CA] border border-[#C78E6B]/50 text-[#5C1A28] font-semibold text-sm transition-colors"
            >
              <Instagram className="w-4 h-4 text-[#C78E6B]" />
              <span>Follow @{BUSINESS_CONFIG.instagramHandle}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- 15. FOOTER WITH OFFICIAL CREDENTIALS ---
const Footer = () => {
  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#F7EAE4] border-t-2 border-[#C78E6B]/40 text-[#5C1A28] pt-16 pb-24 sm:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#C78E6B]/30">
          <div className="lg:col-span-4 space-y-4">
            <IsheFullLogo showBadge={true} compact={true} />
            <p className="text-sm text-[#4A252E] leading-relaxed max-w-sm">
              Premium Chikmagalur coffee and golden honey crafted with heritage, care, and authenticity. A Legacy in Every Sip.
            </p>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#5C1A28]">
              <MapPin className="w-4 h-4 text-[#C78E6B]" />
              <span>Origin: {BUSINESS_CONFIG.origin}</span>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-serif-luxury text-lg font-bold text-[#5C1A28]">Our Collection</h4>
            <ul className="space-y-2 text-sm text-[#4A252E]">
              {PRODUCTS.map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => scrollTo('#products')}
                    className="hover:text-[#C78E6B] transition-colors text-left cursor-pointer"
                  >
                    {p.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-serif-luxury text-lg font-bold text-[#5C1A28]">Direct Contact</h4>
            <div className="space-y-2.5 text-sm">
              <a
                href={BUSINESS_CONFIG.telHref}
                data-contact-type="call"
                className="flex items-center gap-2 font-bold text-[#5C1A28] hover:text-[#C78E6B]"
              >
                <Phone className="w-4 h-4 text-[#C78E6B]" />
                <span>{BUSINESS_CONFIG.phoneDisplay}</span>
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                data-contact-type="whatsapp"
                className="flex items-center gap-2 font-semibold text-[#5C1A28] hover:text-[#C78E6B]"
              >
                <MessageCircle className="w-4 h-4 text-[#C78E6B]" />
                <span>WhatsApp Enquiry</span>
              </a>
              <a
                href={BUSINESS_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[#4A252E] hover:text-[#C78E6B]"
              >
                <Instagram className="w-4 h-4 text-[#C78E6B]" />
                <span>@{BUSINESS_CONFIG.instagramHandle}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-serif-luxury text-lg font-bold text-[#5C1A28]">Credentials</h4>
            <div className="space-y-2 text-xs text-[#4A252E] bg-[#FDF7F4] p-4 rounded-2xl border border-[#C78E6B]/35">
              <div>
                <span className="font-bold text-[#5C1A28] block">GSTIN</span>
                <span className="font-mono">{BUSINESS_CONFIG.gstin}</span>
              </div>
              <div className="pt-1 border-t border-[#EAD4CA]">
                <span className="font-bold text-[#5C1A28] block">FSSAI License</span>
                <span className="font-mono">{BUSINESS_CONFIG.fssai}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#4A252E]">
          <p>
            &copy; {new Date().getFullYear()} {BUSINESS_CONFIG.brandName} &mdash; {BUSINESS_CONFIG.tagline}. All rights reserved.
          </p>
          <p>Chikmagalur, Karnataka, India</p>
        </div>
      </div>
    </footer>
  );
};

// --- 16. FLOATING WHATSAPP & MOBILE CONTACT BAR ---
const FloatingContactControls = () => (
  <>
    <div className="hidden sm:flex fixed bottom-6 right-6 z-40 flex-col gap-3">
      <a
        href={BUSINESS_CONFIG.telHref}
        aria-label={`Call ISHE Now at ${BUSINESS_CONFIG.phoneDisplay}`}
        data-contact-type="call"
        className="w-13 h-13 p-3.5 rounded-full bg-[#5C1A28] hover:bg-[#742334] text-[#FDF7F4] shadow-xl hover:scale-105 transition-all flex items-center justify-center border border-[#C78E6B]/50"
        title={`Call ${BUSINESS_CONFIG.phoneDisplay}`}
      >
        <Phone className="w-6 h-6" />
      </a>
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        data-contact-type="whatsapp"
        className="w-13 h-13 p-3.5 rounded-full bg-gradient-to-r from-[#C78E6B] to-[#A96D4B] hover:from-[#5C1A28] hover:to-[#742334] text-[#FDF7F4] shadow-xl hover:scale-105 transition-all flex items-center justify-center border border-[#FDF7F4]/60"
        title="WhatsApp Enquiry"
      >
        <MessageCircle className="w-6 h-6" />
      </a>
    </div>

    <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FDF7F4]/95 backdrop-blur-md border-t border-[#C78E6B]/40 px-4 py-2.5 grid grid-cols-2 gap-3 shadow-2xl">
      <a
        href={BUSINESS_CONFIG.telHref}
        data-contact-type="call"
        className="py-2.5 px-4 rounded-xl bg-[#5C1A28] text-[#FDF7F4] font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow"
      >
        <Phone className="w-4 h-4" />
        <span>Call Now</span>
      </a>
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        data-contact-type="whatsapp"
        className="py-2.5 px-4 rounded-xl bg-[#C78E6B] text-[#FDF7F4] font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow"
      >
        <MessageCircle className="w-4 h-4" />
        <span>WhatsApp</span>
      </a>
    </div>
  </>
);

// --- 17. MAIN APPLICATION COMPONENT ---
export default function App() {
  useEffect(() => {
    document.title = 'ISHE – A Legacy in Every Sip | Chikmagalur Coffee & Pure Honey';
  }, []);

  return (
    <div className="min-h-screen bg-[#FDF7F4] text-[#5C1A28] selection:bg-[#C78E6B]/30 selection:text-[#5C1A28] antialiased">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ProductsSection />
        <HoneyShowcaseSection />
        <CoffeeExperienceSection />
        <WhyIsheSection />
        <GallerySection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingContactControls />
    </div>
  );
}
