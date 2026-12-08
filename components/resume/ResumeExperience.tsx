import { DeferredStory } from '@/components/motion/DeferredStory';
import { Reveal } from '@/components/motion/Reveal';
import { experience } from '@/constants/data/experience.constants';
import { RESUME_PAGE_CONTENT } from '@/constants/pages/resume.constants';

export const ResumeExperience = () => (
  <section className="scroll-mt-32" id="experience" data-scroll-story="">
    <DeferredStory kind="experience" />
    <div className="experience-story">
      <div className="experience-rail">
        <p className="text-[12px] font-bold tracking-[.14em] text-primary uppercase">
          {RESUME_PAGE_CONTENT.sections.experienceEyebrow}
        </p>
        <Reveal as="h2" variant="mask" className="mt-3 text-[30px] font-semibold tracking-[-.04em]">
          {RESUME_PAGE_CONTENT.sections.experienceTitle}
        </Reveal>
        <span className="experience-track" aria-hidden="true">
          <span data-experience-progress="" />
        </span>
      </div>
      <div className="experience-roles mt-7 divide-y divide-border border-y border-border">
        {experience.map(({ company, location, period, roles }) => (
          <article className="grid gap-4 py-7 md:grid-cols-[160px_1fr]" key={company} data-experience-role="">
            <div>
              <h3 className="text-[20px] font-semibold tracking-[-.025em]">{company}</h3>
              <p className="mt-2 text-[12px] font-semibold text-foreground-muted">{period}</p>
              <p className="mt-1 text-[13px] font-semibold text-primary">{location}</p>
            </div>
            <div className="space-y-5">
              {roles.map(({ title, period: rolePeriod, highlights }) => (
                <div key={title}>
                  <h4 className="text-base font-semibold">{title}</h4>
                  <p className="mt-1 text-xs text-foreground-muted">{rolePeriod}</p>
                  <ul className="mt-2 list-disc space-y-1 pl-4 text-[14px] leading-6 text-foreground-secondary">
                    {highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);
