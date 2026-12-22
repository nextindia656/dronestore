export type CategoryId =
  | 'drones'
  | 'batteries'
  | 'rpto'
  | 'service'
  | 'compare'
  | 'spares';

export interface ExploreCategory {
  id: CategoryId;
  title: string;
  subtitle: string;
  iconBg: 'cream' | 'ice';
}

export interface ExplodedPart {
  id: string;
  name: string;
  spec: string;
  detail: string;
  // Percentage coordinates inside the 4:3 visual canvas
  x: number;
  y: number;
  side: 'left' | 'right';
}

export interface ServiceHub {
  id: string;
  city: string;
  state: string;
  px: number; // percentage X over india_service_map image
  py: number; // percentage Y over india_service_map image
  labelSide: 'left' | 'right' | 'top' | 'bottom';
  turnaround: string;
  services: string;
  phone: string;
  featured?: boolean;
}

export interface SparePartItem {
  id: string;
  name: string;
  sku: string;
  price: number;
  stock: string;
  category: string;
  iconType:
    | 'nozzle'
    | 'motor'
    | 'pump'
    | 'propeller'
    | 'fc'
    | 'esc'
    | 'rtk'
    | 'skid'
    | 'drone'
    | 'battery';
}

export interface DroneCompareItem {
  id: string;
  name: string;
  subtitle: string;
  tank: string;
  flightTime: string;
  payload: string;
  coverage: string;
  sprayWidth: string;
  waterproof: string;
  battery: string;
  price: string;
  image: string;
  tint: string;
}

export interface SpotlightProgram {
  id: string;
  org: string;
  shortBrand: string;
  headline: string;
  location: string;
  duration: string;
  image: string;
  overlayStyle: 'pavaman' | 'sag' | 'kastur';
  approvalCode: string;
  maxPayload: string;
  flightHours: string;
  batchSize: string;
  certification: string;
  coverage: string;
  nextBatch: string;
  highlights: string[];
  fee: string;
}

export const IMAGES = {
  agriDroneHex: '/src/assets/images/agri_drone_hex_1797684184297.jpg',
  sprayDroneCutout: '/src/assets/images/realistic_spray_drone_cutout_1797958188757.jpg',
  shankarAgri10: '/src/assets/images/drone_shankar_agri10_1797958189349.jpg',
  subo60: '/src/assets/images/drone_subo_60_1797958187728.jpg',
  batteryExploded: '/src/assets/images/battery_pack_exploded_1797684184208.jpg',
  droneExploded: '/src/assets/images/drone_parts_exploded_1797684183972.jpg',
  indiaMap: '/src/assets/images/india_service_map_1797684884508.jpg',
  spotlightPavaman: '/src/assets/images/spotlight_pavaman_1797684185455.jpg',
  spotlightSag: '/src/assets/images/spotlight_sag_1797684184271.jpg',
  spotlightKastur: '/src/assets/images/spotlight_kastur_1797684184857.jpg',
  newsWebinarLaptop: '/src/assets/images/news_webinar_laptop_1797961352372.jpg',
  newsIndiaEcosystem: '/src/assets/images/news_india_ecosystem_1797961352271.jpg',
  newsJemBattery: '/src/assets/images/news_jem_battery_1797961352465.jpg',
  newsSakshiPilot: '/src/assets/images/news_sakshi_pilot_1797961353165.jpg',
} as const;

export const FEATURED_DRONE_PRODUCT: SparePartItem = {
  id: 'drone-agrohex-20l',
  name: 'AgroHex 20L Pro Drone',
  sku: 'AH-20L-PRO',
  price: 549000,
  stock: 'In stock',
  category: 'Agri Drone',
  iconType: 'drone',
};

export const COMPARE_DRONE_PRODUCTS: Record<string, SparePartItem> = {
  'agri-10l': {
    id: 'drone-kisanair-10l',
    name: 'KisanAir 10L Compact',
    sku: 'KA-10L-CMP',
    price: 385000,
    stock: 'In stock',
    category: 'Agri Drone',
    iconType: 'drone',
  },
  'agri-20l': FEATURED_DRONE_PRODUCT,
};

