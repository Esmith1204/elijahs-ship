import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { Figure } from '@/components/case/Figure';
import { Text } from '@/components/case/Text';
import { ArrowRight, Play } from '@/components/ui/Icons';
import type { CaseStudy } from '@/content/caseStudies';
import type { CaseImage, Decision, Insight, Stat } from '@/content/caseStudies/types';
import type { Project } from '@/content/projects';
import { cn } from '@/lib/cn';
import { imageExists } from '@/lib/images';
import { isTodo } from '@/lib/todo';

/**
 * Case study building blocks. Deliberately plain: no cards, no fade-ins.
 * Hierarchy comes from type size and rules, so the screenshots stay the
 * loudest thing on the page.
 */

/** One section of the case study, separated from the last by a rule. */
export function CaseSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="flex scroll-mt-28 flex-col gap-8 border-t border-line py-16 first:border-t-0 first:pt-0"
    >
      <h2 id={`${id}-heading`} className="text-h2 font-semibold">
        {title}
      </h2>
      {children}
    </section>
  );
}

/** A small heading inside a section. */
export function Label({ children }: { children: ReactNode }) {
  return <h3 className="font-display text-body font-semibold">{children}</h3>;
}

/** Bulleted list where each item can be a TODO. */
export function Bullets({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn('flex flex-col gap-2', className)}>
      {items.map((item, index) => (
        <li key={index} className="flex gap-3">
          <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-current opacity-50" />
          <Text as="span">{item}</Text>
        </li>
      ))}
    </ul>
  );
}

/** Two lists side by side (stacked in the narrow column): mine / the team's, learned / next. */
export function Columns({ children }: { children: ReactNode }) {
  return <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">{children}</div>;
}

/** Role · Timeline · Team · Platform · Tools, in a row at the top of the case study. */
export function MetaList({ meta }: { meta: CaseStudy['meta'] }) {
  const rows = [
    ['Role', meta.role],
    ['Timeline', meta.timeline],
    ['Team', meta.team],
    ['Platform', meta.platform],
    ['Tools', meta.tools.join(', ')],
  ] as const;

  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-y border-line py-5 sm:flex sm:flex-wrap sm:gap-x-10">
      {rows.map(([label, value]) => (
        <div key={label} className="flex flex-col gap-0.5">
          <dt className="text-small text-ink-muted">{label}</dt>
          <Text as="dd" className="font-medium">
            {value}
          </Text>
        </div>
      ))}
    </dl>
  );
}

/**
 * The overview, read as three short paragraphs instead of a labelled form:
 * the problem, what I did, then the result, set largest.
 */
export function Overview({ tldr }: { tldr: CaseStudy['tldr'] }) {
  return (
    <div className="flex max-w-prose flex-col gap-5">
      <Text className="text-lead">{tldr.problem}</Text>
      <Text className="text-ink-muted">{tldr.did}</Text>
      <Text className="pt-2 font-display text-h3 font-semibold">{tldr.result}</Text>
    </div>
  );
}

/** The problem: the statement, who it's for, then any supporting detail. */
export function ProblemBlock({ problem }: { problem: CaseStudy['problem'] }) {
  return (
    <>
      <div className="flex max-w-prose flex-col gap-5">
        <Text className="text-lead">{problem.statement}</Text>
        <p>
          <span className="font-semibold">Who it’s for: </span>
          <Text as="span">{problem.audience}</Text>
        </p>
        {problem.details?.map((paragraph, index) => (
          <Text key={index} className="text-ink-muted">
            {paragraph}
          </Text>
        ))}
      </div>
      {problem.images?.map((image) => (
        <Figure key={image.src} image={image} />
      ))}
    </>
  );
}

/** Insights as a list split by rules, not a grid of cards. */
export function InsightList({ insights }: { insights: Insight[] }) {
  return (
    <ul className="grid gap-x-10 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
      {insights.map((insight, index) => (
        <li key={index} className="flex flex-col gap-2 border-t border-line py-5">
          <Text as="h3" className="font-display text-lead font-semibold">
            {insight.title}
          </Text>
          <Text className="text-ink-muted">{insight.body}</Text>
        </li>
      ))}
    </ul>
  );
}

/**
 * Screenshots stacked full width. When they all share one caption it is shown
 * once, under the last image (each still shows it in the full-size view).
 */
