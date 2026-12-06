import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import WorkPage, { generateMetadata, generateStaticParams } from '@/app/(portfolio)/work/[slug]/page';
import { workProjects } from '@/content/projects';
import { isPublished, withoutPlaceholders } from '@/content/visibility';

vi.mock('next/navigation', () => ({
  notFound: () => {
    throw new Error('NEXT_NOT_FOUND');
  },
}));

describe('typed work case studies', () => {
  it.each(workProjects)('renders $slug without exposing unknown or private facts', async (project) => {
    const { container } = render(await WorkPage({ params: Promise.resolve({ slug: project.slug }) }));
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(project.name);
    expect(container.textContent).not.toContain('[FILL');
    expect(container.textContent).not.toMatch(/6296505418|\+91/);
    expect(screen.getByRole('heading', { name: 'What I did' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Result' })).toBeInTheDocument();
    expect(screen.getByRole('navigation')).toBeInTheDocument();
    const metadata = await generateMetadata({ params: Promise.resolve({ slug: project.slug }) });
    expect(metadata.alternates?.canonical).toBe(`/work/${project.slug}`);
    if (project.label.startsWith('Client')) expect(container.querySelectorAll('a[target="_blank"]')).toHaveLength(0);
  });
  it('prerenders all five studies and rejects unknown slugs', async () => {
    expect(generateStaticParams()).toHaveLength(5);
    await expect(WorkPage({ params: Promise.resolve({ slug: 'unknown' }) })).rejects.toThrow('NEXT_NOT_FOUND');
  });
  it('hides placeholders including whitespace-prefixed and nested values', () => {
    expect(isPublished('  [FILL: unknown]')).toBe(false);
    expect(isPublished('')).toBe(false);
    expect(isPublished('40%')).toBe(true);
    expect(JSON.stringify(withoutPlaceholders(workProjects))).not.toContain('[FILL');
  });
});