export const FEATURED_BATTERY_PRODUCT: SparePartItem = {
  id: 'bat-14s-22ah',
  name: '14S 22Ah Smart Battery',
  sku: 'BP-14S-22K',
  price: 48500,
  stock: 'In stock',
  category: 'Flight Pack',
  iconType: 'battery',
};

export const EXPLORE_CATEGORIES: ExploreCategory[] = [
  {
    id: 'drones',
    title: 'Drones',
    subtitle: 'Agri spray drones',
    iconBg: 'cream',
  },
  {
    id: 'batteries',
    title: 'Batteries',
    subtitle: 'Flight packs and chargers',
    iconBg: 'ice',
  },
  {
    id: 'rpto',
    title: 'RPTO',
    subtitle: 'DGCA pilot training',
    iconBg: 'cream',
  },
  {
    id: 'service',
    title: 'Service Centers',
    subtitle: 'Repair, AMC and support',
    iconBg: 'ice',
  },
  {
    id: 'compare',
    title: 'Compare Drones',
    subtitle: 'Specs side by side',
    iconBg: 'ice',
  },
  {
    id: 'spares',
    title: 'Spare Parts',
    subtitle: 'Genuine replacement parts',
    iconBg: 'cream',
  },
];

export const BATTERY_PARTS: ExplodedPart[] = [
  {
    id: 'shell-top',
    name: 'Fireproof ABS Upper Shell',
    spec: 'UL94-V0 · IP65',
    detail: 'Impact-resistant ventilated top cover with ergonomic carry handle.',
    x: 24,
    y: 22,
    side: 'left',
  },
  {
    id: 'gasket',
    name: 'Moisture Seal Gasket',
    spec: 'EPDM Rubber Ring',
    detail: 'Blocks pesticide mist, dust, and field humidity from internal cells.',
    x: 34,
    y: 35,
    side: 'left',
  },
  {
    id: 'bms',
    name: 'Smart BMS Circuit Board',
    spec: '14S · CAN-Bus Telemetry',
    detail: 'Monitors per-cell voltage, thermal cutoffs, cycle count, and auto-storage discharge.',
    x: 45,
    y: 39,
    side: 'right',
  },
  {
    id: 'busbar',
    name: 'Copper-Nickel Busbars',
    spec: '200A Continuous',
    detail: 'High-conductivity laser-welded strips with balanced sensing leads.',
    x: 56,
    y: 44,
    side: 'right',
  },
  {
    id: 'cells',
    name: '14S LiPo Pouch Cells',
    spec: '22,000 mAh · 51.8V',
    detail: 'High-discharge agricultural cells rated for 500+ rapid field cycles.',
    x: 50,
    y: 55,
    side: 'left',
  },
  {
    id: 'thermal',
    name: 'Silicone Thermal Pad',
    spec: '3.2 W/m·K',
    detail: 'Transfers heat evenly from stacked pouch cells into the lower heatsink ribs.',
    x: 56,
    y: 65,
    side: 'left',
  },
  {
    id: 'shell-bottom',
    name: 'Armored Heatsink Base',
    spec: 'Finned Alloy + ABS',
    detail: 'Locks pack firmly into quick-release drone rails with vibration damping.',
    x: 68,
    y: 74,
    side: 'right',
  },
  {
    id: 'connector',
    name: 'AS150 Anti-Spark Plug',
    spec: 'Gold-Plated 7mm',
    detail: 'Prevents arc wear during repeated hot-swap battery changes in the field.',
    x: 78,
    y: 83,
    side: 'right',
  },
];

