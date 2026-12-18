"use client";

import { useLanguage } from "@/hooks/useLanguage";
import { isSafeExternal } from "@/lib/site";

type Props = React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

/** Lenke til et annet nettsted. Åpnes i ny fane uten tilgang til denne siden. */
export function ExternalLink({ href, children, ...rest }: Props) {
  const { t } = useLanguage();
  if (!isSafeExternal(href)) return <span>{children}</span>;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
      {children}
      <span className="sr-only">{t(" (åpnes i ny fane)")}</span>
    </a>
  );
}
