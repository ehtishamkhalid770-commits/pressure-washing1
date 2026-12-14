export const BRAND_ASSETS = {
  logo: '/assets/aistudio/Gemini_Generated_Image_ua2qx5ua2qx5ua2q_e1709434.png',
  heroWash: '/src/assets/images/hero_pressure_wash_1797280463838.jpg',
  snowFoam: '/src/assets/images/stage_snow_foam_1797280463640.jpg',
  wheelBlast: '/src/assets/images/stage_wheel_blast_1797280463785.jpg',
  ceramicGloss: '/src/assets/images/stage_ceramic_gloss_1797280464871.jpg',
  interiorDetail: '/src/assets/images/stage_interior_detail_1797280465428.jpg',
} as const;

export interface HeroHotspot {
  id: string;
  xPercent: number;
  yPercent: number;
  title: string;
  spec: string;
  detail: string;
}

export const HERO_HOTSPOTS: HeroHotspot[] = [
  {
    id: 'nozzle',
    xPercent: 86,
    yPercent: 40,
    title: '3,200 PSI Calibrated Fan Jet',
    spec: '40° Stainless Tip · 2.4 GPM',
    detail: 'Wide-angle laminar water sheet lifts heavy road film without touching or swirling clearcoat.',
  },
  {
    id: 'foam',
    xPercent: 61,
    yPercent: 55,
    title: 'pH-Neutral Snow Foam Bath',
    spec: 'pH 7.0 · 6-Minute Dwell',
    detail: 'Dense shaving-cream foam encapsulates abrasive grit and floats it cleanly off the paintwork.',
  },
  {
    id: 'wheel',
    xPercent: 52,
    yPercent: 64,
    title: 'Brake Caliper & Barrel Flush',
    spec: 'Iron-Dissolving Pre-Treat',
    detail: 'Targets baked-on brake dust inside lug nuts, suspension arches, and inner alloy barrels.',
  },
];

export interface ProcessStage {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  metricValue: string;
  metricLabel: string;
  secondarySpec: string;
}

export const PROCESS_STAGES: ProcessStage[] = [
  {
    id: 'foam-blitz',
    number: '01',
    title: 'Touchless Snow-Foam Pre-Soak',
    subtitle: 'Loosen grit before a single mitt touches paint',
    description:
      'Every wash opens with a thick pH-neutral snow-foam blanket sprayed under high aeration. As the foam clings and slowly sheets downward, it pulls embedded highway dust and bug residue safely away from your clearcoat.',
    image: BRAND_ASSETS.snowFoam,
    imageAlt: 'Thick velvety snow foam blanketing a glossy navy sports car hood',
    metricValue: 'pH 7.0',
    metricLabel: 'Wax & Ceramic Safe',
    secondarySpec: '6 min active dwell · Zero abrasive friction',
  },
  {
    id: 'wheel-blast',
    number: '02',
    title: '3,200 PSI Wheel & Undercarriage Blast',
    subtitle: 'Full-contact cleaning where grime hides deepest',
    description:
      'Calibrated stainless-steel lances flush brake dust from deep alloy barrels, drilled rotors, wheel wells, and rocker panels. Salt, mud, and brake iron are blasted clean before final paint washing begins.',
    image: BRAND_ASSETS.wheelBlast,
    imageAlt: 'High-pressure stainless steel wand blasting an alloy wheel and blue brake caliper',
    metricValue: '3,200 PSI',
    metricLabel: 'Calibrated Fan Pressure',
    secondarySpec: '40° paint-safe spray angle · Dedicated wheel chemistry',
  },
  {
    id: 'ceramic-lock',
    number: '03',
    title: 'Deionized Rinse & SiO2 Hydro-Seal',
    subtitle: 'Spot-free optical gloss with hydrophobic sheeting',
    description:
      'We finish every rinse with triple-filtered 000 PPM deionized water so zero mineral water spots can ever bake onto glass or black paint, then mist a high-gloss SiO2 polymer sealant that repels rain and mud for months.',
    image: BRAND_ASSETS.ceramicGloss,
    imageAlt: 'Pristine deep-blue SUV finished with mirror-like ceramic water beading',
    metricValue: '000 PPM',
    metricLabel: 'Deionized Final Rinse',
    secondarySpec: '112° water contact angle · Up to 6-month protection',
  },
  {
    id: 'cabin-reset',
    number: '04',
    title: 'Dry-Steam Interior & Leather Reset',
    subtitle: 'Matte factory finish with zero greasy silicone',
    description:
      'High-temperature vapor lifts oils from perforated leather, vents, and Alcantara bolsters without soaking electronics. Every surface is dressed with a UV-blocking matte protectant that feels dry and factory-fresh.',
    image: BRAND_ASSETS.interiorDetail,
    imageAlt: 'Spotless dark leather sports car interior cabin after steam detailing',
    metricValue: '240°F',
    metricLabel: 'Dry Vapor Sanitization',
    secondarySpec: 'Matte OEM finish · Zero glossy residue',
  },
];

