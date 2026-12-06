import { fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

const navigation = vi.hoisted(() => ({ pathname: '/' }));
vi.mock('next/navigation', () => ({ usePathname: () => navigation.pathname }));

import { Header } from '@/components/portfolio/Header';

afterEach(() => {
  navigation.pathname = '/';
});

describe('anchor navigation', () => {
  it('links to the three pitch sections and the PDF download', () => {
    render(<Header />);
    expect(screen.getByRole('link', { name: 'Work' })).toHaveAttribute('href', '#work');
    expect(screen.getByRole('link', { name: 'Experience' })).toHaveAttribute('href', '#experience');
    expect(screen.getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '#contact');
    expect(screen.getByRole('link', { name: /Résumé/ })).toHaveAttribute('download');
    expect(screen.queryByRole('link', { name: 'About' })).not.toBeInTheDocument();
  });
  it('returns from a depth page to the homepage sections', () => {
    navigation.pathname = '/work/servora';
    render(<Header />);
    expect(screen.getByRole('link', { name: 'Work' })).toHaveAttribute('href', '/#work');
    expect(screen.getByRole('link', { name: 'Work' })).toHaveAttribute('aria-current', 'location');
  });
  it('opens the mobile links, focuses them and closes on Escape', () => {
    render(<Header />);
    const button = screen.getByRole('button', { name: 'Open navigation menu' });
    fireEvent.click(button);
    const menu = screen.getByRole('navigation', { name: 'Mobile navigation' });
    expect(within(menu).getByRole('link', { name: 'Work' })).toHaveFocus();
    expect(button).toHaveAttribute('aria-expanded', 'true');
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(menu).not.toBeInTheDocument();
    expect(button).toHaveFocus();
  });
  it('closes the menu after choosing a section', () => {
    render(<Header />);
    fireEvent.click(screen.getByRole('button', { name: 'Open navigation menu' }));
    const menu = screen.getByRole('navigation', { name: 'Mobile navigation' });
    fireEvent.click(within(menu).getByRole('link', { name: 'Contact' }));
    expect(menu).not.toBeInTheDocument();
  });
});
