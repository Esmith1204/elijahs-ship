import { useEffect, useState } from 'react';
import { MaskedHeading } from '@/components/motion/Reveal';
import { Button } from '@/components/ui/Button';
import { ArrowUpRight } from '@/components/ui/Icons';
import { Toast } from '@/components/ui/Toast';
import { home } from '@/content/home';
import { site } from '@/content/site';

const TOAST_MS = 2600;

const links = [
  { label: 'LinkedIn', href: site.links.linkedin },
  { label: 'GitHub', href: site.links.github },
  { label: 'Instagram', href: site.links.instagram },
  { label: 'Resume', href: site.links.resume },
];

/** Underline wipes in on hover, the same move as the nav. */
const linkClass =
  'relative inline-flex h-11 items-center gap-1.5 font-medium ' +
  'after:absolute after:inset-x-0 after:bottom-2 after:h-px after:bg-current ' +
  'after:origin-right after:scale-x-0 after:transition-transform after:duration-300 after:ease-out-expo ' +
  'hover:after:origin-left hover:after:scale-x-100 focus-visible:after:origin-left focus-visible:after:scale-x-100';

/**
 * Site footer and contact section: the last thing on every page.
 * One action leads: the email address itself, which opens a new message.
 * Copy sits beside it for people who don't use a mail app.
 */
export function ContactFooter() {
  const { contact } = home;
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (!toast) return;
    const timeout = window.setTimeout(() => setToast(null), TOAST_MS);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setToast(contact.copiedMessage);
    } catch {
      // Clipboard blocked: show the address so it can be copied by hand.
      setToast(contact.copyFailedMessage + site.email);
    }
  };

  return (
    <footer id="contact" className="border-t border-line">
      <div className="mx-auto flex max-w-content flex-col gap-14 px-gutter pt-section pb-10">
        <div className="flex flex-col items-start gap-5">
          <MaskedHeading className="text-display font-semibold">{contact.headline}</MaskedHeading>
          <p className="max-w-prose text-lead text-ink-muted">{contact.blurb}</p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
          <a
            href={`mailto:${site.email}`}
            className="font-display text-h2 font-semibold break-all underline decoration-line-strong decoration-2 underline-offset-[0.2em] transition-[text-decoration-color] duration-300 hover:decoration-current"
          >
            {site.email}
          </a>
          <Button variant="secondary" onClick={copyEmail}>
            {contact.copyLabel}
          </Button>
        </div>

        <nav aria-label="Elsewhere">
          <ul className="flex flex-wrap gap-x-8 gap-y-1">
            {links.map((link) => (
              <li key={link.label}>
                <a href={link.href} target="_blank" rel="noreferrer" className={linkClass}>
                  {link.label}
                  <ArrowUpRight className="text-ink-muted" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-wrap justify-between gap-x-6 gap-y-1 border-t border-line pt-6 text-small text-ink-muted">
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
          <p>{contact.footnote}</p>
        </div>
      </div>

      <Toast message={toast} />
    </footer>
  );
}