export const DRONE_PARTS: ExplodedPart[] = [
  {
    id: 'props',
    name: 'Folding CF Propellers',
    spec: '30×10.5 inch · 3K Twill',
    detail: 'Aerodynamic quick-fold blades for compact transport and quiet lift.',
    x: 32,
    y: 16,
    side: 'left',
  },
  {
    id: 'rtk',
    name: 'Dual RTK GPS Mast',
    spec: '±1 cm Positioning',
    detail: 'Maintains centimeter-accurate autonomous spray swath alignment.',
    x: 50,
    y: 23,
    side: 'right',
  },
  {
    id: 'motors',
    name: '6× Brushless Motors',
    spec: 'IPX6 Sealed · 180KV',
    detail: 'High-torque outrunner motors built for dusty and humid spray sorties.',
    x: 73,
    y: 33,
    side: 'right',
  },
  {
    id: 'fc',
    name: 'Flight Controller Hub',
    spec: 'Dual IMU Redundancy',
    detail: 'Stabilizes heavy liquid slosh during sharp row-end banking turns.',
    x: 50,
    y: 44,
    side: 'left',
  },
  {
    id: 'arms',
    name: 'Carbon Folding Frame',
    spec: '40mm Aerospace Tube',
    detail: 'Tool-free aluminum locking joints fold to one-third footprint in 60 seconds.',
    x: 24,
    y: 41,
    side: 'left',
  },
  {
    id: 'tank',
    name: '20L Quick-Swap Tank',
    spec: 'HDPE · Level Sensor',
    detail: 'Anti-slosh baffled chemical tank with translucent level markings.',
    x: 47,
    y: 66,
    side: 'right',
  },
  {
    id: 'nozzles',
    name: 'Dual Pumps & Nozzles',
    spec: '8 L/min · Anti-Drip',
    detail: 'Precision pressure-compensated misting across a 6–7m effective swath.',
    x: 28,
    y: 65,
    side: 'left',
  },
  {
    id: 'skids',
    name: 'Landing Gear Skids',
    spec: 'Reinforced CF Legs',
    detail: 'Shock-absorbing rubber foot pads clear uneven paddy and dry-land bunds.',
    x: 62,
    y: 86,
    side: 'right',
  },
];

export const RPTO_DECK_CARDS = [
  {
    id: 'cert',
    label: 'DGCA License',
    title: 'Remote Pilot Certificate',
    meta: 'Valid 10 Years · Small Class',
    detail: 'Government-recognized RPC issued through DigitalSky portal upon flight test completion.',
    accent: 'bg-blue-700',
    tag: 'Approved',
  },
  {
    id: 'sim',
    label: 'Days 1–2',
    title: 'Ground School & Simulator',
    meta: '12 Hours Interactive',
    detail: 'Airspace rules, weather, battery safety, emergency drills, and virtual spray passes.',
    accent: 'bg-amber-600',
    tag: 'Module 01',
  },
  {
    id: 'field',
    label: 'Days 3–6',
    title: 'Live Agri Field Sorties',
    meta: 'Hands-on Hexacopter',
    detail: 'Autonomous AB-route mapping, payload calibration, nozzle drift tests, and night checks.',
    accent: 'bg-emerald-700',
    tag: 'Module 02',
  },
  {
    id: 'eval',
    label: 'Day 7',
    title: 'Skill Check & Logbook',
    meta: 'Instructor Sign-off',
    detail: 'Final practical flight evaluation and verified pilot logbook entry ready for commercial work.',
    accent: 'bg-slate-800',
    tag: 'Module 03',
  },
];

export const SERVICE_HUBS: ServiceHub[] = [
  {
    id: 'delhi',
    city: 'Delhi',
    state: 'North Hub',
    px: 37,
    py: 30,
    labelSide: 'right',
    turnaround: '24–48 hrs',
    services: 'Warranty repairs, RTK calibration, motor rebuilds',
    phone: '+91 11 4082 1190',
  },
  {
    id: 'mumbai',
    city: 'Mumbai',
    state: 'Maharashtra',
    px: 25,
    py: 59,
    labelSide: 'left',
    turnaround: '24 hrs',
    services: 'Battery cell testing, BMS replacement, spare dispatch',
    phone: '+91 22 6120 4480',
  },
  {
    id: 'warangal',
    city: 'Warangal',
    state: 'Telangana',
    px: 44,
    py: 59,
    labelSide: 'top',
    turnaround: 'Same-day',
    services: 'Field pump swap, arm replacement, RPTO fleet AMC',
    phone: '+91 870 245 8821',
    featured: true,
  },
  {
    id: 'hyderabad',
    city: 'Hyderabad',
    state: 'Telangana',
    px: 39,
    py: 67,
    labelSide: 'bottom',
    turnaround: 'Same-day',
    services: 'Flagship diagnostics, flight controller bench, AMC hub',
    phone: '+91 40 6621 3010',
    featured: true,
  },
  {
    id: 'nidadavole',
    city: 'East Godavari',
    state: 'Andhra Pradesh',
    px: 52,
    py: 69,
    labelSide: 'right',
    turnaround: '24 hrs',
    services: 'Agri nozzle servicing, crop-season loaner battery pool',
    phone: '+91 8813 221 904',
    featured: true,
  },
  {
    id: 'bengaluru',
    city: 'Bengaluru',
    state: 'Karnataka',
    px: 36,
    py: 79,
    labelSide: 'left',
    turnaround: '24 hrs',
    services: 'Avionics repair lab, ESC diagnostics, firmware upgrades',
    phone: '+91 80 4129 7740',
  },
  {
    id: 'chennai',
    city: 'Chennai',
    state: 'Tamil Nadu',
    px: 45,
    py: 81,
    labelSide: 'right',
    turnaround: '24–48 hrs',
    services: 'Anti-corrosion overhaul, coastal seal inspection',
    phone: '+91 44 2815 6200',
  },
];

