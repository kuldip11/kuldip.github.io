export type ProductScreenshot = Readonly<{
  src: string;
  label: string;
  alt: string;
  width: number;
  height: number;
  mobile?: boolean;
}>;

// Captured from the owner's authorized live demo. No credentials or session
// state are stored with these public assets. Figures are labeled as demo data.
export const servoraScreenshots: readonly ProductScreenshot[] = [
  {
    src: '/work/servora-admin.webp',
    label: 'Admin / POS',
    alt: 'Servora demo POS order workspace with restaurant navigation, status filters and order rows.',
    width: 1440,
    height: 840,
  },
  {
    src: '/work/servora-kitchen.webp',
    label: 'Kitchen Display',
    alt: 'Servora demo kitchen display with held, new, in-preparation and ready ticket columns.',
    width: 1440,
    height: 840,
  },
  {
    src: '/work/servora-waiter.webp',
    label: 'Waiter',
    alt: 'Servora demo waiter interface with table-service actions and requests needing attention.',
    width: 430,
    height: 900,
    mobile: true,
  },
  {
    src: '/work/servora-customer.webp',
    label: 'Customer QR Ordering',
    alt: 'Servora demo customer menu opened from a table QR code, with categories and live dish cards.',
    width: 430,
    height: 900,
    mobile: true,
  },
];
