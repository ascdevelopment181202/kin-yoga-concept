/**
 * Copy and content for the home page, for Kin Yoga (kinyoga.org), re-skinned onto
 * the GetLayers Dantora template.
 *
 * Components take this through props — never by importing this file directly
 * (see obsidian/frontend/component-conventions.md → Data rules). Swap it for a
 * CMS payload later without touching a single component.
 */

export interface NavLink {
  label: string;
  href: string;
}

export interface CtaLink {
  label: string;
  href: string;
}

export interface SectionIntro {
  eyebrow: string;
  title: string;
  description: string;
}

export interface HeroContent extends SectionIntro {
  actions: readonly CtaLink[];
  /** Small proof line under the fold divider. */
  trustLine: string;
  /** Service chips floating over the scene. */
  serviceChips: readonly string[];
}

export interface WhyContent extends SectionIntro {
  actions: readonly CtaLink[];
  /** Images that stream after the cursor, oldest fading out. */
  trailImages: readonly string[];
}

export interface ServiceCard {
  index: string;
  title: string;
  /** Sub-services listed on the opening card. */
  items?: readonly string[];
  /** Full-bleed photo card. */
  image?: string;
  /** Tail card carries a "Discover" affordance. */
  cta?: string;
  /** One line under the title, in the client's own words. */
  description?: string;
  variant: "lime" | "photo" | "brand";
}

export interface StatItem {
  value: string;
  label: string;
}

/** The About paragraph greys the clauses that aren't the point. */
export interface AboutFragment {
  text: string;
  muted: boolean;
}

export interface AboutContent {
  eyebrow: string;
  bannerImage: string;
  stats: readonly StatItem[];
  paragraph: readonly AboutFragment[];
  actions: readonly CtaLink[];
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: "instagram" | "facebook" | "linkedin" | "twitter";
}

/** Lime tail card closing the team rail (Figma node `1575:238`). */
export interface TeamMoreCard {
  title: string;
  cta: string;
  href: string;
}

export interface TeamContent {
  eyebrow: string;
  title: string;
  socials: readonly SocialLink[];
  members: readonly TeamMember[];
  more: TeamMoreCard;
}

export interface FormField {
  name: string;
  label: string;
  placeholder: string;
  type: "text" | "email" | "tel" | "textarea";
}

export interface ContactContent extends SectionIntro {
  formTitle: string;
  fields: readonly FormField[];
  consentLead: string;
  consentLinkLabel: string;
  consentTail: string;
  submitLabel: string;
}

export const SITE_NAV: readonly NavLink[] = [
  { label: "Home", href: "#hero" },
  { label: "Schedule", href: "#services" },
  { label: "Pricing", href: "#about" },
  { label: "Resources", href: "#team" },
];

export const HEADER_CTA: CtaLink = { label: "Join Kin", href: "#contact" };

export const BRAND_NAME = "Kin";

const IMG = "/assets/kin";

/* All copy below is lifted from kinyoga.org (home, pricing, blog and free
   guides pages). Imagery is Kin's own, from the same site. */

export const HERO_CONTENT: HeroContent = {
  eyebrow: "30 minutes. Every day.",
  title: "Yoga that fits into real life.",
  description:
    "30 minutes. Every day. Your practice, your way. Beginner-friendly live online yoga to help you move, breathe and reset wherever you are.",
  actions: [
    { label: "Join Kin", href: "#contact" },
    { label: "See the schedule", href: "#services" },
  ],
  trustLine: "Founding membership £49/month · Cancel anytime",
  serviceChips: ["Move", "Breathe", "Reset", "Remote sessions worldwide"],
};

export const WHY_CONTENT: WhyContent = {
  eyebrow: "About Kin",
  title: "A little time for you, every day.",
  description:
    "Kin Yoga makes it easier to build a yoga practice that fits around your life. Our live online classes are gentle, accessible and beginner-friendly, combining movement, posture, breathwork and meditation.",
  actions: [
    { label: "Join Kin", href: "#contact" },
    { label: "See the schedule", href: "#services" },
  ],
  trailImages: [
    `${IMG}/blog-30-minute-reset.jpg`,
    `${IMG}/blog-breathwork.jpg`,
    `${IMG}/blog-hatha.jpg`,
    `${IMG}/blog-desk-all-day.jpg`,
    `${IMG}/blog-new-to-yoga.jpg`,
    `${IMG}/blog-evening-yoga.jpg`,
    `${IMG}/blog-not-flexible.jpg`,
    `${IMG}/blog-coming-back.jpg`,
  ],
};

