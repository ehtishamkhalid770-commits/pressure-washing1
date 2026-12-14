import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BRAND_ASSETS } from '../data/washData';

interface HydroLoaderProps {
  onComplete: () => void;
}

const MESSAGES = [
  'Pressurizing 3,200 PSI lance',
  'Mixing pH-neutral snow foam',
  'Ready for bay entry',
];

export function HydroLoader({ onComplete }: HydroLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setVisible(false);
      onComplete();
      return;
    }

    const startTime = performance.now();
    const duration = 1150;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const ratio = Math.min(elapsed / duration, 1);
      // Smooth ease-out cubic
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => {
          setVisible(false);
        }, 160);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  const messageIndex = progress < 40 ? 0 : progress < 82 ? 1 : 2;
  const psi = Math.round((progress / 100) * 3200);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          key="hydro-loader"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#061322] px-6 text-white"
          aria-live="polite"
        >
          <div className="flex flex-col items-center gap-6">
            <motion.div
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex h-36 w-36 items-center justify-center overflow-hidden rounded-3xl bg-white p-3 shadow-2xl"
            >
              <img
                src={BRAND_ASSETS.logo}
                alt="Linebacker Pressure Washing logo"
                referrerPolicy="no-referrer"
                className="relative z-10 h-full w-full object-contain"
              />
              {/* Pressurized hydro sweep fill behind logo */}
              <motion.div
                className="pointer-events-none absolute inset-x-0 bottom-0 bg-[#00AEEF]/14"
                style={{ height: `${progress}%` }}
              />
            </motion.div>

            <div className="w-64 space-y-3 text-center">
              <div className="flex items-baseline justify-between font-mono-num text-xs text-[#9BB4CC]">
                <span>{MESSAGES[messageIndex]}</span>
                <span className="text-[#7EE2FF]">{psi.toLocaleString()} PSI</span>
              </div>

              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#00AEEF] to-[#7EE2FF] transition-[width] duration-75"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setVisible(false);
              }}
              className="mt-2 text-xs font-medium text-[#9BB4CC] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00AEEF]"
            >
              Enter immediately
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
