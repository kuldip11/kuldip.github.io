import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import Home, { metadata } from '@/app/(portfolio)/page';

// The homepage must answer positioning and evidence without requiring navigation.
describe('evidence-first homepage', () => {
  it('shows the role, real proof, ordered work and exactly two hero actions', () => {
    const { container } = render(<Home />);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('banking onboarding');
    const hero = container.querySelector('#top')!;
    expect(within(hero as HTMLElement).getByText(/Available immediately/)).toBeInTheDocument();
    expect(hero.querySelectorAll('.pitch-actions a')).toHaveLength(2);
    const names = [...container.querySelectorAll('#work h3')].map((h) => h.textContent);
    expect(names).toEqual(['Kotak 811', 'Assivo', 'Servora', 'HomeSharp / TerraSharp', 'TallyLite']);
    expect(container.textContent).not.toContain('[FILL');
    expect(container.textContent).not.toContain('production-minded');
    expect(container.querySelector('script[type="application/ld+json"]')?.textContent).toContain('Person');
    expect(metadata).not.toHaveProperty('keywords');
  });
});
