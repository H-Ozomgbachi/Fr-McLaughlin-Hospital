// =====================================================
// Navigation Configuration
// =====================================================

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
  external?: boolean;
}

export const publicNavigation: NavItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'Services',
    href: '/services',
    children: [
      { label: 'Emergency Care', href: '/services/emergency-care' },
      { label: 'Outpatient Services', href: '/services/outpatient' },
      { label: 'Surgical Services', href: '/services/surgical' },
      { label: 'Diagnostic Imaging', href: '/services/imaging' },
      { label: 'Laboratory', href: '/services/laboratory' },
    ],
  },
  {
    label: 'About',
    href: '/about',
    children: [
      { label: 'Our Story', href: '/about/our-story' },
      { label: 'Leadership', href: '/about/leadership' },
      { label: 'Careers', href: '/about/careers' },
    ],
  },
  { label: 'Patients & Visitors', href: '/patients' },
  { label: 'Contact', href: '/contact' },
];

export const portalNavigation: NavItem[] = [
  { label: 'Dashboard', href: '/dashboard' },
  { label: 'Appointments', href: '/appointments' },
  { label: 'Medical Records', href: '/records' },
  { label: 'Messages', href: '/messages' },
  { label: 'Billing', href: '/billing' },
  { label: 'Profile', href: '/profile' },
];

export const adminNavigation: NavItem[] = [
  { label: 'Dashboard', href: '/dashboard' },
  { label: 'Users', href: '/users' },
  { label: 'Departments', href: '/departments' },
  { label: 'Staff', href: '/staff' },
  { label: 'Appointments', href: '/appointments' },
  { label: 'Reports', href: '/reports' },
  { label: 'Settings', href: '/settings' },
];