export type VehicleClassId = 'sedan' | 'suv' | 'truck' | 'exotic';

export interface VehicleClass {
  id: VehicleClassId;
  label: string;
  multiplier: number;
  extraMinutes: number;
  note: string;
}

export const VEHICLE_CLASSES: VehicleClass[] = [
  { id: 'sedan', label: 'Coupe / Sedan', multiplier: 1, extraMinutes: 0, note: 'Standard 2-door & 4-door cars' },
  { id: 'suv', label: 'SUV / Crossover', multiplier: 1.2, extraMinutes: 15, note: '2-row & 3-row SUVs' },
  { id: 'truck', label: 'Pickup / Van', multiplier: 1.35, extraMinutes: 25, note: 'Crew cabs, lifted trucks & vans' },
  { id: 'exotic', label: 'Exotic / Track', multiplier: 1.45, extraMinutes: 30, note: 'Low-clearance & carbon aero' },
];

export interface WashPackage {
  id: string;
  name: string;
  tagline: string;
  basePrice: number;
  baseMinutes: number;
  image: string;
  imageAlt: string;
  recommended?: boolean;
  includes: string[];
  activeLayers: ('foam' | 'wheels' | 'ceramic' | 'interior')[];
}

export const WASH_PACKAGES: WashPackage[] = [
  {
    id: 'quick-blitz',
    name: 'The Quick Blitz',
    tagline: 'Fast touchless snow-foam bath & spot-free rinse',
    basePrice: 49,
    baseMinutes: 30,
    image: BRAND_ASSETS.snowFoam,
    imageAlt: 'Snow foam exterior wash treatment',
    includes: [
      'pH-neutral snow foam pre-soak',
      '3,200 PSI wheel face & arch rinse',
      '000 PPM deionized spot-free dry',
      'Satin tire dressing & exterior glass',
    ],
    activeLayers: ['foam', 'wheels'],
  },
  {
    id: 'all-pro',
    name: 'All-Pro Foam & Shield',
    tagline: 'Deep exterior decontamination plus 3-month hydro-sealant',
    basePrice: 89,
    baseMinutes: 55,
    image: BRAND_ASSETS.wheelBlast,
    imageAlt: 'Deep alloy wheel pressure cleaning and exterior wash',
    recommended: true,
    includes: [
      'Two-stage snow foam & gentle hand contact wash',
      'Deep inner wheel barrel & brake caliper flush',
      'Spray SiO2 ceramic hydro-sealant (3-month gloss)',
      'Door jamb wipe-down & quick cabin vacuum',
    ],
    activeLayers: ['foam', 'wheels', 'ceramic'],
  },
  {
    id: 'linebacker-full',
    name: 'Linebacker Full Detail',
    tagline: 'Complete inside-and-out restoration for daily drivers',
    basePrice: 169,
    baseMinutes: 110,
    image: BRAND_ASSETS.interiorDetail,
    imageAlt: 'Pristine detailed leather interior cabin',
    includes: [
      'Everything in All-Pro Foam & Shield',
      '240°F dry-steam cabin sanitization & carpet extraction',
      'Matte OEM leather conditioning & dash UV barrier',
      'Iron & tar chemical paint decontamination',
    ],
    activeLayers: ['foam', 'wheels', 'ceramic', 'interior'],
  },
  {
    id: 'ceramic-lockdown',
    name: 'Ceramic Lockdown',
    tagline: 'Single-stage gloss polish & 12-month SiO2 defense',
    basePrice: 289,
    baseMinutes: 180,
    image: BRAND_ASSETS.ceramicGloss,
    imageAlt: 'Ceramic coated deep blue SUV with mirror gloss',
    includes: [
      'Full exterior decontamination & clay bar treatment',
      'Single-stage machine gloss enhancement',
      '12-month professional SiO2 ceramic topcoat',
      'Complete interior detail & glass rain-repellent',
    ],
    activeLayers: ['foam', 'wheels', 'ceramic', 'interior'],
  },
];

