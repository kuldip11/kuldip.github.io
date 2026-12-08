import { TransitionLink } from '@/components/motion/TransitionLink';
import { AppIcon } from '@/components/portfolio/AppIcon';

import type { ReactNode } from 'react';

type ActionLinkProps = {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'text';
  external?: boolean;
  download?: boolean;
  className?: string;
};

const variantClasses = {
  primary: 'rounded-xl bg-primary px-4 text-primary-foreground hover:bg-primary-hover',
  secondary:
    'rounded-xl border border-border-strong bg-surface px-4 text-foreground hover:border-primary-muted hover:text-primary',
  text: 'text-primary hover:text-primary-hover',
} as const;

export const ActionLink = ({
  href,
  children,
  variant = 'primary',
  external = false,
  download = false,
  className = '',
}: ActionLinkProps) => {
  const isHttpExternal = external || /^https?:\/\//.test(href);
  const isNativeHref = download || isHttpExternal || href.startsWith('mailto:') || href.startsWith('tel:');
  const classes =
    `group inline-flex min-h-11 w-max items-center justify-center gap-2 text-[14px] font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${variantClasses[variant]} ${className}`.trim();
  const content = (
    <>
      {variant === 'text' && typeof children === 'string' ? (
        <span data-motion-roll="">
          <span>{children}</span>
          <span aria-hidden="true">{children}</span>
        </span>
      ) : (
        children
      )}
      <AppIcon
        name={download ? 'arrow-down' : isHttpExternal ? 'arrow-up-right' : 'arrow-right'}
        className={`size-5 shrink-0 motion-safe:transition-transform ${download ? 'motion-safe:group-hover:translate-y-1 motion-safe:group-focus-visible:translate-y-1' : 'motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1'}`}
      />
    </>
  );

  if (isNativeHref) {
    return (
      <a
        className={classes}
        href={href}
        data-motion-press=""
        download={download || undefined}
        rel={isHttpExternal ? 'noreferrer' : undefined}
        target={isHttpExternal ? '_blank' : undefined}
      >
        {content}
      </a>
    );
  }

  return (
    <TransitionLink className={classes} href={href} data-motion-press="">
      {content}
    </TransitionLink>
  );
};
