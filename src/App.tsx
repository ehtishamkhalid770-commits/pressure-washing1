import { useCallback, useEffect, useMemo, useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { HydroLoader } from './components/HydroLoader';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProcessTheatre } from './components/ProcessTheatre';
import { BeforeAfterBlast } from './components/BeforeAfterBlast';
import { WashBuilder } from './components/WashBuilder';
import { BookingDrawer, type SavedBooking } from './components/BookingDrawer';
import { Footer } from './components/Footer';
import {
  VEHICLE_CLASSES,
  WASH_ADDONS,
  WASH_PACKAGES,
  type VehicleClassId,
} from './data/washData';

const STORAGE_KEY = 'linebacker_saved_bookings_v1';

export default function App() {
  const { scrollYProgress } = useScroll();
  const hydroScaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  const [loaderDone, setLoaderDone] = useState(false);
  const [vehicleClass, setVehicleClass] = useState<VehicleClassId>('suv');
  const [selectedPackageId, setSelectedPackageId] = useState<string>('all-pro');
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>(['undercarriage']);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('process');
  const [savedBookings, setSavedBookings] = useState<SavedBooking[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SavedBooking[]) : [];
    } catch {
      return [];
    }
  });

  // Track currently visible section for navbar underline
  useEffect(() => {
    const ids = ['process', 'results', 'packages', 'builder'];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleToggleAddon = useCallback((id: string) => {
    setSelectedAddonIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const handleRemoveAddon = useCallback((id: string) => {
    setSelectedAddonIds((prev) => prev.filter((item) => item !== id));
  }, []);

  const { totalPrice, totalMinutes } = useMemo(() => {
    const vehicle =
      VEHICLE_CLASSES.find((v) => v.id === vehicleClass) ?? VEHICLE_CLASSES[0];
    const pkg =
      WASH_PACKAGES.find((p) => p.id === selectedPackageId) ?? WASH_PACKAGES[1];

    const basePrice = Math.round(pkg.basePrice * vehicle.multiplier);
    const baseMins = pkg.baseMinutes + vehicle.extraMinutes;

    const addonPrice = selectedAddonIds.reduce((sum, id) => {
      const addon = WASH_ADDONS.find((a) => a.id === id);
      return sum + (addon?.price ?? 0);
    }, 0);

    const addonMins = selectedAddonIds.reduce((sum, id) => {
      const addon = WASH_ADDONS.find((a) => a.id === id);
      return sum + (addon?.minutes ?? 0);
    }, 0);

    return {
      totalPrice: basePrice + addonPrice,
      totalMinutes: baseMins + addonMins,
    };
  }, [vehicleClass, selectedPackageId, selectedAddonIds]);

  const scrollToBuilder = useCallback(() => {
    const el = document.getElementById('packages');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleConfirmBooking = useCallback((booking: SavedBooking) => {
    setSavedBookings((prev) => {
      const next = [booking, ...prev].slice(0, 10);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  }, []);

  const handleLoaderComplete = useCallback(() => {
    setLoaderDone(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#F5F9FC] text-[#071729]">
      {/* Pressurized Hydro Scroll Progress Stream */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: hydroScaleX }}
        className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-gradient-to-r from-[#00AEEF] via-[#7EE2FF] to-[#00AEEF] shadow-[0_0_12px_rgba(0,174,239,0.75)]"
      />
      {!loaderDone && <HydroLoader onComplete={handleLoaderComplete} />}

      <Navbar
        onOpenBooking={() => setBookingOpen(true)}
        selectedAddonCount={selectedAddonIds.length}
        activeSection={activeSection}
      />

      <main>
        <HeroSection onBuildWash={scrollToBuilder} />

        <ProcessTheatre onSelectStageAction={scrollToBuilder} />

        <BeforeAfterBlast />

        <WashBuilder
          vehicleClass={vehicleClass}
          onChangeVehicleClass={setVehicleClass}
          selectedPackageId={selectedPackageId}
          onSelectPackage={setSelectedPackageId}
          selectedAddonIds={selectedAddonIds}
          onToggleAddon={handleToggleAddon}
          totalPrice={totalPrice}
          totalMinutes={totalMinutes}
          onReserve={() => setBookingOpen(true)}
        />
      </main>

      <Footer onOpenBooking={() => setBookingOpen(true)} />

      <BookingDrawer
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
        vehicleClass={vehicleClass}
        selectedPackageId={selectedPackageId}
        selectedAddonIds={selectedAddonIds}
        onRemoveAddon={handleRemoveAddon}
        totalPrice={totalPrice}
        totalMinutes={totalMinutes}
        savedBookings={savedBookings}
        onConfirmBooking={handleConfirmBooking}
      />
    </div>
  );
}
