import { Section } from '@/components/home/Section';
import { BentoGrid } from '@/components/work/BentoGrid';
import { home } from '@/content/home';
import { featuredProjects } from '@/content/projects';

/** Selected projects: the covers lead, two per row. */
export function FeaturedWork() {
  return (
    <Section id="work" heading={home.work.heading}>
      <BentoGrid projects={featuredProjects} />
    </Section>
  );
}