export const SERVICES_INTRO: SectionIntro = {
  eyebrow: "Schedule",
  title: "Live yoga, at times that work for real life.",
  description:
    "All times are shown in UK local time (London time). More ways to practise together: workshops, retreats, special events and yoga for your workplace.",
};

export const SERVICE_CARDS: readonly ServiceCard[] = [
  {
    index: "01",
    title: "Live online classes",
    items: [
      "Refreshing Morning Yoga · Mon–Fri 10:30–11:00 am",
      "Relaxing Evening Yoga · Mon–Fri 7:00–7:30 pm",
      "Weekend Reset · Sat & Sun 8:30–9:00 am",
    ],
    variant: "lime",
  },
  {
    index: "02",
    title: "Workshops",
    description: "Go deeper into movement, breath and meditation.",
    image: `${IMG}/blog-breathwork.jpg`,
    cta: "Discover",
    variant: "photo",
  },
  {
    index: "03",
    title: "Special Events",
    description:
      "Seasonal practices, guest teachers and moments to come together.",
    cta: "Discover",
    variant: "brand",
  },
  {
    index: "04",
    title: "Retreats",
    description: "Step away from the everyday and reconnect.",
    image: `${IMG}/blog-hatha.jpg`,
    cta: "Discover",
    variant: "photo",
  },
  {
    index: "05",
    title: "Bring Kin to your workplace.",
    description:
      "From 30-minute lunchtime sessions to longer bespoke programmes.",
    image: `${IMG}/blog-desk-all-day.jpg`,
    cta: "Explore Corporate Yoga",
    variant: "photo",
  },
];

export const ABOUT_CONTENT: AboutContent = {
  eyebrow: "Founding Membership",
  bannerImage: `${IMG}/blog-30-minute-reset.jpg`,
  stats: [
    { value: "£49", label: "A month, usually £70" },
    { value: "12+", label: "Live classes every week" },
    { value: "30", label: "Minutes. Every day." },
    { value: "£4.08", label: "Per class, practising 3 times a week" },
  ],
  paragraph: [
    { text: "Join Kin during our founding period and ", muted: true },
    {
      text: "lock in your £49/month founding member rate for at least one year, ",
      muted: false,
    },
    {
      text: "as long as your membership remains active. Unlimited bookings, multiple teachers & styles, ",
      muted: true,
    },
    {
      text: "and member discounts on workshops, special events and retreats.",
      muted: false,
    },
  ],
  actions: [
    { label: "Join Kin", href: "#contact" },
    { label: "See the schedule", href: "#services" },
  ],
};

export const TEAM_CONTENT: TeamContent = {
  eyebrow: "Resources",
  title: "Notes from Kin.",
  socials: [],
  members: [
    { name: "The Desk Body Reset", role: "Free guide", image: `${IMG}/guide-desk-reset.jpg` },
    { name: "The 10-Minute Yoga Menu", role: "Free guide", image: `${IMG}/guide-yoga-menu.jpg` },
    { name: "I Don't Have Time for Yoga", role: "Free guide", image: `${IMG}/guide-no-time.jpg` },
    { name: "New to Yoga? Start Here", role: "Blog", image: `${IMG}/blog-new-to-yoga.jpg` },
    { name: "What Is Hatha Yoga?", role: "Blog", image: `${IMG}/blog-hatha.jpg` },
    { name: "Evening Yoga", role: "Blog", image: `${IMG}/blog-evening-yoga.jpg` },
  ],
  more: {
    title: "In-person sessions available in London, Dubai, Toronto, New York City, San Francisco, Los Angeles, Melbourne, Bali and Sydney",
    cta: "Remote sessions worldwide",
    href: "#contact",
  },
};

export const CONTACT_CONTENT: ContactContent = {
  eyebrow: "Founding Membership",
  title: "Make space for yourself.",
  description:
    "12+ live yoga classes every week, plus member discounts on workshops, special events and retreats. Limited-time founding member offer: £49/month, cancel anytime.",
  formTitle: "Join Kin",
  fields: [
    { name: "name", label: "Your name", placeholder: "Name", type: "text" },
    { name: "email", label: "Your email", placeholder: "Email", type: "email" },
    {
      name: "message",
      label: "Your message",
      placeholder: "Anything we should know?",
      type: "textarea",
    },
  ],
  consentLead: "By submitting, you agree to our ",
  consentLinkLabel: "Privacy Policy",
  consentTail: " and the processing of your personal data.",
  submitLabel: "Join Kin",
};
