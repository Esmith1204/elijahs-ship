import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

/**
 * Small line icons. All are aria-hidden, drawn from currentColor and sized
 * by className (default 1em, so they follow the text next to them).
 */

type IconProps = { className?: string };

function Svg({ className, children }: IconProps & { children: ReactNode }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn('inline-block size-[1em] shrink-0', className)}
    >
      {children}
    </svg>
  );
}

/** Opens somewhere else (a new tab, another site). */
export function ArrowUpRight({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M7 17 17 7M8 7h9v9" />
    </Svg>
  );
}

/** Goes forward (the next project). */
export function ArrowRight({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M4 12h16M14 6l6 6-6 6" />
    </Svg>
  );
}

/** Opens a list. Points down; rotate it to point up. */
export function Chevron({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="m6 9 6 6 6-6" />
    </Svg>
  );
}

/** Play, filled. */
export function Play({ className }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={cn('inline-block size-[1em] shrink-0 fill-current', className)}
    >
      <path d="M8 5.5v13a1 1 0 0 0 1.5.86l11-6.5a1 1 0 0 0 0-1.72l-11-6.5A1 1 0 0 0 8 5.5Z" />
    </svg>
  );
}
