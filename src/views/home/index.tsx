import { SiteHeader } from "@/components/common/header/site-header";
import { RobotPreload } from "@/components/common/preloader";
import { RobotProvider, RobotView } from "@/components/common/robot-view";
import {
  ABOUT_CONTENT,
  BRAND_NAME,
  CONTACT_CONTENT,
  HEADER_CTA,
  HERO_CONTENT,
  SCHEDULE_CONTENT,
  SERVICE_CARDS,
  SERVICES_INTRO,
  SITE_NAV,
  TEAM_CONTENT,
  WHY_CONTENT,
} from "@/data/mocks/home";

import { About } from "./sections/about";
import { Contact } from "./sections/contact";
import { Hero } from "./sections/hero";
import { Schedule } from "./sections/schedule";
import { Services } from "./sections/services";
import { Team } from "./sections/team";
import { WhyDantora } from "./sections/why-dantora";

/**
 * Home view — a Server Component assembling the Dantora landing page.
 *
 * Sections run in Figma order and take their copy through props from
 * `src/data/mocks/home.ts`, so nothing is hardcoded in a component.
 *
 * The two overlay reveals are pure flow order, no scroll listeners: Services
 * and Team are `sticky`, and the blocks after them carry the page background
 * plus a higher `z-index`, so scrolling lifts each one over the block it
 * follows.
 */
/**
 * `robot`: the proxy's robot form (D-016) — the same sections at rest: the
 * layout's curtain hidden from the first paint (the style below — it lives in
 * the root layout, outside this tree), the preload context already done, no
 * WebGL scene.
 */
export const HomeView = ({ robot = false }: { robot?: boolean }) => {
  const page = (
    <>
      <SiteHeader
        brandName={BRAND_NAME}
        navLinks={SITE_NAV}
        cta={HEADER_CTA}
        socials={TEAM_CONTENT.socials}
      />
      <main>
        <Hero content={HERO_CONTENT} />
        <WhyDantora content={WHY_CONTENT} />
        <Services intro={SERVICES_INTRO} cards={SERVICE_CARDS} />
        <About content={ABOUT_CONTENT} />
        <Schedule content={SCHEDULE_CONTENT} />
        <Team content={TEAM_CONTENT} />
        <Contact content={CONTACT_CONTENT} privacyHref="/privacy-policy" />
      </main>
    </>
  );
  if (!robot) return page;
  return (
    <RobotProvider robot>
      <RobotView />
      <style>{"[data-preloader]{display:none!important}"}</style>
      <RobotPreload>{page}</RobotPreload>
    </RobotProvider>
  );
};

