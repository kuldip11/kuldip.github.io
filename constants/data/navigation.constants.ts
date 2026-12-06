import { ROUTES } from '@/constants/routes';

export const mainNavigation = [
  { label: 'Work', href: ROUTES.homeWork },
  { label: 'Experience', href: ROUTES.homeExperience },
  { label: 'Contact', href: '/#contact' },
] as const;

export const footerNavigation = mainNavigation;
