import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Footer } from '@/components/portfolio/Footer';

describe('Footer', () => {
  it('uses the semantic portfolio footer surface', () => {
    const { container } = render(<Footer />);
    expect(container.querySelector('footer')).toHaveClass('bg-surface');
  });

  it('links to the primary portfolio routes', () => {
    render(<Footer />);

    expect(screen.getByRole('link', { name: 'Projects' })).toHaveAttribute('href', '/projects');
    expect(screen.getByRole('link', { name: 'Articles' })).toHaveAttribute('href', '/articles');
    expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute('href', '/about');
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/');
  });

  it('links to personal profiles', () => {
    render(<Footer />);
    expect(
      screen
        .getAllByRole('link', { name: 'GitHub' })
        .some((link) => link.getAttribute('href') === 'https://github.com/kuldip11'),
    ).toBe(true);
    expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute(
      'href',
      'https://linkedin.com/in/kuldip-kumar-sah',
    );
  });

  it('provides a footer navigation landmark', () => {
    render(<Footer />);
    expect(screen.getByRole('navigation', { name: 'Footer navigation' })).toBeInTheDocument();
  });
});
