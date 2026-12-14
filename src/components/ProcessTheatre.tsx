import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
} from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { PROCESS_STAGES, PROOF_METRICS } from '../data/washData';

interface ProcessTheatreProps {
  onSelectStageAction: () => void;
}

export function ProcessTheatre({ onSelectStageAction }: ProcessTheatreProps) {
  const scrollTrackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: scrollTrackRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    mass: 0.35,
  });

  // Automatically advance the 4 stages smoothly as user scrolls through the pinned track on desktop
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (!isDesktop) return;
    const count = PROCESS_STAGES.length;
    const nextIdx = Math.min(count - 1, Math.max(0, Math.floor(latest * count * 0.999)));
    setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
  });

  // Scroll-linked progress bar & subtle zoom parallax inside the sticky stage
  const railScaleY = useTransform(smoothProgress, [0, 1], [0.06, 1]);
  const photoParallaxY = useTransform(smoothProgress, [0, 1], ['-3%', '3%']);

  const handleStageClick = useCallback(
    (idx: number) => {
      setActiveIndex(idx);
      if (!isDesktop || !scrollTrackRef.current) return;
      const rect = scrollTrackRef.current.getBoundingClientRect();
      const trackTop = window.scrollY + rect.top;
      const scrollableDistance = scrollTrackRef.current.offsetHeight - window.innerHeight;
      if (scrollableDistance > 0) {
        const targetProgress = (idx + 0.15) / PROCESS_STAGES.length;
        window.scrollTo({
          top: trackTop + scrollableDistance * targetProgress,
          behavior: 'smooth',
        });
      }
    },
    [isDesktop]
  );

  const currentStage = PROCESS_STAGES[activeIndex];

  return (
    <section id="process" className="relative bg-[#F5F9FC] text-[#071729]">
      {/* Scroll-Pinned 4-Stage Blitz Theatre Track (Desktop sticky scrub, clean stack on mobile) */}
      <div
        ref={scrollTrackRef}
        className="relative lg:h-[270vh]"
      >
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:sticky lg:top-0 lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:px-8 lg:py-16">
          {/* Masked Headline Reveal */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end"
          >
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#0082B8]">
                The 4-Stage Blitz Protocol
              </p>
              <h2 className="mt-2 font-display text-[clamp(2.25rem,4vw,3.4rem)] leading-[1.02] font-extrabold tracking-tight text-[#071729] uppercase">
                Engineered to strip road grime without touching clearcoat.
              </h2>
            </div>
            <p className="hidden font-mono-num text-xs text-[#4B627B] lg:block">
              Scroll to advance stages · 0{activeIndex + 1} / 0{PROCESS_STAGES.length}
            </p>
          </motion.div>

          {/* Interactive Asymmetric Split Stage */}
          <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Column: Vertical Hydro Progress Rail + 4 Chapters */}
            <div className="relative flex gap-5 lg:col-span-5">
              {/* Scroll-Scrubbed Cyan Progress Rail */}
              <div
                aria-hidden="true"
                className="relative hidden w-1 shrink-0 overflow-hidden rounded-full bg-[#071729]/10 lg:block"
              >
                <motion.div
                  style={{ scaleY: railScaleY }}
                  className="h-full w-full origin-top rounded-full bg-gradient-to-b from-[#00AEEF] to-[#071729]"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between divide-y divide-[#071729]/10 border-y border-[#071729]/10">
                {PROCESS_STAGES.map((stage, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => handleStageClick(idx)}
                      aria-expanded={isActive}
                      className={`group w-full py-4 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00AEEF] ${
                        isActive ? 'text-[#071729]' : 'text-[#4B627B] hover:text-[#071729]'
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-4">
                        <div className="flex items-baseline gap-3">
                          <span
                            className={`font-mono-num text-xs font-semibold transition-colors ${
                              isActive ? 'text-[#0082B8]' : 'text-[#7A91A8]'
                            }`}
                          >
                            {stage.number}.
                          </span>
                          <h3 className="font-display text-2xl font-bold tracking-tight uppercase">
                            {stage.title}
                          </h3>
                        </div>
                        <span
                          className={`font-mono-num shrink-0 text-xs font-semibold ${
                            isActive ? 'text-[#071729]' : 'text-[#7A91A8]'
                          }`}
                        >
                          {stage.metricValue}
                        </span>
                      </div>

                      <AnimatePresence initial={false}>
                        {isActive && (
                          <motion.div
                            key={`desc-${stage.id}`}
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                            className="overflow-hidden"
                          >
                            <p className="mt-2.5 pl-7 text-sm leading-relaxed text-[#4B627B]">
                              {stage.description}
                            </p>
                            <p className="mt-2.5 pl-7 font-mono-num text-xs text-[#0082B8]">
                              {stage.secondarySpec}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Scroll-Synced Wipe Photography Viewport */}
            <div className="flex flex-col overflow-hidden rounded-2xl border border-[#071729]/10 bg-[#061322] lg:col-span-7">
              <div className="relative aspect-[16/11] w-full flex-1 overflow-hidden bg-[#0B2038]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStage.id}
                    initial={{ opacity: 0, scale: 1.08, clipPath: 'inset(8% 0% 0% 0%)' }}
                    animate={{ opacity: 1, scale: 1.02, clipPath: 'inset(0% 0% 0% 0%)' }}
                    exit={{ opacity: 0, scale: 0.98, clipPath: 'inset(0% 0% 8% 0%)' }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 will-change-transform"
                  >
                    <motion.div
                      style={{ y: isDesktop ? photoParallaxY : 0 }}
                      className="h-full w-full scale-105"
                    >
                      {!failedImages[currentStage.id] ? (
                        <img
                          src={currentStage.image}
                          alt={currentStage.imageAlt}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [currentStage.id]: true }))
                          }
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#071729] to-[#0E365C] p-8 text-white">
                          <span className="font-display text-3xl font-bold uppercase">
                            {currentStage.title}
                          </span>
                        </div>
                      )}
                    </motion.div>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#061322]/92 via-[#061322]/20 to-transparent" />
                  </motion.div>
                </AnimatePresence>

                {/* Stage Caption Bar */}
                <div className="absolute inset-x-0 bottom-0 z-10 flex flex-wrap items-end justify-between gap-4 p-6 text-white">
                  <motion.div
                    key={`caption-${currentStage.id}`}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <p className="font-mono-num text-xs text-[#7EE2FF]">
                      Stage {currentStage.number} of 04 · {currentStage.metricLabel}
                    </p>
                    <p className="mt-1 font-display text-2xl font-bold uppercase sm:text-3xl">
                      {currentStage.subtitle}
                    </p>
                  </motion.div>

                  <button
                    type="button"
                    onClick={onSelectStageAction}
                    className="inline-flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-white px-4 py-2 text-xs font-semibold text-[#061322] transition-colors hover:bg-[#7EE2FF]"
                  >
                    <span>Include in Build</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width 4-Column Quantitative Proof Strip directly below the pinned stage */}
      <div className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8 lg:pb-28">
        <div className="grid grid-cols-2 gap-6 border-t border-[#071729]/10 pt-10 lg:grid-cols-4">
          {PROOF_METRICS.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-1"
            >
              <p className="font-mono-num text-3xl font-semibold tracking-tight text-[#071729] sm:text-4xl">
                {item.value}
              </p>
              <p className="text-sm font-semibold text-[#071729]">{item.label}</p>
              <p className="text-xs text-[#4B627B]">{item.context}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
