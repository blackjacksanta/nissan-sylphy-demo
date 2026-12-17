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
  spokeStyle: 'gunmetal' | 'turbine' | 'multispoke';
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
    id: 'pearl-white',
    name: 'Pearl White',
    code: 'QAB / B17',
    hex: '#F0ECE3',
    metallic: 0.34,
    roughness: 0.15,
    clearcoat: 1.0,
    priceDelta: 0,
  },
  {
    id: 'obsidian-black',
    name: 'Obsidian Black',
    code: 'KH3 / B17',
    hex: '#101215',
    metallic: 0.65,
    roughness: 0.14,
    clearcoat: 1.0,
    priceDelta: 300,
  },
  {
    id: 'gun-metallic',
    name: 'Gun Metallic',
    code: 'KAD / B17',
    hex: '#464C54',
    metallic: 0.78,
    roughness: 0.2,
    clearcoat: 1.0,
    priceDelta: 350,
  },
  {
    id: 'radiant-red',
    name: 'Radiant Red',
    code: 'NBA / B17',
    hex: '#8A121C',
    metallic: 0.72,
    roughness: 0.18,
    clearcoat: 1.0,
    priceDelta: 550,
  },
];

export const WHEEL_OPTIONS: WheelOption[] = [
  {
    id: 'gunmetal-17',
    name: '17" Multi-Spoke Gunmetal',
    size: '17 × 7.0J',
    finish: 'Machined Gunmetal',
    spokeStyle: 'gunmetal',
    rimColor: '#565C64',
    accentColor: '#1E2126',
    priceDelta: 0,
  },
  {
    id: 'turbine-17',
    name: '17" Machined Turbine',
    size: '17 × 7.0J',
    finish: 'Diamond-Cut Silver',
    spokeStyle: 'turbine',
    rimColor: '#C8CCD0',
    accentColor: '#25292E',
    priceDelta: 750,
  },
  {
    id: 'multispoke-18',
    name: '18" Titanium Multi-Spoke',
    size: '18 × 7.5J',
    finish: 'Brushed Champagne Silver',
    spokeStyle: 'multispoke',
    rimColor: '#DDD9CE',
    accentColor: '#2A2E34',
    priceDelta: 1250,
  },
];

export const TRIM_OPTIONS: TrimOption[] = [
  {
    id: 'sylphy-16e',
    name: 'Sylphy 1.6 E',
    subtitle: 'B17 Executive Standard',
    engine: '1.6L Dual-Injector HR16DE',
    power: '116 HP',
    torque: '154 NM',
    transmission: 'Xtronic CVT',
    basePrice: 24900,
    highlights: [
      'Trapezoidal Chrome Grille & LED Signature Strip',
      '1.6L Dual-Injector Powertrain',
      '0.29 Cd Aerodynamic Body Shell',
    ],
  },
  {
    id: 'sylphy-16v',
    name: 'Sylphy 1.6 V',
    subtitle: 'Refined Touring Grade',
    engine: '1.6L Dual-Injector HR16DE',
    power: '116 HP',
    torque: '154 NM',
    transmission: 'Xtronic CVT',
    basePrice: 26800,
    highlights: [
      'Projector Headlights with LED Accent Strips',
      'Front Fog Lamps with Dark Bezels',
      'Dual-Zone Automatic Climate Control',
    ],
  },
  {
    id: 'sylphy-16sv',
    name: 'Sylphy 1.6 SV',
    subtitle: 'B17 Aero Flagship (As Shown)',
    engine: '1.6L Dual-Injector HR16DE',
    power: '116 HP',
    torque: '154 NM',
    transmission: 'Xtronic CVT',
    basePrice: 28900,
    highlights: [
      'Aerodynamic Side Skirts & Rear Spoiler w/ LED Stop Lamp',
      'Multi-Spoke Gunmetal Alloy Wheels',
      'Wraparound LED Taillights & Chrome Trunk Garnish',
    ],
  },
];

