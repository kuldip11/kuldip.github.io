const paths = {
  check: 'm5 12 4 4L19 6',
  minus: 'M5 12h14',
  search: 'M16 10.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0Zm-1 4.5 4 4',
} as const;

export const DemoGlyph = ({ icon, className = 'size-4' }: { icon: keyof typeof paths; className?: string }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d={paths[icon]} />
  </svg>
);
