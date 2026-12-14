import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Calendar, CheckCircle2, MapPin, Trash2, X } from 'lucide-react';
import {
  TIME_SLOTS,
  VEHICLE_CLASSES,
  WASH_ADDONS,
  WASH_PACKAGES,
  type VehicleClassId,
} from '../data/washData';

export interface SavedBooking {
  reference: string;
  packageName: string;
  vehicleClassLabel: string;
  vehicleModel: string;
  serviceMode: 'bay' | 'mobile';
  date: string;
  timeSlot: string;
  totalPrice: number;
  customerName: string;
}

interface BookingDrawerProps {
  open: boolean;
  onClose: () => void;
  vehicleClass: VehicleClassId;
  selectedPackageId: string;
  selectedAddonIds: string[];
  onRemoveAddon: (id: string) => void;
  totalPrice: number;
  totalMinutes: number;
  savedBookings: SavedBooking[];
  onConfirmBooking: (booking: SavedBooking) => void;
}

export function BookingDrawer({
  open,
  onClose,
  vehicleClass,
  selectedPackageId,
  selectedAddonIds,
  onRemoveAddon,
  totalPrice,
  totalMinutes,
  savedBookings,
  onConfirmBooking,
}: BookingDrawerProps) {
  const [serviceMode, setServiceMode] = useState<'bay' | 'mobile'>('bay');
  const [date, setDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[1]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [vehicleModel, setVehicleModel] = useState('');
  const [address, setAddress] = useState('');
  const [error, setError] = useState('');
  const [confirmedRef, setConfirmedRef] = useState<SavedBooking | null>(null);

  const activeVehicle =
    VEHICLE_CLASSES.find((v) => v.id === vehicleClass) ?? VEHICLE_CLASSES[0];
  const activePackage =
    WASH_PACKAGES.find((p) => p.id === selectedPackageId) ?? WASH_PACKAGES[1];
  const mobileFee = serviceMode === 'mobile' ? 15 : 0;
  const grandTotal = totalPrice + mobileFee;

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[+\d\s().-]{7,}$/.test(phone.trim())) {
      setError('Please enter a valid phone number so we can confirm arrival.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address for your wash ticket.');
      return;
    }
    if (!vehicleModel.trim()) {
      setError('Please enter your vehicle make and model.');
      return;
    }
    if (serviceMode === 'mobile' && address.trim().length < 5) {
      setError('Please enter your street address for mobile rig dispatch.');
      return;
    }

    const refCode = `LB-${Math.floor(100000 + Math.random() * 900000)}`;
    const booking: SavedBooking = {
      reference: refCode,
      packageName: activePackage.name,
      vehicleClassLabel: activeVehicle.label,
      vehicleModel: vehicleModel.trim(),
      serviceMode,
      date,
      timeSlot,
      totalPrice: grandTotal,
      customerName: name.trim(),
    };

    onConfirmBooking(booking);
    setConfirmedRef(booking);
  };

  const resetForm = () => {
    setConfirmedRef(null);
    setError('');
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-drawer-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#061322]/70 backdrop-blur-xs"
          />

          {/* Slide-Over Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full w-full max-w-lg flex-col bg-white text-[#071729] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#071729]/10 px-6 py-4">
              <div>
                <h2
                  id="booking-drawer-title"
                  className="font-display text-2xl font-extrabold tracking-tight uppercase"
                >
                  Schedule Your Wash
                </h2>
                <p className="text-xs text-[#4B627B]">
                  {activePackage.name} · {activeVehicle.label} · ~{totalMinutes} min
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close booking drawer"
                className="flex h-10 w-10 items-center justify-center rounded-lg text-[#4B627B] transition-colors hover:bg-[#F0F6FA] hover:text-[#071729]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {confirmedRef ? (
                <div className="space-y-6 py-4">
                  <div className="rounded-xl border border-[#00AEEF]/30 bg-[#F0FAFF] p-5">
                    <div className="flex items-center gap-2.5 text-[#0082B8]">
                      <CheckCircle2 className="h-5 w-5 shrink-0" />
                      <span className="text-sm font-bold">Wash Slot Reserved</span>
                    </div>
                    <p className="mt-2 font-mono-num text-2xl font-semibold text-[#071729]">
                      {confirmedRef.reference}
                    </p>
                    <p className="mt-2 text-sm text-[#344A61]">
                      Thanks, {confirmedRef.customerName}. Your{' '}
                      <strong>{confirmedRef.packageName}</strong> for your{' '}
                      <strong>{confirmedRef.vehicleModel}</strong> is locked in for{' '}
                      <strong>{confirmedRef.date}</strong> at{' '}
                      <strong>{confirmedRef.timeSlot}</strong>.
                    </p>
                    <div className="mt-4 flex items-center justify-between border-t border-[#071729]/10 pt-3 text-sm">
                      <span className="text-[#4B627B]">
                        {confirmedRef.serviceMode === 'bay'
                          ? 'In-Bay Express · 412 Harbor Blvd'
                          : 'Mobile Pressure Rig Dispatch'}
                      </span>
                      <span className="font-mono-num font-semibold text-[#071729]">
                        ${confirmedRef.totalPrice} due on completion
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={resetForm}
                      className="inline-flex h-11 flex-1 items-center justify-center rounded-lg border border-[#071729]/15 px-4 text-sm font-semibold text-[#071729] transition-colors hover:bg-[#F5F9FC]"
                    >
                      Book Another Vehicle
                    </button>
                    <button
                      type="button"
                      onClick={onClose}
                      className="inline-flex h-11 flex-1 items-center justify-center rounded-lg bg-[#071729] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#122E4D]"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {/* Service Location Toggle */}
                  <div>
                    <label className="block text-xs font-semibold text-[#4B627B]">
                      Service location
                    </label>
                    <div className="mt-2 grid grid-cols-2 gap-2 rounded-xl bg-[#F0F6FA] p-1">
                      <button
                        type="button"
                        onClick={() => setServiceMode('bay')}
                        className={`flex items-center justify-center gap-2 rounded-lg py-2.5 text-xs font-semibold transition-colors ${
                          serviceMode === 'bay'
                            ? 'bg-white text-[#071729] shadow-xs'
                            : 'text-[#4B627B] hover:text-[#071729]'
                        }`}
                      >
                        <MapPin className="h-3.5 w-3.5" />
                        <span>Express Bay ($0)</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setServiceMode('mobile')}
                        className={`flex items-center justify-center gap-2 rounded-lg py-2.5 text-xs font-semibold transition-colors ${
                          serviceMode === 'mobile'
                            ? 'bg-white text-[#071729] shadow-xs'
                            : 'text-[#4B627B] hover:text-[#071729]'
                        }`}
                      >
                        <Calendar className="h-3.5 w-3.5" />
                        <span>Mobile Rig (+$15)</span>
                      </button>
                    </div>
                  </div>

                  {/* Active Configuration Line Items */}
                  <div className="rounded-xl border border-[#071729]/10 bg-[#F8FBFD] p-4">
                    <div className="flex items-center justify-between text-sm font-semibold">
                      <span>
                        {activePackage.name} ({activeVehicle.label})
                      </span>
                      <span className="font-mono-num">
                        ${Math.round(activePackage.basePrice * activeVehicle.multiplier)}
                      </span>
                    </div>

                    {selectedAddonIds.length > 0 && (
                      <div className="mt-3 space-y-2 border-t border-[#071729]/8 pt-3">
                        {selectedAddonIds.map((id) => {
                          const addon = WASH_ADDONS.find((a) => a.id === id);
                          if (!addon) return null;
                          return (
                            <div
                              key={addon.id}
                              className="flex items-center justify-between gap-2 text-xs text-[#4B627B]"
                            >
                              <span>{addon.name}</span>
                              <div className="flex items-center gap-2">
                                <span className="font-mono-num text-[#071729]">
                                  +${addon.price}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => onRemoveAddon(addon.id)}
                                  aria-label={`Remove ${addon.name}`}
                                  className="rounded p-1 text-[#7A91A8] hover:bg-white hover:text-[#071729]"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {serviceMode === 'mobile' && (
                      <div className="mt-2 flex items-center justify-between text-xs text-[#4B627B]">
                        <span>Mobile deionized water rig dispatch</span>
                        <span className="font-mono-num text-[#071729]">+$15</span>
                      </div>
                    )}

                    <div className="mt-3 flex items-center justify-between border-t border-[#071729]/10 pt-3 text-base font-bold">
                      <span>Total due on completion</span>
                      <span className="font-mono-num text-[#071729]">${grandTotal}</span>
                    </div>
                  </div>

                  {/* Date & Time Slot */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-date"
                        className="block text-xs font-semibold text-[#4B627B]"
                      >
                        Preferred date
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        required
                        className="mt-1.5 h-10 w-full rounded-lg border border-[#071729]/15 px-3 text-sm text-[#071729] focus:border-[#00AEEF] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#4B627B]">
                        Arrival window
                      </label>
                      <select
                        value={timeSlot}
                        onChange={(e) => setTimeSlot(e.target.value)}
                        aria-label="Arrival window"
                        className="mt-1.5 h-10 w-full rounded-lg border border-[#071729]/15 bg-white px-3 text-sm text-[#071729] focus:border-[#00AEEF] focus:outline-none"
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Contact & Vehicle Inputs */}
                  <div className="space-y-3.5">
                    <div>
                      <label
                        htmlFor="customer-name"
                        className="block text-xs font-semibold text-[#4B627B]"
                      >
                        Full name
                      </label>
                      <input
                        id="customer-name"
                        type="text"
                        placeholder="Jordan Ramirez"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="mt-1 h-10 w-full rounded-lg border border-[#071729]/15 px-3 text-sm text-[#071729] placeholder:text-[#8BA1B7] focus:border-[#00AEEF] focus:outline-none"
                      />
                    </div>

                    <div className="grid gap-3.5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="customer-phone"
                          className="block text-xs font-semibold text-[#4B627B]"
                        >
                          Mobile phone
                        </label>
                        <input
                          id="customer-phone"
                          type="tel"
                          placeholder="(555) 234-8910"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="mt-1 h-10 w-full rounded-lg border border-[#071729]/15 px-3 text-sm text-[#071729] placeholder:text-[#8BA1B7] focus:border-[#00AEEF] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="customer-email"
                          className="block text-xs font-semibold text-[#4B627B]"
                        >
                          Email
                        </label>
                        <input
                          id="customer-email"
                          type="email"
                          placeholder="jordan@example.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="mt-1 h-10 w-full rounded-lg border border-[#071729]/15 px-3 text-sm text-[#071729] placeholder:text-[#8BA1B7] focus:border-[#00AEEF] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="vehicle-model"
                        className="block text-xs font-semibold text-[#4B627B]"
                      >
                        Vehicle make &amp; model
                      </label>
                      <input
                        id="vehicle-model"
                        type="text"
                        placeholder="2024 BMW X5 · Midnight Blue"
                        value={vehicleModel}
                        onChange={(e) => setVehicleModel(e.target.value)}
                        className="mt-1 h-10 w-full rounded-lg border border-[#071729]/15 px-3 text-sm text-[#071729] placeholder:text-[#8BA1B7] focus:border-[#00AEEF] focus:outline-none"
                      />
                    </div>

                    {serviceMode === 'mobile' && (
                      <div>
                        <label
                          htmlFor="service-address"
                          className="block text-xs font-semibold text-[#4B627B]"
                        >
                          Driveway or office parking address
                        </label>
                        <input
                          id="service-address"
                          type="text"
                          placeholder="742 Evergreen Terrace, Suite 200"
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          className="mt-1 h-10 w-full rounded-lg border border-[#071729]/15 px-3 text-sm text-[#071729] placeholder:text-[#8BA1B7] focus:border-[#00AEEF] focus:outline-none"
                        />
                      </div>
                    )}
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex h-12 w-full items-center justify-center rounded-lg bg-[#00AEEF] px-5 text-sm font-bold text-[#061322] transition-colors hover:bg-[#38C4FA] active:scale-[0.98]"
                  >
                    Confirm Appointment · ${grandTotal}
                  </button>
                </form>
              )}

              {/* Previously Saved Local Bookings */}
              {savedBookings.length > 0 && !confirmedRef && (
                <div className="mt-8 border-t border-[#071729]/10 pt-5">
                  <p className="text-xs font-semibold text-[#4B627B]">
                    Your recent reservations ({savedBookings.length})
                  </p>
                  <div className="mt-3 space-y-2">
                    {savedBookings.slice(0, 3).map((b) => (
                      <div
                        key={b.reference}
                        className="flex items-center justify-between rounded-lg border border-[#071729]/8 bg-[#F8FBFD] px-3 py-2 text-xs"
                      >
                        <div>
                          <span className="font-mono-num font-semibold text-[#071729]">
                            {b.reference}
                          </span>
                          <span className="mx-1.5 text-[#9BB4CC]">·</span>
                          <span className="text-[#4B627B]">
                            {b.packageName} ({b.date})
                          </span>
                        </div>
                        <span className="font-mono-num font-semibold text-[#071729]">
                          ${b.totalPrice}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