export const STORY_CHAPTERS: ChapterInfo[] = [
  {
    id: 'emergence',
    index: '01',
    title: 'Emergence',
    subtitle: 'B17 Pearl White Silhouette',
    description:
      'Finished in Pearl White metallic clear-coat, the Nissan Sylphy (B17) emerges from obsidian shadow as overhead softboxes trace its sculpted beltline.',
  },
  {
    id: 'optics',
    index: '02',
    title: 'Signature Optics & Fascia',
    subtitle: 'Front Grille to Wraparound Tail',
    description:
      'Swept-back projector headlights with LED signature accent strips flank the trapezoidal chrome grille, flowing back to wraparound taillights and decklid spoiler.',
  },
  {
    id: 'exploded',
    index: '03',
    title: 'Deconstructed',
    subtitle: 'Precision Architecture',
    description:
      'Every subsystem separates cleanly: sculpted B17 body shell, acoustic cabin cell, rigid chassis floorpan, suspension, and powertrain.',
  },
  {
    id: 'annotations',
    index: '04',
    title: 'Engineering Telemetry',
    subtitle: 'Component Breakdown',
    description:
      'Engineered for effortless composure—pairing the 1.6L Dual-Injector HR16DE with Xtronic CVT and 0.29 Cd aerodynamics.',
  },
  {
    id: 'powertrain',
    index: '05',
    title: 'Powertrain Core',
    subtitle: '1.6L Dual-Injector & Xtronic CVT',
    description:
      'Dual-injector atomization delivers 116 HP and 154 NM through a wide-ratio Xtronic CVT for seamless, whisper-quiet acceleration.',
  },
  {
    id: 'aerodynamics',
    index: '06',
    title: 'Aerodynamic Flow',
    subtitle: '0.29 Cd Drag Coefficient',
    description:
      'Laminar airflow glides over the swept windshield, aerodynamic side skirts, and rear decklid spoiler to suppress wind noise inside the cabin.',
  },
  {
    id: 'reassembly',
    index: '07',
    title: 'Unified Form',
    subtitle: 'Tolerance & Harmony',
    description:
      'Every mechanical layer locks back onto the chassis with sub-millimeter panel alignment and cohesive B17 proportions.',
  },
  {
    id: 'configurator',
    index: '08',
    title: 'Bespoke Specification',
    subtitle: 'Exterior & Wheel Studio',
    description:
      'Select your clear-coat metallic finish and multi-spoke alloy wheel geometry under calibrated studio lighting.',
  },
];

export const TECH_ANNOTATIONS: TechAnnotation[] = [
  {
    id: 'engine',
    code: 'PWR-01',
    label: '1.6L Dual-Injector Engine',
    metric: '116 HP // 154 NM',
    detail: 'Twin-injector port atomization for refined response & thermal efficiency.',
    position: [1.38, 0.72, 0.0],
    align: 'right',
  },
  {
    id: 'cvt',
    code: 'TRN-02',
    label: 'Xtronic CVT Architecture',
    metric: 'Stepless Adaptive Ratio',
    detail: 'Auxiliary planetary gearbox delivering smooth low-end launch & highway poise.',
    position: [0.65, 0.18, 0.35],
    align: 'right',
  },
  {
    id: 'aero',
    code: 'AER-03',
    label: 'B17 Aerodynamic Shell',
    metric: '0.29 Cd Drag Coefficient',
    detail: 'Integrated decklid spoiler, aero side skirts & acoustic windshield.',
    position: [-0.25, 1.55, 0.0],
    align: 'left',
  },
  {
    id: 'suspension',
    code: 'SUS-04',
    label: 'Tuned Chassis & Suspension',
    metric: '17" Gunmetal Alloy',
    detail: 'MacPherson front struts with torsion-beam stability for executive ride comfort.',
    position: [-1.45, 0.25, 0.72],
    align: 'left',
  },
];

export const PERFORMANCE_METRICS = [
  { label: 'Peak Output', value: 116, decimals: 0, unit: 'HP' },
  { label: 'Peak Torque', value: 154, decimals: 0, unit: 'NM' },
  { label: 'Drag Coefficient', value: 0.29, decimals: 2, unit: 'Cd' },
  { label: 'Cabin Acoustic Floor', value: 34, decimals: 0, unit: 'dB' },
];
