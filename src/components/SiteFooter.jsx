import React from 'react';
import { SOCIAL_LINKS, getCopy } from '../data/airContent';
import { RouteLink, useRouter } from '../router';
import { BrandMark } from './BrandMark';
import { LanguageSwitch } from './LanguageSwitch';
import { ThemeToggle } from './ThemeToggle';
import { SOCIAL_ICON_PATHS } from './socialIconPaths';

export function SiteFooter() {
  const { lang } = useRouter();
  const t = getCopy(lang);

  return (
    <footer className="vercel-divider bg-[var(--surface-canvas)]">
      <div className="site-shell vercel-rail vercel-cross py-12">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <RouteLink
              to="/"
              aria-label={t.homeAria}
              className="inline-block py-1 no-underline"
            >
              <BrandMark />
            </RouteLink>
            <p className="mt-2 text-sm text-[var(--ink-secondary)]">
              {t.footer.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <nav aria-label="Footer">
              <ul className="m-0 flex list-none flex-wrap gap-x-5 gap-y-2 p-0">
                {t.footerLinks.map((item) => (
                  <li key={item.href}>
                    <RouteLink
                      to={item.href}
                      className="text-sm font-medium text-[var(--ink-secondary)] no-underline transition-colors hover:text-[var(--ink-primary)]"
                    >
                      {item.label}
                    </RouteLink>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex items-center gap-2" aria-label="Social links">
              {SOCIAL_LINKS.map((item) => {
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    className="r-pill inline-flex h-9 w-9 items-center justify-center border border-[var(--border-subtle)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
                  >
                    <svg width={17} height={17} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                      <path d={SOCIAL_ICON_PATHS[item.name]} />
                    </svg>
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--ink-muted)]">
          <span>© 2026 ECO₂ · eco2.cloud</span>
          <div className="flex items-center gap-2.5">
            <LanguageSwitch />
            <ThemeToggle />
          </div>
        </div>
      </div>
    </footer>
  );
}
