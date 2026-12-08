import { projectPart } from '@/components/motion/projectTransition';
import type { ProjectDefinition } from '@/types/project.types';

export const ProjectTags = ({ project }: { project: ProjectDefinition }) => (
  <ul
    {...projectPart(project.slug, 'tags')}
    aria-label="Project technologies"
    className="mt-4 flex w-fit list-none flex-wrap gap-1.5 p-0"
  >
    {project.tags.slice(0, 3).map((tag) => (
      <li
        key={tag}
        className="rounded-md border border-border px-2 py-0.5 text-[11px] font-medium text-foreground-muted"
      >
        {tag}
      </li>
    ))}
  </ul>
);
