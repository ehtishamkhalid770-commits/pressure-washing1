import { motion } from 'motion/react';
import { BRAND_ASSETS } from '../data/washData';

interface FooterProps {
  onOpenBooking: () => void;
}

const WORDMARK_LETTERS = 'LINEBACKER'.split('');

export function Footer({ onOpenBooking }: FooterProps) {
  return (
    <footer className="relative overflow-hidden bg-[#061322] pt-20 pb-10 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 border-b border-white/10 pb-14 lg:grid-cols-12">
          {/* Brand Logo & Statement */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-4">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white p-1.5">
                <img
                  src={BRAND_ASSETS.logo}
                  alt="Linebacker Pressure Washing logo"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <p className="font-display text-2xl font-extrabold tracking-tight uppercase">
                  Linebacker Pressure Washing
                </p>
                <p className="mt-1 text-sm text-[#9BB4CC]">
                  Touchless car wash, wheel decontamination, and ceramic hydro-sealing.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenBooking}
              className="mt-6 inline-flex h-11 items-center justify-center whitespace-nowrap rounded-lg bg-[#00AEEF] px-5 text-sm font-bold text-[#061322] transition-colors hover:bg-[#38C4FA]"
            >
              Book Bay or Mobile Rig
            </button>
          </div>

          {/* Navigation Mirror */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <p className="text-xs font-semibold text-[#7EE2FF]">Navigation</p>
              <ul className="mt-3 space-y-2.5 text-sm text-[#C6D9EC]">
                <li>
                  <a href="#process" className="transition-colors hover:text-white">
                    4-Stage Process
                  </a>
                </li>
                <li>
                  <a href="#results" className="transition-colors hover:text-white">
                    Before &amp; After
                  </a>
                </li>
                <li>
                  <a href="#packages" className="transition-colors hover:text-white">
                    Wash Packages
                  </a>
                </li>
                <li>
                  <a href="#builder" className="transition-colors hover:text-white">
                    Custom Builder
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-semibold text-[#7EE2FF]">Express Bay</p>
              <ul className="mt-3 space-y-2 text-sm text-[#C6D9EC]">
                <li>412 Harbor Industrial Blvd</li>
                <li>Suite B · Bays 1–4</li>
                <li>Daily 7:30 AM – 7:00 PM</li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-semibold text-[#7EE2FF]">Direct Dispatch</p>
              <ul className="mt-3 space-y-2 text-sm text-[#C6D9EC]">
                <li className="font-mono-num">(555) 482-5200</li>
                <li>dispatch@linebackerwash.com</li>
                <li>Fleet accounts welcome</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Interactive Scroll-Rise & Hover-Reactive Oversized Wordmark */}
        <div
          aria-hidden="true"
          className="flex select-none items-center justify-between overflow-hidden py-8"
        >
          {WORDMARK_LETTERS.map((char, index) => (
            <motion.span
              key={`${char}-${index}`}
              initial={{ y: '80%', opacity: 0, rotate: index % 2 === 0 ? -6 : 6 }}
              whileInView={{ y: '0%', opacity: 1, rotate: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              whileHover={{ y: -14, rotate: index % 2 === 0 ? -4 : 4, color: '#00AEEF' }}
              transition={{
                y: { duration: 0.55, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] },
                opacity: { duration: 0.45, delay: index * 0.04 },
                rotate: { type: 'spring', stiffness: 320, damping: 20 },
              }}
              className="font-display text-[clamp(2.75rem,11vw,9.5rem)] leading-none font-extrabold tracking-tight text-white/90"
            >
              {char}
            </motion.span>
          ))}
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#7F9AB5] sm:flex-row">
          <p>© {new Date().getFullYear()} Linebacker Pressure Washing. All rights reserved.</p>
          <p>000 PPM Deionized Water · Biodegradable pH-Neutral Chemistry</p>
        </div>
      </div>
    </footer>
  );
}
