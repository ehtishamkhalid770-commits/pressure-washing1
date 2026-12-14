import { useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useVelocity,
  useSpring,
  AnimatePresence,
} from 'motion/react';
import { ArrowRight, ChevronDown, X } from 'lucide-react';
import { BRAND_ASSETS, HERO_HOTSPOTS } from '../data/washData';
import { HydroCanvas } from './HydroCanvas';

interface HeroSectionProps {
  onBuildWash: () => void;
}

const MARQUEE_ITEMS = [
  '3,200 PSI Calibrated Rinse',
  'pH-Neutral Snow Foam',
  '000 PPM Deionized Water',
  'SiO2 Ceramic Hydro-Seal',
  'Mobile Rig & Express Bay',
  'Zero Brush Swirls',
];

export function HeroSection({ onBuildWash }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const [activeHotspotId, setActiveHotspotId] = useState<string>('nozzle');
  const [imgError, setImgError] = useState(false);

  const { scrollYProgress, scrollY } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    mass: 0.4,
  });

  // Cinema stage scroll-scrubbed depth & tuck transforms (compositor-only)
  const stageScale = useTransform(smoothProgress, [0, 0.85], [1, 0.93]);
  const stageY = useTransform(smoothProgress, [0, 1], ['0%', '6%']);
  const imageScale = useTransform(smoothProgress, [0, 1], [1.02, 1.18]);
  const imageY = useTransform(smoothProgress, [0, 1], ['0%', '12%']);
  const headlineY = useTransform(smoothProgress, [0, 0.85], ['0%', '-18%']);
  const headlineOpacity = useTransform(smoothProgress, [0, 0.72], [1, 0.15]);
  const crestX = useTransform(smoothProgress, [0, 0.8], [0, -34]);
  const crestRotate = useTransform(smoothProgress, [0, 0.8], [0, -4]);
  const hotspotsOpacity = useTransform(smoothProgress, [0, 0.45], [1, 0]);
  const hotspotsScale = useTransform(smoothProgress, [0, 0.45], [1, 0.92]);

  // Kinetic marquee reacts directly to scroll direction & velocity
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 40, stiffness: 300 });
  const marqueeSkew = useTransform(smoothVelocity, [-1600, 0, 1600], [-8, 0, 8]);
  const marqueeShiftX = useTransform(smoothProgress, [0, 1], ['0%', '-12%']);

  const activeHotspot = HERO_HOTSPOTS.find((h) => h.id === activeHotspotId) ?? null;

  return (
    <section id="top" ref={heroRef} className="relative overflow-hidden bg-[#061322] text-white">
      {/* Main Full-Bleed Automotive Stage with Scroll-Tuck Cinema Motion */}
      <motion.div
        style={{ scale: stageScale, y: stageY }}
        className="relative min-h-[92vh] w-full origin-top overflow-hidden pt-24 pb-16 will-change-transform lg:min-h-[95vh] lg:pt-28 lg:pb-20"
      >
        {/* Background Commercial Photography with Parallax Zoom */}
        <motion.div
          style={{ scale: imageScale, y: imageY }}
          className="absolute inset-0 z-0 origin-center will-change-transform"
        >
          {!imgError ? (
            <img
              src={BRAND_ASSETS.heroWash}
              alt="Midnight blue sports coupe blasted with high-pressure snow foam and pressurized water in a spotless detailing bay"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover object-[66%_center] lg:object-center"
            />
          ) : (
            <div className="h-full w-full bg-gradient-to-br from-[#061322] via-[#0B223C] to-[#0E395E]" />
          )}

          {/* Measured directional contrast scrims */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#061322]/94 via-[#061322]/68 to-[#061322]/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#061322] via-transparent to-[#061322]/45" />
        </motion.div>

        {/* Live 60fps Canvas Pressurized Water Droplet Layer */}
        <HydroCanvas className="z-10 opacity-90" />

        {/* Interactive Vehicle Hotspots (fade cleanly as user scrolls out of hero) */}
        <motion.div
          style={{ opacity: hotspotsOpacity, scale: hotspotsScale }}
          className="pointer-events-none absolute inset-0 z-20 hidden lg:block"
        >
          {HERO_HOTSPOTS.map((spot) => {
            const isSelected = activeHotspotId === spot.id;
            return (
              <div
                key={spot.id}
                style={{ left: `${spot.xPercent}%`, top: `${spot.yPercent}%` }}
                className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2"
              >
                <button
                  type="button"
                  onClick={() => setActiveHotspotId(isSelected ? '' : spot.id)}
                  aria-label={`Inspect ${spot.title}`}
                  aria-expanded={isSelected}
                  className={`group flex h-10 w-10 items-center justify-center rounded-full border transition-transform duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7EE2FF] ${
                    isSelected
                      ? 'scale-110 border-[#7EE2FF] bg-[#00AEEF] text-[#061322] shadow-[0_0_24px_rgba(0,174,239,0.55)]'
                      : 'border-white/60 bg-[#061322]/75 text-white hover:scale-105 hover:border-[#7EE2FF]'
                  }`}
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-current" />
                </button>
              </div>
            );
          })}

          <AnimatePresence mode="wait">
            {activeHotspot && (
              <motion.div
                key={activeHotspot.id}
                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.96 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="pointer-events-auto absolute right-8 bottom-12 w-80 rounded-xl border border-white/15 bg-[#07192D]/92 p-4 shadow-2xl backdrop-blur-md"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono-num text-xs font-medium text-[#7EE2FF]">
                      {activeHotspot.spec}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold tracking-wide text-white">
                      {activeHotspot.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveHotspotId('')}
                    aria-label="Close inspection detail"
                    className="rounded-md p-1 text-[#9BB4CC] transition-colors hover:bg-white/10 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#C6D9EC]">
                  {activeHotspot.detail}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Hero Foreground Editorial Copy & Brand Crest */}
        <motion.div
          style={{ y: headlineY, opacity: headlineOpacity }}
          className="relative z-20 mx-auto flex min-h-[72vh] max-w-7xl flex-col justify-center px-4 will-change-transform sm:px-6 lg:px-8"
        >
          <div className="max-w-xl">
            <motion.div
              style={{ x: crestX }}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="mb-6 inline-flex items-center gap-4"
            >
              <motion.div
                style={{ rotate: crestRotate }}
                className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white p-1.5 shadow-[0_14px_34px_rgba(0,0,0,0.38)] sm:h-24 sm:w-24"
              >
                <img
                  src={BRAND_ASSETS.logo}
                  alt="Linebacker Pressure Washing official mascot logo"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain"
                />
              </motion.div>
              <div className="space-y-1 text-left">
                <p className="font-display text-2xl font-extrabold tracking-tight text-white uppercase sm:text-3xl">
                  Linebacker Pressure Washing
                </p>
                <p className="text-sm text-[#A8C2DB]">
                  Touchless Car Wash · Mobile Detailing · Ceramic Defense
                </p>
              </div>
            </motion.div>

            {/* Primary Display Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[clamp(3rem,5.8vw,4.75rem)] leading-[0.95] font-extrabold tracking-tight text-white uppercase"
            >
              Hit grime like a{' '}
              <span className="text-[#00AEEF]">linebacker.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 max-w-lg text-base leading-relaxed text-[#D0E2F2] sm:text-lg"
            >
              Calibrated 3,200 PSI fan jets, thick pH-neutral snow foam, and 000 PPM spot-free
              deionized rinses that strip road film without ever swirling your clearcoat.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center gap-5"
            >
              <button
                type="button"
                onClick={onBuildWash}
                className="inline-flex h-12 items-center gap-2.5 whitespace-nowrap rounded-lg bg-[#00AEEF] px-6 py-3 text-sm font-bold text-[#061322] transition-all duration-150 hover:bg-[#38C4FA] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7EE2FF]"
              >
                <span>Build Your Wash</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href="#results"
                className="inline-flex h-12 items-center gap-2 whitespace-nowrap text-sm font-semibold text-[#D0E2F2] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00AEEF]"
              >
                <span>Inspect Before &amp; After</span>
                <ChevronDown className="h-4 w-4" />
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.34 }}
              className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/12 pt-5 text-xs text-[#9BB4CC]"
            >
              <span className="font-mono-num text-[#7EE2FF]">3,200 PSI</span>
              <span aria-hidden="true">·</span>
              <span>Express Bay &amp; Driveway Mobile Rig</span>
              <span aria-hidden="true">·</span>
              <span>Open Daily 7:30 AM – 7:00 PM</span>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll-Velocity & Scroll-Position Reactive Kinetic Ticker Band */}
      <div className="relative z-20 overflow-hidden border-y border-white/12 bg-[#0B2038] py-4">
        <motion.div
          style={{ skewX: marqueeSkew, x: marqueeShiftX }}
          className="flex w-max will-change-transform"
        >
          <div className="animate-lb-marquee flex shrink-0 items-center gap-8 pr-8">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <div key={`m1-${idx}`} className="flex items-center gap-8 whitespace-nowrap">
                <span className="font-display text-xl font-bold tracking-wide text-white uppercase">
                  {item}
                </span>
                <span aria-hidden="true" className="text-sm text-[#00AEEF]">
                  /
                </span>
              </div>
            ))}
          </div>
          <div
            aria-hidden="true"
            className="animate-lb-marquee flex shrink-0 items-center gap-8 pr-8"
          >
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <div key={`m2-${idx}`} className="flex items-center gap-8 whitespace-nowrap">
                <span className="font-display text-xl font-bold tracking-wide text-white uppercase">
                  {item}
                </span>
                <span className="text-sm text-[#00AEEF]">/</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
