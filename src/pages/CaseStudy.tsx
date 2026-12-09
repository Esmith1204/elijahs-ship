import { motion } from 'motion/react';
import { useEffect, useMemo, useRef } from 'react';
import { useParams } from 'react-router';
import {
  Bullets,
  CaseSection,
  Columns,
  DecisionList,
  DemoVideo,
  FigureStack,
  InsightList,
  Label,
  MetaList,
  NextProject,
  Overview,
  ProblemBlock,
  StatList,
} from '@/components/case/blocks';
import { Carousel } from '@/components/case/Carousel';
import { CaseToc } from '@/components/case/CaseToc';
import type { TocItem } from '@/components/case/CaseToc';
import { Figure } from '@/components/case/Figure';
import { Text } from '@/components/case/Text';
import { MaskedHeading } from '@/components/motion/Reveal';
import { Button } from '@/components/ui/Button';
import { ArrowUpRight } from '@/components/ui/Icons';
import { getCaseStudy, getNextProject } from '@/content/caseStudies';
import type { CaseSectionId, CaseStudy as CaseStudyData } from '@/content/caseStudies';
import { getProject } from '@/content/projects';
import type { Project } from '@/content/projects';
import { site } from '@/content/site';
import { DURATION, EASE_OUT, RISE } from '@/lib/motion';
import NotFound from '@/pages/NotFound';

/** Short names, used in the table of contents and as the default section headings. */
const SECTION_NAMES: Record<CaseSectionId, string> = {
  overview: 'Overview',
  demo: 'Demo',
  problem: 'The problem',
  role: 'My role',
  research: 'Research',
  decisions: 'Decisions',
  'final-product': 'Final product',
  results: 'Results',
  reflection: 'Reflection',
};

/** Sections in page order. Optional ones only appear when the case study has them. */
function buildToc(study: CaseStudyData): TocItem[] {
  const ids: CaseSectionId[] = [
    'overview',
    ...(study.demo ? (['demo'] as const) : []),
    'problem',
    'role',
    'research',
    'decisions',
    ...(study.finalProduct?.length ? (['final-product'] as const) : []),
    'results',
    'reflection',
  ];
  return ids.map((id) => ({ id, label: SECTION_NAMES[id] }));
}

/** /work/:slug. All content comes from src/content/caseStudies. */
export default function CaseStudy() {
  const { slug = '' } = useParams();
  const project = getProject(slug);
  const study = getCaseStudy(slug);

  if (!project?.featured || !study) return <NotFound />;
  // `key` resets scroll progress and reveals when moving to the next project.
  return <CaseStudyView key={slug} project={project} study={study} />;
}

