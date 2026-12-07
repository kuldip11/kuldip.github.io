import type { CSSProperties } from 'react';

export const projectPart = (slug: string, part: 'art' | 'title' | 'tags') => ({
  'data-project-part': part,
  style: { '--project-transition-name': `project-${slug}-${part}` } as CSSProperties,
});
