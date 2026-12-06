import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { ResumeSkills } from '@/components/resume/ResumeSkills';
import { RESUME_SKILLS } from '@/constants/pages/resume.constants';

describe('ResumeSkills', () => {
  it('shows all résumé skills grouped by category', () => {
    render(<ResumeSkills />);

    const section = within(screen.getByRole('region', { name: 'Technical expertise' }));
    for (const [category, skills] of Object.entries(RESUME_SKILLS)) {
      expect(section.getByText(category, { exact: true })).toBeVisible();
      for (const skill of skills) expect(section.getByText(skill, { exact: true })).toBeVisible();
    }
  });
});