export const COMPARE_DRONES: [DroneCompareItem, DroneCompareItem] = [
  {
    id: 'agri-10l',
    name: 'KisanAir 10L Compact',
    subtitle: 'Small & mid-size farms',
    tank: '10 L',
    flightTime: '22 min',
    payload: '10 kg',
    coverage: '4–5 ha / hr',
    sprayWidth: '4.5 m',
    waterproof: 'IP65',
    battery: '12S 16Ah',
    price: '₹3,85,000',
    image: IMAGES.agriDroneHex,
    tint: 'from-white to-[#f5f5f7]',
  },
  {
    id: 'agri-20l',
    name: 'AgroHex 20L Pro',
    subtitle: 'Commercial & FPO fleets',
    tank: '20 L',
    flightTime: '32 min',
    payload: '25 kg',
    coverage: '10 ha / hr',
    sprayWidth: '7.0 m',
    waterproof: 'IP67',
    battery: '14S 22Ah',
    price: '₹5,49,000',
    image: IMAGES.droneExploded,
    tint: 'from-white to-[#f2f2f4]',
  },
];

export const SPARE_PARTS: SparePartItem[] = [
  {
    id: 'sp-nozzle',
    name: 'Agri Nozzle Kit',
    sku: 'NZ-08-SS',
    price: 2450,
    stock: 'In stock',
    category: 'Spraying',
    iconType: 'nozzle',
  },
  {
    id: 'sp-motor',
    name: 'Brushless Motor',
    sku: 'MT-180KV',
    price: 11800,
    stock: 'In stock',
    category: 'Propulsion',
    iconType: 'motor',
  },
  {
    id: 'sp-pump',
    name: 'High-Pressure Pump',
    sku: 'PM-8LPM',
    price: 6900,
    stock: 'In stock',
    category: 'Spraying',
    iconType: 'pump',
  },
  {
    id: 'sp-prop',
    name: 'CF Propellers (Pair)',
    sku: 'PR-3010CF',
    price: 4200,
    stock: 'In stock',
    category: 'Propulsion',
    iconType: 'propeller',
  },
  {
    id: 'sp-fc',
    name: 'Flight Controller',
    sku: 'FC-DUAL-IMU',
    price: 28500,
    stock: 'Low stock',
    category: 'Avionics',
    iconType: 'fc',
  },
  {
    id: 'sp-esc',
    name: '60A FOC ESC Module',
    sku: 'ESC-60A-14S',
    price: 5400,
    stock: 'In stock',
    category: 'Power',
    iconType: 'esc',
  },
  {
    id: 'sp-rtk',
    name: 'RTK GPS Antenna',
    sku: 'RTK-L1L2',
    price: 14900,
    stock: 'In stock',
    category: 'Avionics',
    iconType: 'rtk',
  },
  {
    id: 'sp-skid',
    name: 'Landing Gear Skid',
    sku: 'LG-CF-T20',
    price: 3800,
    stock: 'In stock',
    category: 'Frame',
    iconType: 'skid',
  },
];

