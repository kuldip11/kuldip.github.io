import { servoraDemo as copy } from '@/content/servora-demo';

import { ServoraDemo } from './ServoraDemo';

export const ServoraDemoSection = () => (
  <section className="pitch-case-section servora-demo-section" id={copy.id} aria-labelledby="servora-demo-title">
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <h2 id="servora-demo-title">{copy.title}</h2>
      <span className="rounded-full bg-primary-soft px-2.5 py-1 text-xs font-semibold text-primary">
        {copy.sampleData}
      </span>
    </div>
    <p>{copy.description}</p>
    <ServoraDemo />
  </section>
);