function CaseStudyView({ project, study }: { project: Project; study: CaseStudyData }) {
  const articleRef = useRef<HTMLElement>(null);
  const toc = useMemo(() => buildToc(study), [study]);
  const ids = useMemo(() => toc.map((item) => item.id), [toc]);
  const next = getNextProject(project.slug);
  const heading = (id: CaseSectionId) => study.headings?.[id] ?? SECTION_NAMES[id];

  useEffect(() => {
    document.title = `${project.title} — ${site.name}`;
    return () => {
      document.title = site.title;
    };
  }, [project.title]);

  const intro = (delay: number) => ({
    initial: { opacity: 0, y: RISE },
    animate: { opacity: 1, y: 0 },
    transition: { duration: DURATION.base, ease: EASE_OUT, delay },
  });

  return (
    <div className="mx-auto max-w-content px-gutter pt-nav pb-section">
      {/*
        Desktop: the project stays put in a sticky sidebar (large cover, title,
        summary, link and a segmented reading progress) while the case study
        scrolls beside it. Tags and the Role / Timeline / Team details are read
        once, so they open the content column instead of taking sidebar height.
        That keeps the full-size cover on screens as short as ~640px.
        Mobile: the sidebar stacks on top.
      */}
      <div className="grid gap-10 lg:grid-cols-[19rem_minmax(0,1fr)] lg:gap-14 xl:grid-cols-[22rem_minmax(0,1fr)] xl:gap-20">
        <aside
          aria-label="Project"
          className="flex flex-col gap-6 lg:sticky lg:top-24 lg:max-h-[calc(100svh-7.5rem)] lg:gap-5 lg:self-start lg:transition-[top] lg:duration-500 lg:ease-out-expo lg:[html[data-nav-hidden]_&]:top-8 lg:[html[data-nav-hidden]_&]:max-h-[calc(100svh-4rem)]"
        >
          {/* Scrolls on its own only on very short screens (under ~560px tall). */}
          <div className="flex flex-col gap-4 lg:-m-1 lg:min-h-0 lg:[scrollbar-width:thin] lg:[scrollbar-color:var(--color-line-strong)_transparent] lg:overflow-y-auto lg:overscroll-contain lg:p-1 tiny:[mask-image:linear-gradient(to_bottom,black_calc(100%-1.5rem),transparent)] tiny:pb-6">
            <motion.div {...intro(0)}>
              <Figure image={study.hero} priority video showCaption={false} className="max-w-xl" />
            </motion.div>
            <div className="flex flex-col items-start gap-3">
              <MaskedHeading as="h1" immediate className="text-h1 font-semibold lg:text-h2">
                {project.title}
              </MaskedHeading>
              <motion.p {...intro(0.2)} className="max-w-prose text-ink-muted">
                {project.summary}
              </motion.p>
            </div>
            {project.href && (
              <motion.div {...intro(0.3)}>
                <Button href={project.href} variant="secondary">
                  {project.hrefLabel ?? 'Visit the live project'} <ArrowUpRight />
                </Button>
              </motion.div>
            )}
          </div>

          <motion.div {...intro(0.4)} className="hidden shrink-0 lg:block">
            <CaseToc variant="rail" items={toc} ids={ids} articleRef={articleRef} />
          </motion.div>
        </aside>

        <div className="flex min-w-0 flex-col gap-8">
          {/* Project facts: tags as a plain line, then Role · Timeline · Team · Platform · Tools. */}
          <motion.div {...intro(0.15)} className="flex flex-col gap-4">
            <p className="text-small text-ink-muted">{project.tags.join(' · ')}</p>
            <MetaList meta={study.meta} />
          </motion.div>

          <CaseToc variant="bar" items={toc} ids={ids} articleRef={articleRef} />

          <article ref={articleRef} className="min-w-0">
            <CaseSection id="overview" title={heading('overview')}>
              <Overview tldr={study.tldr} />
            </CaseSection>

            {study.demo && (
              <CaseSection id="demo" title={heading('demo')}>
                <DemoVideo demo={study.demo} />
              </CaseSection>
            )}

            <CaseSection id="problem" title={heading('problem')}>
              <ProblemBlock problem={study.problem} />
            </CaseSection>

            <CaseSection id="role" title={heading('role')}>
              <Columns>
                <div className="flex flex-col gap-3">
                  <Label>My part</Label>
                  <Bullets items={study.role.mine} />
                </div>
                {study.role.team && (
                  <div className="flex flex-col gap-3">
                    <Label>The team’s part</Label>
                    <Bullets items={study.role.team} className="text-ink-muted" />
                  </div>
                )}
              </Columns>
            </CaseSection>

            <CaseSection id="research" title={heading('research')}>
              <Columns>
                <div className="flex flex-col gap-3">
                  <Label>How I learned</Label>
                  <Bullets items={study.research.methods} />
                </div>
                <div className="flex flex-col gap-3">
                  <Label>Who I talked to</Label>
                  <Text className="text-ink-muted">{study.research.participants}</Text>
                </div>
              </Columns>
              <InsightList insights={study.research.insights} />
              {study.research.images?.map((image) => (
                <Figure key={image.src} image={image} />
              ))}
            </CaseSection>

            <CaseSection id="decisions" title={heading('decisions')}>
              <DecisionList decisions={study.decisions} />
            </CaseSection>

            {study.finalProduct && study.finalProduct.length > 0 && (
              <CaseSection id="final-product" title={heading('final-product')}>
                {study.finalProduct.length > 1 ? (
                  <Carousel images={study.finalProduct} label="Final product screenshots" />
                ) : (
                  <FigureStack images={study.finalProduct} />
                )}
              </CaseSection>
            )}

            <CaseSection id="results" title={heading('results')}>
              <StatList stats={study.results.stats} />
              {study.results.notes && (
                <div className="flex max-w-prose flex-col gap-3 text-ink-muted">
                  {study.results.notes.map((note, index) => (
                    <Text key={index}>{note}</Text>
                  ))}
                </div>
              )}
            </CaseSection>

            <CaseSection id="reflection" title={heading('reflection')}>
              <Columns>
                <div className="flex flex-col gap-3">
                  <Label>What I learned</Label>
                  <Bullets items={study.reflection.learned} />
                </div>
                <div className="flex flex-col gap-3">
                  <Label>What’s next</Label>
                  <Bullets items={study.reflection.next} />
                </div>
              </Columns>
            </CaseSection>
          </article>
        </div>
      </div>

      {next && (
        <div className="pt-16">
          <NextProject project={next} />
        </div>
      )}
    </div>
  );
}
