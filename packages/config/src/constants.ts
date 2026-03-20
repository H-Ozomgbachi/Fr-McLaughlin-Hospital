// =====================================================
// Site Configuration Constants
// =====================================================

export const siteConfig = {
  name: 'Fr. McLaughlin Hospital',
  shortName: 'FMH',
  description:
    'Fr. McLaughlin Hospital – Providing compassionate, world-class healthcare in Somolu, Lagos. Open 24hrs. General Medicine, Surgery, Laboratory, Ultrasound, Antenatal, Emergency Care & ECG services.',
  url: 'https://www.frmclaughlinhospital.com',
  ogImage: '/images/hospital/outside-view.jpeg',
  creator: 'Fr. McLaughlin Hospital',
  keywords: [
    'hospital in Somolu Lagos',
    'Fr McLaughlin Hospital',
    'healthcare Lagos',
    'emergency care Lagos',
    'surgery Lagos',
    'antenatal care Somolu',
    'laboratory services Lagos',
    'ultrasound scan Lagos',
    'ECG Lagos',
    'general medicine Somolu',
    '24 hour hospital Lagos',
    'hospital near me Lagos',
  ],
  contact: {
    phone: '+2348188449758',
    email: 'info@FrMcLaughlinHospital.com',
    address: '6, Efon Alaye Street, Somolu, Lagos',
  },
  social: {
    twitter: '@FrMcLaughlinHospital',
    facebook: 'https://facebook.com/FrMcLaughlinHospital',
    linkedin: 'https://linkedin.com/company/fr-mclaughlin-hospital',
  },
} as const;

export const apiConfig = {
  baseUrl: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api',
  timeout: 30000,
  retryAttempts: 3,
  retryDelay: 1000,
} as const;

export const authConfig = {
  tokenKey: 'fmh_access_token',
  refreshTokenKey: 'fmh_refresh_token',
  sessionTimeout: 30 * 60 * 1000, // 30 minutes
  refreshThreshold: 5 * 60 * 1000, // 5 minutes before expiry
} as const;

export const paginationDefaults = {
  pageNumber: 1,
  pageSize: 10,
  pageSizeOptions: [5, 10, 20, 50, 100] as const,
} as const;