export interface FeaturedDroneItem {
  id: string;
  brand: string;
  name: string;
  subtitle: string;
  verified?: boolean;
  price: number;
  priceLabel: string;
  image: string;
  manufactured: string;
  summary: string;
  droneType: string;
  motorType: string;
  flightTime: string;
  payload: string;
  coverage: string;
  waterproof: string;
  faq: { q: string; a: string }[];
}

export interface BrandStoreLocation {
  id: string;
  city: string;
  state: string;
  address: string;
  phone: string;
  hours: string;
  px: number;
  py: number;
  labelSide: 'left' | 'right' | 'top' | 'bottom';
}

export interface ShopBrandItem {
  id: string;
  name: string;
  tagline: string;
  storeCount: number;
  accent: string;
  stores: BrandStoreLocation[];
}

export const FEATURED_DRONES: FeaturedDroneItem[] = [
  {
    id: 'feat-raptor',
    brand: 'SYFERO',
    name: 'RAPTOR',
    subtitle: 'VKV9 · 20L Hexacopter',
    verified: true,
    price: 549000,
    priceLabel: '₹5,49,000',
    image: IMAGES.agriDroneHex,
    manufactured: 'India',
    summary:
      'Heavy-duty 20L agricultural spraying hexacopter built for fast uniform misting across paddy, cotton, and orchard fields.',
    droneType: 'Hexacopter (6 Propellers)',
    motorType: 'High-torque IPX6 brushless DC motor',
    flightTime: '32 min',
    payload: '20 L / 25 kg',
    coverage: '10 ha / hr',
    waterproof: 'IP67',
    faq: [
      { q: 'Does it include DGCA Type Certificate?', a: 'Yes, supplied with valid UIN registration assistance and DigitalSky compliance papers.' },
      { q: 'What battery pack powers RAPTOR?', a: 'Dual hot-swap 14S 22,000 mAh smart LiPo packs with fast field charger support.' },
    ],
  },
  {
    id: 'feat-shankar',
    brand: 'ESHMA',
    name: 'ShankarAgri10',
    subtitle: 'CUBE · 10L Compact',
    verified: true,
    price: 385000,
    priceLabel: '₹3,85,000',
    image: IMAGES.shankarAgri10,
    manufactured: 'India',
    summary:
      'Designed for high-precision autonomous agricultural spraying and crop monitoring on small to medium farms.',
    droneType: 'Hexacopter (6 Propellers)',
    motorType: 'High-torque brushless DC motor',
    flightTime: '24 min',
    payload: '10 L / 12 kg',
    coverage: '5 ha / hr',
    waterproof: 'IP65',
    faq: [
      { q: 'Can one operator transport it easily?', a: 'Folding carbon arms fit inside a standard hatchback boot and assemble in 60 seconds.' },
      { q: 'Is RTK precision supported?', a: 'Yes, plug-and-play dual L1/L2 RTK dome maintains ±1 cm row alignment.' },
    ],
  },
  {
    id: 'feat-subo',
    brand: 'THANDA',
    name: 'SUBO 60',
    subtitle: 'PIXHAWK · 16L Dual',
    verified: true,
    price: 465000,
    priceLabel: '₹4,65,000',
    image: IMAGES.subo60,
    manufactured: 'India',
    summary:
      'All-weather dual-boom sprayer engineered with terrain-following radar for undulating farmland and orchards.',
    droneType: 'Heavy Coaxial Octo/Hexa',
    motorType: 'Sealed FOC brushless DC motor',
    flightTime: '28 min',
    payload: '16 L / 20 kg',
    coverage: '8 ha / hr',
    waterproof: 'IP66',
    faq: [
      { q: 'Does it adjust height over sloped crops?', a: 'Yes, millimeter-wave terrain radar maintains steady 2–3m spray clearance automatically.' },
      { q: 'What is the warranty period?', a: '1-year airframe & avionics warranty backed by 7 pan-India service hubs.' },
    ],
  },
  {
    id: 'feat-agrohex',
    brand: 'KASTUR',
    name: 'AgroHex Spray X',
    subtitle: 'DUAL NOZZLE · 20L',
    verified: true,
    price: 595000,
    priceLabel: '₹5,95,000',
    image: IMAGES.sprayDroneCutout,
    manufactured: 'India',
    summary:
      'Commercial fleet sprayer featuring twin high-pressure misting nozzles and rapid battery-swap rails.',
    droneType: 'Heavy Agri Sprayer',
    motorType: '180KV high-efficiency brushless motor',
    flightTime: '30 min',
    payload: '20 L / 25 kg',
    coverage: '10.5 ha / hr',
    waterproof: 'IP67',
    faq: [
      { q: 'How fine is the spray mist?', a: 'Centrifugal pressure-regulated nozzles adjust droplet size from 90 to 250 microns.' },
      { q: 'Are Telugu field training sessions available?', a: 'Yes, certified 5–7 day onboarding is included via our Warangal & Hyderabad RPTO hubs.' },
    ],
  },
];

