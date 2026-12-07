import type { ReactNode } from 'react';

export const MagneticButton = ({ children }: { children: ReactNode }) => (
  <span data-magnetic-button="" className="inline-flex">
    <span data-magnetic-content="" className="inline-flex">
      {children}
    </span>
  </span>
);
