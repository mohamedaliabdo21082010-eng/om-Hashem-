import Link from 'next/link';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'gold' | 'ghost-light' | 'ghost-dark' | 'quiet';
type Size = 'md' | 'lg';

interface Common {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
}

const cls = (v: Variant, s: Size, extra?: string) =>
  ['btn', `btn--${v}`, `btn--${s}`, extra].filter(Boolean).join(' ');

/** Internal navigation button (client-side routing). */
export function ButtonLink({
  href, variant = 'gold', size = 'md', className, children, ...rest
}: Common & { href: string; onClick?: () => void }) {
  return (
    <Link href={href} className={cls(variant, size, className)} {...rest}>
      {children}
    </Link>
  );
}

/** External action (tel:, wa.me, maps) — plain anchor. */
export function ButtonAnchor({
  href, variant = 'gold', size = 'md', className, children, external,
}: Common & { href: string; external?: boolean }) {
  return (
    <a
      href={href}
      className={cls(variant, size, className)}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  );
}

export function Button({
  variant = 'gold', size = 'md', className, children, type = 'button', ...rest
}: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type={type} className={cls(variant, size, className)} {...rest}>
      {children}
    </button>
  );
}
