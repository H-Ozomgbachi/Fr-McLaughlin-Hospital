// =====================================================
// Site Configuration Constants
// =====================================================

export const siteConfig = {
  name: 'Fr. McLaughlin Hospital',
  shortName: 'FMH',
  description:
    'Fr. McLaughlin Hospital – Providing compassionate, world-class healthcare to our community with over 50 years of trusted service.',
  url: 'https://www.frmclaughlinhospital.org',
  ogImage: '/images/og-default.jpg',
  creator: 'Fr. McLaughlin Hospital',
  keywords: [
    'hospital',
    'healthcare',
    'medical',
    'Fr. McLaughlin',
    'health services',
    'patient care',
    'emergency care',
  ],
  contact: {
    phone: '+1 (555) 000-0000',
    email: 'info@frmclaughlinhospital.org',
    address: 'Shomolu, Lagos, Nigeria',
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
