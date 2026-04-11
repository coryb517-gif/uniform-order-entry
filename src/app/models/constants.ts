import { Package } from './config.model';

// Default locations
export const DEFAULT_LOCATIONS = [
  'Auburn Hills', 'Clinton Twp', 'Detroit', 'Flint', 'Hamtramck',
  'Indianapolis', 'Pontiac', 'Romulus', 'Saginaw', 'Sterling Heights', 'Toledo', 'Wayne'
];

// Default cost centers by location
export const DEFAULT_COST_CENTERS: { [location: string]: string[] } = {
  'Flint': [
    '60022 Sanitation Spec Flint', '60012 Res Refuse Spec Flint', '50010 Rolloff Refuse Spec',
    '70012 FEL Refuse Spec Flint', '50012 RO Refuse Spec Flint', '60042 Resi Indirect Hourly Flint',
    '90042 Maint Indirect Hourly'
  ],
  'Auburn Hills': [
    '90043 Maintenance Hourly', '60013 Residential Refuse Spc', '60023 Sanitation Spc North Det',
    '50010 Roll Off Refuse Spc', '70010 Front Load Refuse Spc', '70013 FEL Refuse Spec',
    '60043 Resi Indirect Hourly Brown Rd', '60014 Residential Refuse Spc'
  ],
  'Romulus': [
    '60041 Resi Indirect Hourly Romulus', '60011 Residential Refuse Specialist',
    '55010 HH Refuse Specialist', '70010 Front Load Refuse Specialist',
    '60021 Sanitation Specialist Romulus', '50010 Roll Off Refuse Specialist',
    '82010 TS Hauling-Drivers TLC', '55010 Roll Off-Drivers TLC',
    '91040 Maintenance', '90040 Maintenance', '90041 Maint Hourly Romulus'
  ],
  'Saginaw': [
    '60014 Resi Refuse Spec Saginaw', '70014 FEL Refuse Spec Saginaw',
    '60024 Sanitation Spec Saginaw', '90044 Maintenance'
  ],
  'Hamtramck': [
    '90040 Maintenance', '90045 Maint Hourly Ham', '60015 Resi Refuse Specialist',
    '60040 Resi Indirect Hourly Detroit', 'Wolverine', '60025 Resi Sanitation Spec Ham',
    '70010 Front Load Refuse Specialist', '82010 TS Hauling-Drivers TLC',
    '50010 Roll Off Refuse Specialist', '60025 Sanitation Specialist',
    '60045 Resi Indirect Hourly Ham', '70040 Front Load Indirect Hourly'
  ],
  'Wayne': [
    'Managers', '60019 Residential Refuse Specialist', '60029 Residential Sani Specialist',
    '70019 FEL Refuse Spec Wayne', '60049 Resi Indirect Hourly Wayne', '90049 Maintenance Wayne'
  ],
  'Indianapolis': [
    '92040 Maint Hourly Indy', '72040 Indirect Hourly Indy', '52010 Roll Off Refuse Spec Indy',
    '72010 FEL Refuse Spec Indy', '62010 Resi Refuse Spec Indy',
    '62040 Resi Indirect Hourly Indy', '62020 Sanitation Spec Indy'
  ],
  'Pontiac': [
    '85038 Pontiac Direct Hourly', '82018 TS Hauling Refuse Spec'
  ],
  'Toledo': [
    '73010 FEL Refuse Spec Toledo', '53010 RO Refuse Spec Toledo', '93040 Maintenance Toledo'
  ],
  'Sterling Heights': [
    '90047 Maintenance SH', '60017 Resi Refuse Spec SH', '60027 Sanitation Spec SH',
    '60018 Resi Refuse Spec SH', '50017 RO Refuse Spec SH', '70017 FEL Refuse Spec SH',
    '60047 Resi Indirect Hourly SH'
  ],
  'Detroit': [
    '81030 JFONS Direct Hourly', '81040 JFONS Indirect Hourly',
    '60020 Sanitation Specialist Detroit', '60010 Residential Refuse Specialist',
    '60050 Residential Salaried Detroit', '60013 Residential Refuse Specialist'
  ],
  'Clinton Twp': []
};