const MASTER_STORES: Record<string, BrandStoreLocation> = {
  delhi: {
    id: 'delhi',
    city: 'Delhi',
    state: 'Delhi NCR',
    address: 'Plot 14, Aero Tech Park, Dwarka Sec-21, New Delhi',
    phone: '+91 11 4082 1190',
    hours: 'Mon–Sat · 9:30 AM – 6:30 PM',
    px: 37,
    py: 30,
    labelSide: 'right',
  },
  mumbai: {
    id: 'mumbai',
    city: 'Mumbai',
    state: 'Maharashtra',
    address: 'Unit 402, Navi Agro Park, Vashi, Mumbai',
    phone: '+91 22 6120 4480',
    hours: 'Mon–Sat · 9:00 AM – 6:00 PM',
    px: 25,
    py: 58,
    labelSide: 'left',
  },
  pune: {
    id: 'pune',
    city: 'Pune',
    state: 'Maharashtra',
    address: 'Hinjewadi Phase-2, Agri Robotics Hub, Pune',
    phone: '+91 20 6721 5510',
    hours: 'Mon–Sat · 9:30 AM – 6:30 PM',
    px: 29,
    py: 65,
    labelSide: 'left',
  },
  hyderabad: {
    id: 'hyderabad',
    city: 'Hyderabad',
    state: 'Telangana',
    address: 'Survey 88, Gachibowli Drone Square, Hyderabad',
    phone: '+91 40 6621 3010',
    hours: 'Mon–Sun · 9:00 AM – 7:00 PM',
    px: 39,
    py: 67,
    labelSide: 'bottom',
  },
  warangal: {
    id: 'warangal',
    city: 'Warangal',
    state: 'Telangana',
    address: 'Dharmaram Main Road, Geesugonda, Warangal',
    phone: '+91 870 245 8821',
    hours: 'Mon–Sat · 8:30 AM – 6:00 PM',
    px: 44,
    py: 59,
    labelSide: 'top',
  },
  eastgodavari: {
    id: 'eastgodavari',
    city: 'East Godavari',
    state: 'Andhra Pradesh',
    address: 'NH-16 Service Zone, Nidadavole, East Godavari',
    phone: '+91 8813 221 904',
    hours: 'Mon–Sat · 9:00 AM – 6:00 PM',
    px: 52,
    py: 69,
    labelSide: 'right',
  },
  bengaluru: {
    id: 'bengaluru',
    city: 'Bengaluru',
    state: 'Karnataka',
    address: 'Aerospace SEZ, Devanahalli, Bengaluru',
    phone: '+91 80 4129 7740',
    hours: 'Mon–Sat · 9:30 AM – 6:30 PM',
    px: 36,
    py: 79,
    labelSide: 'left',
  },
};