export function FigureStack({ images }: { images: CaseImage[] }) {
  const sharedCaption =
    images.length > 1 && images.every((image) => image.caption === images[0]?.caption)
      ? images[0]?.caption
      : undefined;

  return (
    <div className="flex flex-col gap-4">
      {images.map((image) => (
        <Figure key={image.src} image={image} showCaption={!sharedCaption} />
      ))}
      {sharedCaption && <Text className="text-small text-ink-muted">{sharedCaption}</Text>}
    </div>
  );
}

/**
 * One decision, told in order: what was on the table, what I chose (set
 * larger), and why. Then the screens that show it. No card around it.
 */
export function DecisionBlock({ decision }: { decision: Decision }) {
  const images = [...(decision.image ? [decision.image] : []), ...(decision.images ?? [])];

  return (
    <article className="flex flex-col gap-6">
      <div className="flex max-w-prose flex-col gap-5">
        <Text as="h3" className="font-display text-h3 font-semibold">
          {decision.title}
        </Text>
        {/* Only worth listing when there was a real choice between two or more. */}
        {decision.options.length > 1 && (
          <div className="flex flex-col gap-2 text-small text-ink-muted">
            <p>On the table:</p>
            <Bullets items={decision.options} />
          </div>
        )}
        <Text className="text-lead">{decision.choice}</Text>
        <Text className="text-ink-muted">{decision.why}</Text>
      </div>
      {images.length > 0 && <FigureStack images={images} />}
    </article>
  );
}

/** The decisions, split by rules. */
export function DecisionList({ decisions }: { decisions: Decision[] }) {
  return (
    <div className="flex flex-col divide-y divide-line">
      {decisions.map((decision, index) => (
        <div key={index} className="py-10 first:pt-0 last:pb-0">
          <DecisionBlock decision={decision} />
        </div>
      ))}
    </div>
  );
}

/** Big numbers set in type, split by rules. Never put these inside images. */
export function StatList({ stats }: { stats: Stat[] }) {
  return (
    <dl className="grid gap-x-10 sm:grid-cols-2">
      {stats.map((stat, index) => (
        <div
          key={index}
          className={cn(
            'flex flex-col-reverse gap-2 border-t border-line py-5',
            isTodo(stat.value) && 'outline-1 -outline-offset-1 outline-highlight/60 outline-dashed',
          )}
        >
          {/* The label is first in the markup (dt before dd); column-reverse puts the number on top. */}
          <dt className="text-small text-ink-muted">
            <Text as="span">{stat.label}</Text>
          </dt>
          <dd className="font-display text-h1 leading-none font-semibold break-words">
            {isTodo(stat.value) ? '—' : stat.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Demo video slot. Plays inline, muted, with controls. */
export function DemoVideo({ demo }: { demo: NonNullable<CaseStudy['demo']> }) {
  const hasVideo = imageExists(demo.src);
  const poster = demo.poster && imageExists(demo.poster) ? demo.poster : undefined;

  return (
    <figure className="flex flex-col gap-3">
      {hasVideo ? (
        <video
          src={demo.src}
          poster={poster}
          controls
          muted
          playsInline
          loop
          preload="metadata"
          className="block w-full rounded-tile border border-line bg-ink-base"
        />
      ) : (
        <div
          role="img"
          aria-label="Placeholder: demo video"
          className="flex aspect-video flex-col items-center justify-center gap-2 rounded-tile border border-line bg-surface bg-grid text-center"
        >
          <span className="flex size-14 items-center justify-center rounded-full text-h3 text-cta-fg bg-cta">
            <Play className="translate-x-0.5" />
          </span>
          <span className="text-small font-medium">Demo video</span>
          <code className="text-micro text-ink-muted">public{demo.src}</code>
        </div>
      )}
      <Text as="figcaption" className="text-small text-ink-muted">
        {demo.caption}
      </Text>
    </figure>
  );
}

/** Large link to the next case study, set in type rather than a card. */
export function NextProject({ project }: { project: Project }) {
  return (
    <Link
      to={`/work/${project.slug}`}
      className="group/next flex flex-col gap-3 border-t border-line-strong pt-10"
    >
      <span className="text-small text-ink-muted">Next project</span>
      <span className="flex items-end justify-between gap-6">
        <span className="font-display text-display font-semibold">{project.title}</span>
        <ArrowRight className="mb-2 size-10 transition-transform duration-300 ease-out-expo group-hover/next:translate-x-2 md:size-14" />
      </span>
      <span className="max-w-prose text-ink-muted">{project.summary}</span>
    </Link>
  );
}
