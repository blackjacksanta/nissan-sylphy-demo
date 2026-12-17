export interface PaintOption {
  id: string;
  name: string;
  code: string;
  hex: string;
  metallic: number;
  roughness: number;
  clearcoat: number;
  priceDelta: number;
}

export interface WheelOption {
  id: string;
  name: string;
  size: string;
  finish: string;
  spokeStyle: 'turbine' | 'forged' | 'multispoke';
  rimColor: string;
  accentColor: string;
  priceDelta: number;
}

export interface TrimOption {
  id: string;
  name: string;
  subtitle: string;
  engine: string;
  power: string;
  torque: string;
  transmission: string;
  basePrice: number;
  highlights: string[];
}

export interface ChapterInfo {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface TechAnnotation {
  id: string;
  code: string;
  label: string;
  metric: string;
  detail: string;
  position: [number, number, number];
  align: 'left' | 'right';
}

export const PAINT_OPTIONS: PaintOption[] = [
  {
    id: 'gun-metallic',
    name: 'Gun Metallic',
    code: 'KAD / S-01',
    hex: '#464C54',
    metallic: 0.78,
    roughness: 0.2,
    clearcoat: 1.0,
    priceDelta: 0,
  },
  {
    id: 'pearl-white',
    name: 'Pearl White',
    code: 'QAB / S-02',
    hex: '#EAE7DF',
    metallic: 0.35,
    roughness: 0.16,
    clearcoat: 1.0,
    priceDelta: 450,
  },
  {
    id: 'obsidian-black',
    name: 'Obsidian Black',
    code: 'KH3 / S-03',
    hex: '#111215',
    metallic: 0.65,
    roughness: 0.14,
    clearcoat: 1.0,
    priceDelta: 300,
  },
  {
    id: 'radiant-red',
    name: 'Radiant Red',
    code: 'NBA / S-04',
    hex: '#8A121C',
    metallic: 0.72,
    roughness: 0.18,
    clearcoat: 1.0,
    priceDelta: 650,
  },
];

export const WHEEL_OPTIONS: WheelOption[] = [
  {
    id: 'turbine-17',
    name: '17" Machined Turbine',
    size: '17 × 7.0J',
    finish: 'Diamond-Cut Titanium',
    spokeStyle: 'turbine',
    rimColor: '#B8BFC7',
    accentColor: '#1E2126',
    priceDelta: 0,
  },
  {
    id: 'forged-18',
    name: '18" Dark Forged Aero',
    size: '18 × 7.5J',
    finish: 'Satin Gunmetal',
    spokeStyle: 'forged',
    rimColor: '#3D4249',
    accentColor: '#101215',
    priceDelta: 1200,
  },
  {
    id: 'multispoke-18',
    name: '18" Titanium Multi-Spoke',
    size: '18 × 7.5J',
    finish: 'Brushed Silver',
    spokeStyle: 'multispoke',
    rimColor: '#D4D8DD',
    accentColor: '#2A2E34',
    priceDelta: 1450,
  },
];

export const TRIM_OPTIONS: TrimOption[] = [
  {
    id: 'sylphy-s',
    name: 'Sylphy S',
    subtitle: 'Refined Executive Standard',
    engine: '1.6L Dual-Injector DOHC',
    power: '135 PS',
    torque: '159 Nm',
    transmission: 'Xtronic CVT',
    basePrice: 28900,
    highlights: [
      'Boomerang LED Headlights & Signature DRL',
      'Acoustic Laminated Windshield',
      'Zero-Gravity Ergonomic Seating',
    ],
  },
  {
    id: 'sylphy-sv',
    name: 'Sylphy SV',
    subtitle: 'Precision Touring Edition',
    engine: '1.6L Dual-Injector DOHC',
    power: '135 PS',
    torque: '159 Nm',
    transmission: 'Xtronic CVT w/ D-Step',
    basePrice: 31800,
    highlights: [
      'Intelligent Around View Monitor',
      'Quilted Semi-Aniline Leather Trim',
      'Active Grille Shutter (0.26 Cd)',
    ],
  },
  {
    id: 'sylphy-sr-turbo',
    name: 'Sylphy SR Turbo',
    subtitle: 'Direct-Injection Performance',
    engine: '1.6L DIG Turbocharged',
    power: '190 PS',
    torque: '240 Nm',
    transmission: 'Xtronic CVT-M6 Manual Mode',
    basePrice: 35400,
    highlights: [
      '1.6L DIG-T Twin-Scroll Turbo Powertrain',
      'Sport-Tuned Multi-Link Rear Suspension',
      'Dark Chrome V-Motion Aero Fascia',
    ],
  },
];

export const STORY_CHAPTERS: ChapterInfo[] = [
  {
    id: 'emergence',
    index: '01',
    title: 'Emergence',
    subtitle: 'Sculpted in Shadow',
    description:
      'A low, wide stance engineered with coupe-like proportions. Studio rim light traces the fastback roofline and crisp shoulder crease.',
  },
  {
    id: 'fascia',
    index: '02',
    title: 'V-Motion & Optics',
    subtitle: 'Signature Boomerang LEDs',
    description:
      'Smoked polycarbonate lenses house razor-sharp LED daytime running optics flanking the brushed chrome V-Motion grille.',
  },
  {
    id: 'exploded',
    index: '03',
    title: 'Deconstructed',
    subtitle: 'Precision Architecture',
    description:
      'Every subsystem separates cleanly: high-tensile body shell, acoustic cabin cell, rigid chassis floorpan, suspension, and powertrain.',
  },
  {
    id: 'annotations',
    index: '04',
    title: 'Engineering Telemetry',
    subtitle: 'Component Breakdown',
    description:
      'Engineered for effortless composure—balancing low rotational inertia with class-leading torsional rigidity.',
  },
  {
    id: 'powertrain',
    index: '05',
    title: 'Powertrain Core',
    subtitle: '1.6L DIG Turbo & Xtronic CVT',
    description:
      'Direct-injection turbocharged responsiveness paired with stepless Xtronic CVT ratios for seamless, linear acceleration.',
  },
  {
    id: 'aerodynamics',
    index: '06',
    title: 'Aerodynamic Flow',
    subtitle: '0.26 Cd Drag Coefficient',
    description:
      'Laminar airflow glides over the swept A-pillars and integrated decklid lip, achieving library-quiet 32 dB cabin acoustics.',
  },
  {
    id: 'reassembly',
    index: '07',
    title: 'Unified Form',
    subtitle: 'Tolerance & Harmony',
    description:
      'Sub-millimeter panel alignment locks every mechanical layer back into one cohesive, aerodynamically pure silhouette.',
  },
  {
    id: 'configurator',
    index: '08',
    title: 'Bespoke Specification',
    subtitle: 'Exterior & Wheel Studio',
    description:
      'Select your clear-coat metallic finish and forged alloy wheel geometry under calibrated studio softboxes.',
  },
];

export const TECH_ANNOTATIONS: TechAnnotation[] = [
  {
    id: 'engine',
    code: 'PWR-01',
    label: '1.6L DIG Turbo / Dual-Injector',
    metric: '190 PS · 240 Nm',
    detail: 'Twin-scroll direct injection with sodium-filled exhaust valves.',
    position: [1.38, 0.72, 0.0],
    align: 'right',
  },
  {
    id: 'cvt',
    code: 'TRN-02',
    label: 'Xtronic CVT Architecture',
    metric: '7.0:1 Ratio Span',
    detail: 'D-Step shift logic with ultra-low friction steel belt.',
    position: [0.65, 0.18, 0.35],
    align: 'right',
  },
  {
    id: 'aero',
    code: 'AER-03',
    label: 'Aerodynamic Body Shell',
    metric: '0.26 Cd · 32 dB',
    detail: 'Active grille shutters, flat underbody panels & acoustic glass.',
    position: [-0.25, 1.55, 0.0],
    align: 'left',
  },
  {
    id: 'suspension',
    code: 'SUS-04',
    label: 'Independent Multi-Link',
    metric: 'Monotube Dampers',
    detail: 'High-lateral-stiffness rear geometry for composed cornering.',
    position: [-1.45, 0.25, 0.72],
    align: 'left',
  },
];

export const PERFORMANCE_METRICS = [
  { label: 'Drag Coefficient', value: 0.26, decimals: 2, unit: 'Cd' },
  { label: 'Peak Output (DIG-T)', value: 190, decimals: 0, unit: 'PS' },
  { label: 'Cabin Quietness', value: 32, decimals: 0, unit: 'dB' },
  { label: '0–100 km/h', value: 7.4, decimals: 1, unit: 'sec' },
];