export const SHOP_BRANDS: ShopBrandItem[] = [
  {
    id: 'syfero',
    name: 'SYFERO',
    tagline: '20L Heavy Sprayers',
    storeCount: 5,
    accent: 'from-[#18181b] to-[#3f3f46]',
    stores: [
      MASTER_STORES.delhi,
      MASTER_STORES.mumbai,
      MASTER_STORES.pune,
      MASTER_STORES.hyderabad,
      MASTER_STORES.bengaluru,
    ],
  },
  {
    id: 'eshma',
    name: 'ESHMA',
    tagline: 'Compact Agri Series',
    storeCount: 4,
    accent: 'from-[#27272a] to-[#52525b]',
    stores: [
      MASTER_STORES.hyderabad,
      MASTER_STORES.warangal,
      MASTER_STORES.eastgodavari,
      MASTER_STORES.bengaluru,
    ],
  },
  {
    id: 'thanda',
    name: 'THANDA',
    tagline: 'Dual-Boom Radar Drones',
    storeCount: 4,
    accent: 'from-[#09090b] to-[#27272a]',
    stores: [
      MASTER_STORES.delhi,
      MASTER_STORES.pune,
      MASTER_STORES.hyderabad,
      MASTER_STORES.mumbai,
    ],
  },
  {
    id: 'kastur',
    name: 'KASTUR',
    tagline: 'Telangana Fleet Experts',
    storeCount: 3,
    accent: 'from-[#18181b] to-[#52525b]',
    stores: [
      MASTER_STORES.warangal,
      MASTER_STORES.hyderabad,
      MASTER_STORES.eastgodavari,
    ],
  },
  {
    id: 'pavaman',
    name: 'PAVAMAN',
    tagline: 'DGCA Certified Fleet',
    storeCount: 5,
    accent: 'from-[#27272a] to-[#71717a]',
    stores: [
      MASTER_STORES.delhi,
      MASTER_STORES.hyderabad,
      MASTER_STORES.eastgodavari,
      MASTER_STORES.bengaluru,
      MASTER_STORES.mumbai,
    ],
  },
];

export const SPOTLIGHT_PROGRAMS: SpotlightProgram[] = [
  {
    id: 'pavaman',
    org: 'Pavaman Aviation',
    shortBrand: 'Pavaman',
    headline: 'DGCA-approved RPTO',
    location: 'Hyderabad, Telangana',
    duration: '5–7 Days',
    image: IMAGES.spotlightPavaman,
    overlayStyle: 'pavaman',
    approvalCode: 'RPTO-TS-004',
    maxPayload: '25 KG',
    flightHours: '18 Hrs',
    batchSize: '15 Pilots',
    certification: 'DGCA Small',
    coverage: '10 ha / hr',
    nextBatch: 'Every Monday',
    fee: '₹35,000',
    highlights: [
      'Hands-on agricultural hexacopter flight training over live farmland',
      'DGCA-certified instructors with simulator & emergency drills',
      'End-to-end DigitalSky Remote Pilot Certificate filing support',
    ],
  },
  {
    id: 'sag',
    org: 'Samatulana Antarjala Gathaka Pvt. Ltd.',
    shortBrand: 'SAG',
    headline: 'DGCA-approved RPTO',
    location: 'Nidadavole, East Godavari',
    duration: '5–8 Days',
    image: IMAGES.spotlightSag,
    overlayStyle: 'sag',
    approvalCode: 'RPTO-AP-001',
    maxPayload: '25 KG',
    flightHours: '20 Hrs',
    batchSize: '12 Pilots',
    certification: 'DGCA Small',
    coverage: '10 ha / hr',
    nextBatch: '26 Dec 2026',
    fee: '₹32,000',
    highlights: [
      'Dedicated rural East Godavari airfield built for paddy & orchard spraying',
      'Small batch size ensures extended solo stick-time per trainee',
      'Includes battery safety, pump calibration & routine field maintenance',
    ],
  },
  {
    id: 'kastur',
    org: 'Kastur Drones',
    shortBrand: 'Kastur',
    headline: 'DGCA-authorized RPTO',
    location: 'Dharmaram, Geesugonda, Warangal',
    duration: '5–7 Days',
    image: IMAGES.spotlightKastur,
    overlayStyle: 'kastur',
    approvalCode: 'RPTO-TS-011',
    maxPayload: '20 KG',
    flightHours: '16 Hrs',
    batchSize: '14 Pilots',
    certification: 'DGCA Small',
    coverage: '8 ha / hr',
    nextBatch: '28 Dec 2026',
    fee: '₹30,000',
    highlights: [
      'Practical autonomous mapping & route-planning sorties in Warangal',
      'Placement connect with Telangana FPOs and custom hiring centers',
      'Accommodation guidance and Telugu / English classroom instruction',
    ],
  },
];
