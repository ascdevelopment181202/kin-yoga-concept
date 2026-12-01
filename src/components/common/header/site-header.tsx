// 📖 Docs: obsidian/frontend/components/common.md

/**
 * Site header — Figma node `1575:267`.
 *
 * Fixed to the viewport, so it rides over every section while scrolling. It is
 * a Server Component: nothing here needs state, and `position: fixed` alone
 * does not require the client. The frosted panels are `--surface-glass` over
 * `backdrop-blur-glass`, which is what lets the WebGL backdrop show through.
 *
 * The bar itself is `pointer-events-none` so the 40px gutters either side of
 * the panels don't swallow clicks meant for the scene beneath; each panel
 * switches them back on.
 */

import Link from "next/link";

import Image from "next/image";
import type { CtaLink, NavLink, SocialLink } from "@/data/mocks/home";

import { HeaderCta } from "./header-cta";
import { MobileMenu } from "./mobile-menu";

export interface SiteHeaderProps {
  brandName: string;
  navLinks: readonly NavLink[];
  cta: CtaLink;
  /** Shown at the foot of the full-screen mobile menu. */
  socials: readonly SocialLink[];
}

const GLASS_PANEL =
  "pointer-events-auto rounded-panel bg-surface-glass backdrop-blur-glass";

export const SiteHeader = ({
  brandName,
  navLinks,
  cta,
  socials,
}: SiteHeaderProps) => (
  <header className="pointer-events-none fixed inset-x-0 top-4 z-[60] px-5 md:px-10">
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-[0.5rem]">
        {/* Same-page anchors: a prefetch would only re-fetch this page. */}
        <Link
          href="#hero"
          prefetch={false}
          className={`${GLASS_PANEL} flex h-[3.375rem] w-[8rem] items-center gap-3 pr-4 pl-1.5`}
        >
          {/* Kin's own lotus mark, from kinyoga.org. */}
          <span className="grid size-[2.625rem] place-items-center rounded-mark bg-surface-section">
            <Image src="/assets/kin/lotus.png" alt="" width={44} height={31} className="h-auto w-8" />
          </span>
          <span className="text-xl leading-display font-light">
            {brandName}
          </span>
        </Link>

        {/* 422×54 at the mockup's 157px offset from the logo (node 1572:525).
            Below `lg` the links move into `MobileMenu` — five inline links plus
            the logo and a pill CTA do not fit a phone bar. */}
        <nav
          aria-label="Primary"
          className={`${GLASS_PANEL} hidden h-[3.375rem] w-[26.375rem] items-center px-9 lg:flex`}
        >
          <ul className="flex items-center gap-[2.625rem]">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  prefetch={false}
                  className="text-base leading-body font-light transition-colors duration-[var(--duration-fast)] ease-entrance hover:text-accent"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* The pill CTA is desktop-only. Collapsing it to a bare arrow disc on a
          phone read as a broken control — the burger carries the same action
          inside the panel instead. */}
      <div className="hidden lg:block">
        <HeaderCta cta={cta} hideWhenVisibleId="contact" />
      </div>

      <MobileMenu
        navLinks={navLinks}
        cta={cta}
        socials={socials}
        panelClassName={GLASS_PANEL}
      />
    </div>
  </header>
);