// Default packages
export const DEFAULT_PACKAGES: Package[] = [
  {
    name: 'Driver (Refuse)',
    items: [
      { code: 'PT20EN', desc: 'Pant Blend Envis', qty: 12, sizeType: 'pant' },
      { code: 'SP14EN', desc: 'Shirt Blend LS Envis', qty: 6, sizeType: 'shirt' },
      { code: 'SP24EN', desc: 'Shirt Blend SS Envis', qty: 6, sizeType: 'shirt' },
      { code: 'JT50EN', desc: 'Jacket Lined Envis', qty: 2, sizeType: 'jacket' }
    ]
  },
  {
    name: 'Loader (Sanitation)',
    items: [
      { code: 'PT20EN', desc: 'Pant Blend Envis', qty: 12, sizeType: 'pant' },
      { code: 'SP14EN', desc: 'Shirt Blend LS Envis', qty: 6, sizeType: 'shirt' },
      { code: 'SP24EN', desc: 'Shirt Blend SS Envis', qty: 6, sizeType: 'shirt' },
      { code: 'JT50EN', desc: 'Jacket Lined Envis', qty: 2, sizeType: 'jacket' }
    ]
  },
  {
    name: 'Mech./Maint./TrSta (JFONS)',
    items: [
      { code: 'PT20EN', desc: 'Pant Blend Envis', qty: 12, sizeType: 'pant' },
      { code: 'SP14EN', desc: 'Shirt Blend LS Envis', qty: 12, sizeType: 'shirt' },
      { code: '763H', desc: 'Jacket Duck Hood', qty: 2, sizeType: 'jacket' },
      { code: 'CC14NV', desc: 'Coverall Cotton', qty: 2, sizeType: 'coverall' }
    ]
  },
  {
    name: 'Welder',
    items: [
      { code: 'QP14NE', desc: 'Pant FR Envis', qty: 12, sizeType: 'pant' },
      { code: 'QS40NE', desc: 'Shirt FR Envis', qty: 12, sizeType: 'shirt' },
      { code: 'CECTNV', desc: 'Coverall FR', qty: 2, sizeType: 'coverall' },
      { code: '763H', desc: 'Jacket Duck Hood', qty: 2, sizeType: 'jacket' }
    ]
  },
  {
    name: 'Managers',
    items: [
      { code: 'PT20EN', desc: 'Pant Blend Envis', qty: 4, sizeType: 'pant' },
      { code: 'SP14EN', desc: 'Shirt Blend LS Envis', qty: 2, sizeType: 'shirt' },
      { code: 'SP24EN', desc: 'Shirt Blend SS Envis', qty: 2, sizeType: 'shirt' },
      { code: 'JT50EN', desc: 'Jacket Lined Envis', qty: 1, sizeType: 'jacket' }
    ]
  }
];

// Size options
export const PANT_WAISTS = Array.from({ length: 17 }, (_, i) => String(28 + i * 2));
export const PANT_INSEAMS = Array.from({ length: 5 }, (_, i) => String(28 + i * 2));
export const SHIRT_SIZES = ['XS', 'SM', 'MD', 'LG', 'XL', '2XL', '3XL', '4XL', '5XL', '6XL'];
export const LENGTHS = ['Regular', 'Tall'];
export const COVERALL_SIZES = Array.from({ length: 12 }, (_, i) => String(36 + i * 2));

// Admin
export const ADMIN_PASSWORD = '1893';

// Storage keys
export const STORAGE_KEYS = {
  orders: 'pw-orders',
  config: 'pw-config',
  counter: 'pw-counter'
};

// Color scheme
export const COLORS = {
  bg: '#f1f5f9',
  card: '#ffffff',
  border: '#e2e8f0',
  primary: '#006838',
  primaryHover: '#007a42',
  text: '#1e293b',
  textMuted: '#64748b',
  accent: '#00894a',
  danger: '#dc2626',
  dangerBg: '#fef2f2',
  successBg: '#f0fdf4',
  navBg: '#006838',
  navText: '#cbd5e1'
};
