import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Footer } from '@/components/portfolio/Footer';
import { siteConfig } from '@/constants/site';

describe('contact and footer', () => {
  it('provides location, availability and the preserved email enquiry', () => {
    const { container } = render(<Footer />);
    expect(screen.getByRole('heading', { name: 'Looking for a Senior Frontend Engineer?' })).toBeInTheDocument();
    expect(screen.getByText(/Available immediately/)).toHaveTextContent('Pune, India');
    expect(screen.getByRole('link', { name: 'Email me' })).toHaveAttribute('href', siteConfig.contactHref);
    expect(container.querySelector('#contact')).toBeInTheDocument();
    expect(container.textContent).not.toContain('Experience · projects · skills');
    expect(container.textContent).not.toMatch(/6296505418|\+91/);
  });
  it('links to the personal profiles once', () => {
    render(<Footer />);
    expect(screen.getByRole('link', { name: /GitHub/ })).toHaveAttribute('href', siteConfig.github);
    expect(screen.getByRole('link', { name: /LinkedIn/ })).toHaveAttribute('href', siteConfig.linkedin);
  });
});
