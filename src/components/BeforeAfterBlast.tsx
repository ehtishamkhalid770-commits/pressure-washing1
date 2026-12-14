import { useCallback, useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValueEvent,
} from 'motion/react';
import { MoveHorizontal } from 'lucide-react';
import { BRAND_ASSETS, TESTIMONIALS } from '../data/washData';

export function BeforeAfterBlast() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [splitPercent, setSplitPercent] = useState(78);
  const [userControlled, setUserControlled] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [imgError, setImgError] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'center center'],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    mass: 0.4,
  });

  // Subtle 3D perspective lift as the comparison showcase scrolls into view
  const stageScale = useTransform(smoothScroll, [0, 1], [0.92, 1]);
  const stageY = useTransform(smoothScroll, [0, 1], [44, 0]);
  const stageOpacity = useTransform(smoothScroll, [0, 0.45], [0.35, 1]);

  // Automatically sweep the pressurized water curtain across the SUV as user scrolls in
  // (yields immediately if the user drags or clicks a preset!)
  useMotionValueEvent(smoothScroll, 'change', (latest) => {
    if (userControlled || dragging) return;
    // Sweeps smoothly from 82% dirty down to 22% cleaned across the scroll entry
    const swept = 82 - latest * 60;
    setSplitPercent(Math.max(14, Math.min(86, swept)));
  });

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(8, Math.min(92, raw));
    setSplitPercent(clamped);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setUserControlled(true);
    setDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragging) {
      e.currentTarget.releasePointerCapture(e.pointerId);
      setDragging(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setUserControlled(true);
      setSplitPercent((p) => Math.max(8, p - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setUserControlled(true);
      setSplitPercent((p) => Math.min(92, p + 5));
    }
  };

  return (
    <section
      id="results"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#061322] py-20 text-white sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#7EE2FF]">
              Interactive Pressure Comparison
            </p>
            <h2 className="mt-2 font-display text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.02] font-extrabold tracking-tight text-white uppercase">
              Watch the water curtain blast road film off.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#A8C2DB]">
              Scroll to sweep the pressurized rinse across the SUV—or grab the nozzle handle to
              inspect before and after at any spot.
            </p>
          </div>

          {/* Quick Jump Segmented Controls */}
          <div
            role="group"
            aria-label="Quick comparison presets"
            className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-white/8 p-1"
          >
            {[
              { label: 'Before', value: 84 },
              { label: '50 / 50 Split', value: 50 },
              { label: 'After Blitz', value: 14 },
            ].map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => {
                  setUserControlled(true);
                  setSplitPercent(preset.value);
                }}
                className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                  Math.abs(splitPercent - preset.value) < 6
                    ? 'bg-[#00AEEF] text-[#061322]'
                    : 'text-[#C6D9EC] hover:text-white'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Scroll-Driven Scale & Water-Wipe Stage */}
        <motion.div
          style={{ scale: stageScale, y: stageY, opacity: stageOpacity }}
          className="mt-10 origin-center will-change-transform"
        >
          <div
            ref={containerRef}
            role="slider"
            tabIndex={0}
            aria-label="Before and after car pressure wash comparison slider"
            aria-valuemin={8}
            aria-valuemax={92}
            aria-valuenow={Math.round(splitPercent)}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onKeyDown={handleKeyDown}
            className="relative aspect-[16/9] w-full cursor-ew-resize select-none overflow-hidden rounded-2xl border border-white/15 bg-[#0B2038] touch-pan-y focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00AEEF]"
          >
            {/* Base Layer: AFTER (Spotless Mirror Ceramic Gloss) */}
            {!imgError ? (
              <img
                src={BRAND_ASSETS.ceramicGloss}
                alt="Spotless deep-blue SUV after Linebacker Pressure Washing and ceramic coating"
                referrerPolicy="no-referrer"
                draggable={false}
                onError={() => setImgError(true)}
                className="pointer-events-none h-full w-full object-cover"
              />
            ) : (
              <div className="h-full w-full bg-gradient-to-br from-[#0B223C] to-[#005B8E]" />
            )}

            {/* Clipped Layer: BEFORE */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
            >
              {!imgError && (
                <img
                  src={BRAND_ASSETS.ceramicGloss}
                  alt="Deep-blue SUV coated in dulling highway grime and mud before washing"
                  referrerPolicy="no-referrer"
                  draggable={false}
                  className="h-full w-full object-cover [filter:saturate(0.32)_contrast(0.86)_brightness(0.76)_sepia(0.24)]"
                />
              )}
              <div className="lb-grime-patina absolute inset-0" />
            </div>

            {/* Clean Corner Captions */}
            <div className="pointer-events-none absolute top-4 left-4 z-10 rounded-md bg-[#061322]/78 px-3 py-1.5 text-xs font-semibold text-[#D0E2F2] backdrop-blur-sm">
              Before · Road Film &amp; Winter Mud
            </div>
            <div className="pointer-events-none absolute top-4 right-4 z-10 rounded-md bg-[#061322]/78 px-3 py-1.5 text-xs font-semibold text-[#7EE2FF] backdrop-blur-sm">
              After · 3,200 PSI Blitz + Ceramic Seal
            </div>

            {/* Animated Pressurized Water Curtain Divider */}
            <div
              className="pointer-events-none absolute inset-y-0 z-20 w-1 -translate-x-1/2"
              style={{ left: `${splitPercent}%` }}
            >
              <div className="lb-pressure-curtain h-full w-full shadow-[0_0_24px_rgba(0,174,239,0.9)]" />
              <div
                className={`absolute top-1/2 left-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#00AEEF] text-[#061322] shadow-[0_6px_28px_rgba(0,174,239,0.65)] transition-transform duration-150 ${
                  dragging ? 'scale-110' : 'scale-100'
                }`}
              >
                <MoveHorizontal className="h-5 w-5" />
              </div>
            </div>
          </div>

          <p className="mt-3 flex items-center justify-between text-xs text-[#9BB4CC]">
            <span>
              {userControlled
                ? 'Manual inspection active · Drag or use Left / Right keys'
                : 'Scroll-synced pressure sweep active · Drag handle anytime'}
            </span>
            <span className="font-mono-num text-[#7EE2FF]">
              {Math.round(100 - splitPercent)}% Cleaned
            </span>
          </p>
        </motion.div>

        {/* Adjacent Client Proof & Attributable Testimonials */}
        <div className="mt-16 border-t border-white/10 pt-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end"
          >
            <h3 className="font-display text-3xl font-extrabold tracking-tight text-white uppercase">
              Verified local finishes
            </h3>
            <p className="text-sm text-[#9BB4CC]">
              Real drivers, fleets, and performance owners across the metro area
            </p>
          </motion.div>

          <div className="grid gap-6 lg:grid-cols-3">
            {TESTIMONIALS.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 32, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#0B2038] p-6"
              >
                <div>
                  <p className="font-mono-num text-xs text-[#7EE2FF]">{item.outcome}</p>
                  <p className="mt-4 text-sm leading-relaxed text-[#D8E7F5]">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 border-t border-white/10 pt-4">
                  <p className="text-sm font-semibold text-white">{item.name}</p>
                  <p className="mt-0.5 text-xs text-[#9BB4CC]">
                    {item.role} · {item.vehicle}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
