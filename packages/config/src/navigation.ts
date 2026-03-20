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
      { label: 'General Medicine', href: '/services/general-medicine' },
      { label: 'Surgery', href: '/services/surgery' },
      { label: 'Laboratory Services', href: '/services/laboratory' },
      { label: 'Ultrasound Scan', href: '/services/ultrasound' },
      { label: 'Antenatal Services', href: '/services/antenatal' },
      { label: 'Emergency Care', href: '/services/emergency-care' },
      { label: 'ECG', href: '/services/ecg' },
    ],
  },
  { label: 'About', href: '/about' },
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