export interface WashAddon {
  id: string;
  name: string;
  price: number;
  minutes: number;
  description: string;
  layer?: 'foam' | 'wheels' | 'ceramic' | 'interior';
}

export const WASH_ADDONS: WashAddon[] = [
  {
    id: 'undercarriage',
    name: 'Undercarriage Salt & Mud Flush',
    price: 25,
    minutes: 15,
    description: 'High-flow chassis broom removes corrosive road salt and packed mud underneath.',
    layer: 'wheels',
  },
  {
    id: 'engine-bay',
    name: 'Engine Bay Degrease & Dress',
    price: 35,
    minutes: 20,
    description: 'Low-pressure safe degreasing with crisp dry-touch satin dressing on hoses and covers.',
    layer: 'foam',
  },
  {
    id: 'ceramic-boost',
    name: '6-Month Ceramic Hydro-Coat',
    price: 45,
    minutes: 20,
    description: 'Upgrades standard wax rinse to slick SiO2 water-beading paint and glass defense.',
    layer: 'ceramic',
  },
  {
    id: 'interior-steam',
    name: 'Interior Steam & Leather Reset',
    price: 55,
    minutes: 35,
    description: 'Dry-vapor sanitizing for seats, vents, cupholders, and matte leather conditioning.',
    layer: 'interior',
  },
  {
    id: 'headlights',
    name: 'Headlight Clarity Restoration',
    price: 40,
    minutes: 25,
    description: 'Wet-sand, compound polish, and UV ceramic seal to eliminate yellow haze.',
  },
  {
    id: 'pet-hair',
    name: 'Deep Pet Hair & Odor Extraction',
    price: 35,
    minutes: 25,
    description: 'Static-lift carpet extraction and ozone-free botanical cabin neutralizer.',
    layer: 'interior',
  },
];

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  vehicle: string;
  outcome: string;
  quote: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Marcus Delgado',
    role: 'Fleet Operations Manager · Apex Logistics',
    vehicle: '2024 BMW X5 M60i',
    outcome: '14-vehicle monthly maintenance · Zero brush swirls',
    quote:
      'After two winters of highway salt, our dark blue SUVs looked permanently chalky. One Linebacker Full Detail plus undercarriage flush brought the paint back to showroom depth, and the ceramic coat makes weekly rinses effortless.',
  },
  {
    id: 't2',
    name: 'Hannah Lindqvist',
    role: 'Principal Architect · Northstar Studio',
    vehicle: '2023 Porsche 911 Carrera',
    outcome: 'Switched from drive-through tunnels · 000 PPM spot-free finish',
    quote:
      'I refused to let spinning brushes near my midnight blue paint. Their snow-foam dwell and calibrated fan rinse cleared canyon road dust from the brake calipers and rear vents without leaving a single micro-scratch.',
  },
  {
    id: 't3',
    name: 'Devon Brooks',
    role: 'Owner · Brooks Custom Builders',
    vehicle: '2025 Ford F-150 Raptor',
    outcome: 'Mud & job-site clay cleared in 75 minutes on-site',
    quote:
      'Their mobile rig pulled right up to my job site, blasted half an inch of dried red clay out of the suspension arches, and left the interior leather smelling factory new without that slick oily feel.',
  },
];

export const PROOF_METRICS = [
  { value: '3,200 PSI', label: 'Calibrated fan pressure', context: 'Paint-safe 40° nozzle geometry' },
  { value: '000 PPM', label: 'Deionized rinse purity', context: 'Zero hard-water mineral spotting' },
  { value: '4,800+', label: 'Vehicles detailed locally', context: 'Tracked across bay & mobile rigs since 2023' },
  { value: '100%', label: 'Brushless pre-wash stage', context: 'Eliminates 94% of grit before contact' },
];

export const TIME_SLOTS = [
  '08:30 AM',
  '10:00 AM',
  '11:30 AM',
  '01:30 PM',
  '03:00 PM',
  '04:30 PM',
];
