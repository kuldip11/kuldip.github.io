import type { HTMLAttributes } from 'react';

type RevealProps = HTMLAttributes<HTMLElement> & {
  as?: 'div' | 'span' | 'h2' | 'h3' | 'ul';
  variant?: 'fade-up' | 'mask' | 'stagger';
};

export const Reveal = ({ as: Tag = 'div', variant = 'fade-up', children, ...props }: RevealProps) => (
  <Tag {...props} data-motion-reveal={variant}>
    {variant === 'mask' ? (
      <span data-reveal-mask="" className="block">
        {children}
      </span>
    ) : (
      children
    )}
  </Tag>
);
