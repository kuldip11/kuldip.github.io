import { RESUME_PAGE_CONTENT } from '@/constants/pages/resume.constants';

export const ResumeSidebar = () => (
  <section className="scroll-mt-32 border-t border-border pt-5" id="education">
    <p className="text-[12px] font-bold tracking-[.14em] text-primary uppercase">
      {RESUME_PAGE_CONTENT.sections.educationLabel}
    </p>
    <h2 className="mt-4 text-[19px] font-semibold">{RESUME_PAGE_CONTENT.education.degree}</h2>
    <p className="mt-2 text-[13px] leading-6 text-foreground-secondary">{RESUME_PAGE_CONTENT.education.detail}</p>
  </section>
);
