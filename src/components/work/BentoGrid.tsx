import { ProjectTile } from '@/components/work/ProjectTile';
import type { Project } from '@/content/projects';

type BentoGridProps = {
  projects: Project[];
};

/**
 * The featured projects: two equal tiles per row from tablet up, one on
 * phones. Every cover is 16:9, so 1920 x 1080 exports show uncropped.
 */
export function BentoGrid({ projects }: BentoGridProps) {
  return (
    <ul className="grid gap-x-6 gap-y-14 md:grid-cols-2 lg:gap-x-8 lg:gap-y-16">
      {projects.map((project) => (
        <li key={project.slug}>
          <ProjectTile project={project} />
        </li>
      ))}
    </ul>
  );
}
