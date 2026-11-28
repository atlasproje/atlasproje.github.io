import type { AnchorHTMLAttributes } from 'react';
import { hrefFor, useRouter } from '../lib/router';
import type { Page } from '../lib/router';

interface PageLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  to: Page;
  section?: string;
}

/** A real <a href="/hizmetler"> link (crawlable), handled client-side without a reload. */
export const PageLink = ({ to, section, onClick, ...rest }: PageLinkProps) => {
  const { route, navigate } = useRouter();
  const target = hrefFor(to, route.lang, section);
  return (
    <a
      href={target}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        // Clicking the link of the page you're already on scrolls back to the top
        if (to === route.page && !section) {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        // Same section again: the route doesn't change, so scroll by hand
        if (to === route.page && section && section === route.section) {
          document.getElementById(section)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
        navigate({ lang: route.lang, page: to, section });
      }}
      {...rest}
    />
  );
};
