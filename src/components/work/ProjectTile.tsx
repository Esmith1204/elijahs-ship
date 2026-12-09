import { Link } from 'react-router';
import { SmartImage } from '@/components/ui/SmartImage';
import type { Project } from '@/content/projects';
import { cn } from '@/lib/cn';

type ProjectTileProps = {
  project: Project;
  /** Load the cover eagerly (the first row). */
  priority?: boolean;
  className?: string;
};

/**
 * A featured project: the 16:9 cover leads, then the title, one line on what
 * it is, and where it came from. No card around it. Hover / focus does one
 * thing: the cover eases in a little. The whole tile is the link.
 */
export function ProjectTile({ project, priority, className }: ProjectTileProps) {
  const { slug, title, role, summary, context, cover } = project;
  const meta = [context, role].filter(Boolean).join(' · ');

  return (
    <article className={cn('group/tile relative flex flex-col gap-5', className)}>
      <div className="aspect-video overflow-hidden rounded-tile border border-line">
        <SmartImage
          image={cover}
          label={`${title} cover`}
          priority={priority}
          className="size-full transition-transform duration-700 ease-out-expo group-focus-within/tile:scale-103 group-hover/tile:scale-103"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <h3 className="text-h3 font-semibold">
          <Link
            to={`/work/${slug}`}
            className="outline-none after:absolute after:-inset-2 after:rounded-tile focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-focus"
          >
            {title}
          </Link>
        </h3>
        <p className="max-w-prose text-ink-muted">{summary}</p>
        {meta && <p className="text-small text-ink-muted">{meta}</p>}
      </div>
    </article>
  );
}
