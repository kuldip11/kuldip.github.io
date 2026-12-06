import { TechnologyGroups } from '@/components/portfolio/TechnologyGroups';
import { RESUME_PAGE_CONTENT, RESUME_SKILLS } from '@/constants/pages/resume.constants';

const categoryIcons: Record<keyof typeof RESUME_SKILLS, string> = {
  Frontend: 'code',
  'APIs & backend': 'cloud',
  Architecture: 'architecture',
  'Performance & accessibility': 'performance',
  Testing: 'testing',
  'Production & deployment': 'refresh',
  'AI integration': 'apps',
  'Maps & CMS': 'layers',
};

const groups = Object.entries(RESUME_SKILLS).map(([label, items]) => ({
  label,
  items,
  icon: categoryIcons[label as keyof typeof RESUME_SKILLS],
}));

export const ResumeSkills = () => (
  <section
    aria-labelledby="resume-skills-title"
    className="min-w-0 scroll-mt-32 border-t border-border py-12 lg:py-16"
    id="skills"
  >
    <h2 className="text-[30px] leading-tight font-semibold tracking-[-.04em]" id="resume-skills-title">
      {RESUME_PAGE_CONTENT.sections.skillsEyebrow}
    </h2>
    <TechnologyGroups groups={groups} />
  </section>
);
