import { useEffect, useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { BRAND_ASSETS } from '../data/washData';

interface NavbarProps {
  onOpenBooking: () => void;
  selectedAddonCount: number;
  activeSection: string;
}

const NAV_LINKS = [
  { href: '#process', label: 'Process', id: 'process' },
  { href: '#results', label: 'Results', id: 'results' },
  { href: '#packages', label: 'Packages', id: 'packages' },
  { href: '#builder', label: 'Build Wash', id: 'builder' },
];

export function Navbar({ onOpenBooking, selectedAddonCount, activeSection }: NavbarProps) {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 40);
    if (latest > 160 && latest > previous && !mobileMenuOpen) {
      setHidden(true);
    } else if (latest < previous) {
      setHidden(false);
    }
  });

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <motion.header
      initial={false}
      animate={{ y: hidden ? '-110%' : '0%' }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'border-b border-white/10 bg-[#061322]/92 backdrop-blur-md'
          : 'bg-gradient-to-b from-[#061322]/80 to-transparent'
      }`}
    >
      {/* Strict 3-zone Top Bar Contract */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single cohesive Brand wordmark & crest */}
        <a
          href="#top"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00AEEF]"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white p-0.5">
            <img
              src={BRAND_ASSETS.logo}
              alt="Linebacker Pressure Washing emblem"
              referrerPolicy="no-referrer"
              className="h-full w-full object-contain"
            />
          </span>
          <span className="font-display text-2xl font-extrabold tracking-tight uppercase text-white">
            Linebacker
          </span>
        </a>

        {/* Zone 2: 4 clean single-line text links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`relative whitespace-nowrap shrink-0 py-1 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00AEEF] ${
                  isActive ? 'text-white' : 'text-[#A8C2DB] hover:text-white'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#00AEEF]"
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary CTA (plus compact mobile menu toggle on small screens) */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={onOpenBooking}
            className="inline-flex h-10 shrink-0 items-center justify-center whitespace-nowrap rounded-lg bg-[#00AEEF] px-4 py-2 text-sm font-semibold text-[#061322] transition-colors duration-150 hover:bg-[#38C4FA] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7EE2FF]"
          >
            {selectedAddonCount > 0 ? `Book Wash (${selectedAddonCount + 1})` : 'Book Wash'}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-white transition-colors hover:bg-white/10 md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Compact mobile navigation dropdown */}
      {mobileMenuOpen && (
        <div className="border-t border-white/10 bg-[#061322] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex h-11 items-center rounded-lg px-3 text-base font-medium text-[#D5E6F5] transition-colors hover:bg-white/5 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </motion.header>
  );
}
