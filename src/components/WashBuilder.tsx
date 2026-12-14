import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Clock, Plus, ShieldCheck } from 'lucide-react';
import {
  VEHICLE_CLASSES,
  WASH_ADDONS,
  WASH_PACKAGES,
  type VehicleClassId,
} from '../data/washData';

interface WashBuilderProps {
  vehicleClass: VehicleClassId;
  onChangeVehicleClass: (id: VehicleClassId) => void;
  selectedPackageId: string;
  onSelectPackage: (id: string) => void;
  selectedAddonIds: string[];
  onToggleAddon: (id: string) => void;
  totalPrice: number;
  totalMinutes: number;
  onReserve: () => void;
}

export function WashBuilder({
  vehicleClass,
  onChangeVehicleClass,
  selectedPackageId,
  onSelectPackage,
  selectedAddonIds,
  onToggleAddon,
  totalPrice,
  totalMinutes,
  onReserve,
}: WashBuilderProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const activeVehicle =
    VEHICLE_CLASSES.find((v) => v.id === vehicleClass) ?? VEHICLE_CLASSES[0];
  const activePackage =
    WASH_PACKAGES.find((p) => p.id === selectedPackageId) ?? WASH_PACKAGES[1];

  // Determine which treatment visual layers are currently active
  const activeLayers = new Set<'foam' | 'wheels' | 'ceramic' | 'interior'>(
    activePackage.activeLayers
  );
  selectedAddonIds.forEach((id) => {
    const addon = WASH_ADDONS.find((a) => a.id === id);
    if (addon?.layer) activeLayers.add(addon.layer);
  });

  const formatPrice = (base: number) => Math.round(base * activeVehicle.multiplier);
  const formatTime = (mins: number) => {
    const hrs = Math.floor(mins / 60);
    const rem = mins % 60;
    if (hrs === 0) return `${rem} min`;
    return rem === 0 ? `${hrs} hr` : `${hrs} hr ${rem} min`;
  };

  return (
    <section
      id="packages"
      className="relative bg-[#F5F9FC] py-20 text-[#071729] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Vehicle Class Selector */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0082B8]">
              Transparent Wash Packages
            </p>
            <h2 className="mt-2 font-display text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.02] font-extrabold tracking-tight text-[#071729] uppercase">
              Pick your wash tier, then customize the blitz.
            </h2>
            <p className="mt-3 text-base text-[#4B627B]">
              Select your vehicle class below to see exact flat-rate pricing and estimated bay time.
            </p>
          </div>

          {/* Interactive Vehicle Class Segmented Control */}
          <div
            role="radiogroup"
            aria-label="Vehicle class"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-[#071729]/10 bg-white p-1.5"
          >
            {VEHICLE_CLASSES.map((v) => {
              const isSelected = v.id === vehicleClass;
              return (
                <button
                  key={v.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => onChangeVehicleClass(v.id)}
                  className={`whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00AEEF] ${
                    isSelected
                      ? 'bg-[#071729] text-white'
                      : 'text-[#4B627B] hover:bg-[#F0F6FA] hover:text-[#071729]'
                  }`}
                >
                  {v.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 4 Wash Package Cards */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {WASH_PACKAGES.map((pkg, idx) => {
            const isSelected = pkg.id === selectedPackageId;
            const scaledPrice = formatPrice(pkg.basePrice);
            const scaledMins = pkg.baseMinutes + activeVehicle.extraMinutes;

            return (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.38, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className={`group flex flex-col overflow-hidden rounded-2xl border bg-white transition-all duration-200 ${
                  isSelected
                    ? 'border-[#00AEEF] ring-2 ring-[#00AEEF]/25'
                    : 'border-[#071729]/10 hover:border-[#071729]/25'
                }`}
              >
                {/* Photography Thumbnail */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0B2038]">
                  {!failedImages[pkg.id] ? (
                    <img
                      src={pkg.image}
                      alt={pkg.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [pkg.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="h-full w-full bg-gradient-to-br from-[#071729] to-[#0B3960]" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#061322]/70 via-transparent to-transparent" />
                  <div className="absolute inset-x-4 bottom-3 flex items-baseline justify-between text-white">
                    <span className="font-mono-num text-2xl font-semibold">
                      ${scaledPrice}
                    </span>
                    <span className="font-mono-num text-xs text-[#D0E2F2]">
                      {formatTime(scaledMins)}
                    </span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-2xl font-extrabold tracking-tight text-[#071729] uppercase">
                        {pkg.name}
                      </h3>
                      {pkg.recommended && (
                        <span className="text-xs font-semibold text-[#0082B8]">
                          Most booked
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 text-sm text-[#4B627B]">{pkg.tagline}</p>

                    <ul className="mt-4 space-y-2 border-t border-[#071729]/8 pt-4 text-xs leading-relaxed text-[#344A61]">
                      {pkg.includes.map((line) => (
                        <li key={line} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#00AEEF]" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectPackage(pkg.id)}
                    className={`mt-6 inline-flex h-10 w-full items-center justify-center whitespace-nowrap rounded-lg px-4 py-2 text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00AEEF] ${
                      isSelected
                        ? 'bg-[#071729] text-white'
                        : 'bg-[#EEF5FA] text-[#071729] hover:bg-[#DCEAF5]'
                    }`}
                  >
                    {isSelected ? 'Selected Package' : 'Select Package'}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Interactive Custom Wash Builder & Live Bay Visualizer */}
        <motion.div
          id="builder"
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 grid items-stretch gap-8 rounded-2xl border border-[#071729]/10 bg-white p-6 sm:p-8 lg:grid-cols-12"
        >
          {/* Left: Pro Add-On Treatments */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <p className="text-xs font-semibold text-[#0082B8]">
                  Custom Wash Builder
                </p>
                <h3 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[#071729] uppercase">
                  Add specialized detailing treatments
                </h3>
              </div>
              <span className="font-mono-num text-xs text-[#4B627B]">
                {selectedAddonIds.length} add-on{selectedAddonIds.length === 1 ? '' : 's'} active
              </span>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {WASH_ADDONS.map((addon) => {
                const active = selectedAddonIds.includes(addon.id);
                return (
                  <button
                    key={addon.id}
                    type="button"
                    onClick={() => onToggleAddon(addon.id)}
                    aria-pressed={active}
                    className={`flex flex-col justify-between rounded-xl border p-4 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00AEEF] ${
                      active
                        ? 'border-[#00AEEF] bg-[#F0FAFF]'
                        : 'border-[#071729]/10 bg-white hover:border-[#071729]/25'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span className="text-sm font-semibold text-[#071729]">
                        {addon.name}
                      </span>
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md transition-colors ${
                          active
                            ? 'bg-[#00AEEF] text-[#061322]'
                            : 'bg-[#EEF5FA] text-[#4B627B]'
                        }`}
                      >
                        {active ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                      </span>
                    </div>

                    <p className="mt-2 text-xs leading-relaxed text-[#4B627B]">
                      {addon.description}
                    </p>

                    <div className="mt-3 flex items-center gap-3 font-mono-num text-xs">
                      <span className="font-semibold text-[#071729]">+${addon.price}</span>
                      <span aria-hidden="true" className="text-[#9BB4CC]">
                        ·
                      </span>
                      <span className="text-[#4B627B]">+{addon.minutes} min</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Live Animated Bay Treatment Preview & Booking Summary */}
          <div className="flex flex-col justify-between rounded-xl bg-[#061322] p-6 text-white lg:col-span-5">
            <div>
              <div className="flex items-baseline justify-between gap-3">
                <p className="text-xs font-semibold text-[#7EE2FF]">
                  Live Bay Configuration
                </p>
                <span className="font-mono-num text-xs text-[#9BB4CC]">
                  {activeVehicle.label}
                </span>
              </div>

              <h4 className="mt-1 font-display text-3xl font-extrabold tracking-tight uppercase">
                {activePackage.name}
              </h4>

              {/* Animated Interactive Vehicle Bay Schematic */}
              <div className="relative mt-5 overflow-hidden rounded-xl border border-white/10 bg-[#0B2038] px-4 py-6">
                <svg
                  viewBox="0 0 360 150"
                  className="mx-auto h-32 w-full max-w-[320px]"
                  role="img"
                  aria-label="Interactive wash treatment schematic showing active foam, wheel blast, ceramic shield, and cabin steam layers"
                >
                  {/* Bay Floor Reflection */}
                  <line
                    x1="20"
                    y1="126"
                    x2="340"
                    y2="126"
                    stroke="rgba(126,226,255,0.28)"
                    strokeWidth="2"
                  />

                  {/* Ceramic Hydro-Shield Halo Arc (activates when ceramic layer is included) */}
                  <motion.path
                    d="M 48 106 C 58 34, 302 34, 312 106"
                    fill="none"
                    stroke="#00AEEF"
                    strokeWidth="2.5"
                    strokeDasharray="6 6"
                    animate={{
                      opacity: activeLayers.has('ceramic') ? 0.95 : 0.12,
                      strokeDashoffset: activeLayers.has('ceramic') ? [0, -24] : 0,
                    }}
                    transition={{
                      strokeDashoffset: { duration: 1.8, repeat: Infinity, ease: 'linear' },
                      opacity: { duration: 0.25 },
                    }}
                  />

                  {/* Snow Foam Shower Lines */}
                  {activeLayers.has('foam') &&
                    [95, 140, 185, 230, 265].map((xPos, i) => (
                      <motion.line
                        key={xPos}
                        x1={xPos}
                        y1={14}
                        x2={xPos}
                        y2={42}
                        stroke="#7EE2FF"
                        strokeWidth="2"
                        strokeLinecap="round"
                        animate={{ opacity: [0.2, 0.95, 0.2], y: [0, 8, 0] }}
                        transition={{
                          duration: 1.3,
                          delay: i * 0.16,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                      />
                    ))}

                  {/* Crisp Vector Vehicle Silhouette */}
                  <path
                    d="M 62 108 L 62 92 C 62 82, 76 76, 98 73 L 136 52 C 154 44, 212 44, 236 56 L 268 74 C 292 77, 304 84, 304 96 L 304 108 Z"
                    fill="#122E4D"
                    stroke={activeLayers.has('ceramic') ? '#7EE2FF' : '#4E7296'}
                    strokeWidth="2"
                  />

                  {/* Cabin Window Glass (highlights when interior steam is active) */}
                  <motion.path
                    d="M 139 58 L 228 58 L 252 74 L 114 74 Z"
                    animate={{
                      fill: activeLayers.has('interior')
                        ? 'rgba(0, 174, 239, 0.45)'
                        : 'rgba(11, 32, 56, 0.9)',
                    }}
                    transition={{ duration: 0.3 }}
                    stroke="rgba(126,226,255,0.4)"
                    strokeWidth="1.5"
                  />

                  {/* Front & Rear Wheels with High-Pressure Blast Rings */}
                  {[114, 254].map((cx) => (
                    <g key={cx}>
                      <circle cx={cx} cy={108} r={18} fill="#061322" stroke="#9BB4CC" strokeWidth="3" />
                      <circle cx={cx} cy={108} r={7} fill="#00AEEF" />
                      {activeLayers.has('wheels') && (
                        <motion.circle
                          cx={cx}
                          cy={108}
                          r={23}
                          fill="none"
                          stroke="#7EE2FF"
                          strokeWidth="1.5"
                          strokeDasharray="4 4"
                          animate={{ rotate: 360 }}
                          style={{ originX: `${cx}px`, originY: '108px' }}
                          transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                        />
                      )}
                    </g>
                  ))}
                </svg>

                {/* Active Layer Indicators (unboxed clean inline row) */}
                <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs">
                  {[
                    { key: 'foam' as const, label: 'Snow Foam' },
                    { key: 'wheels' as const, label: '3,200 PSI Wheels' },
                    { key: 'ceramic' as const, label: 'SiO2 Seal' },
                    { key: 'interior' as const, label: 'Cabin Steam' },
                  ].map((layer) => {
                    const on = activeLayers.has(layer.key);
                    return (
                      <span
                        key={layer.key}
                        className={on ? 'font-semibold text-[#7EE2FF]' : 'text-[#5A7694]'}
                      >
                        {on ? '✓ ' : '— '}
                        {layer.label}
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* Price & Time Breakdown */}
              <div className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-sm">
                <div className="flex items-center justify-between text-[#C6D9EC]">
                  <span>
                    {activePackage.name} ({activeVehicle.label})
                  </span>
                  <span className="font-mono-num text-white">
                    ${formatPrice(activePackage.basePrice)}
                  </span>
                </div>

                {selectedAddonIds.map((id) => {
                  const addon = WASH_ADDONS.find((a) => a.id === id);
                  if (!addon) return null;
                  return (
                    <div
                      key={addon.id}
                      className="flex items-center justify-between text-xs text-[#9BB4CC]"
                    >
                      <span>{addon.name}</span>
                      <span className="font-mono-num text-[#D8E7F5]">+${addon.price}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 border-t border-white/12 pt-5">
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-xs text-[#9BB4CC]">Estimated total</p>
                  <p className="font-mono-num text-4xl font-semibold text-white">
                    ${totalPrice}
                  </p>
                </div>
                <div className="text-right">
                  <p className="inline-flex items-center gap-1.5 text-xs text-[#9BB4CC]">
                    <Clock className="h-3.5 w-3.5 text-[#00AEEF]" />
                    <span>Est. bay time</span>
                  </p>
                  <p className="font-mono-num mt-0.5 text-base font-medium text-[#7EE2FF]">
                    {formatTime(totalMinutes)}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onReserve}
                className="mt-5 inline-flex h-12 w-full items-center justify-center whitespace-nowrap rounded-lg bg-[#00AEEF] px-5 py-3 text-sm font-bold text-[#061322] transition-colors duration-150 hover:bg-[#38C4FA] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7EE2FF]"
              >
                Reserve This Wash
              </button>

              <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-[#9BB4CC]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#7EE2FF]" />
                <span>Pay after final inspection · Free rescheduling</span>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
