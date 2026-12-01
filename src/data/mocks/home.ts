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
  /** CSS object-position for the portrait crop, from kinyoga.org. */
  position?: string;
  styles?: readonly string[];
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
  /** Line at the foot of the intro card. */
  description?: string;
  /** Link at the foot of the intro card, used when there are no socials. */
  link?: CtaLink;
  /** Frosted pill on each portrait. */
  badge?: string;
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

export type SessionKind = "morning" | "evening" | "weekend" | "event";

export interface ScheduleSession {
  time: string;
  title: string;
  price: string;
  kind: SessionKind;
}

export interface ScheduleDay {
  /** Day of the month. */
  date: number;
  sessions: readonly ScheduleSession[];
  status?: "today" | "special" | "closed";
  /** Label for a special or closed day. */
  label?: string;
}

export interface ScheduleInfoCard {
  title: string;
  meta?: string;
  body: string;
}

export interface ScheduleContent {
  eyebrow: string;
  title: string;
  description: string;
  infoCards: readonly ScheduleInfoCard[];
  notice: { title: string; lines: readonly string[] };
  legend: readonly { kind: SessionKind; label: string }[];
  weekdays: readonly string[];
  /** Empty cells before the 1st (Monday-first grid). */
  leadingBlanks: number;
  days: readonly ScheduleDay[];
  cta: CtaLink;
}

export const SITE_NAV: readonly NavLink[] = [
  { label: "Home", href: "#hero" },
  { label: "Schedule", href: "#schedule" },
  { label: "Teachers", href: "#team" },
  { label: "Pricing", href: "#about" },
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
    { label: "See the schedule", href: "#schedule" },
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
    { label: "See the schedule", href: "#schedule" },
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
    { label: "See the schedule", href: "#schedule" },
  ],
};

const TEACHERS = "/assets/kin/teachers";

export const TEAM_CONTENT: TeamContent = {
  eyebrow: "Private Sessions",
  title: "Meet the people behind Kin.",
  description:
    "Experienced teachers who share one belief: yoga should feel accessible to everyone.",
  link: { label: "Find your teacher", href: "https://kinyoga.org/teachers" },
  badge: "Online sessions available",
  socials: [],
  members: [
    {
      name: "Ana",
      role: "Yoga & Meditation Teacher",
      image: `${TEACHERS}/ana.jpg`,
      position: "65% 30%",
      styles: ["Hatha", "Meditation", "Breathwork"],
    },
    {
      name: "Thyra-Valeska",
      role: "Yoga & Movement Teacher",
      image: `${TEACHERS}/thyra.jpg`,
      position: "50% 30%",
      styles: ["Hatha", "Vinyasa", "Bhakti", "Qigong"],
    },
    {
      name: "Melissa",
      role: "Holistic Nutrition Coach & Yoga Teacher",
      image: `${TEACHERS}/melissa.jpg`,
      position: "50% 30%",
      styles: ["Yin", "Restorative", "Vinyasa"],
    },
    {
      name: "Mel",
      role: "Yin Yoga, Yoga Nidra & Meditation Teacher",
      image: `${TEACHERS}/mel.jpg`,
      position: "50% 30%",
      styles: ["Yin", "Yoga Nidra", "Sound Healing"],
    },
    {
      name: "Livy",
      role: "Yoga Teacher",
      image: `${TEACHERS}/livy.jpg`,
      position: "54% 45%",
      styles: ["Ashtanga", "Vinyasa", "Meditation"],
    },
  ],
  more: {
    title: "Private Yoga Sessions. Find the right person to support your individual practice.",
    cta: "Enquire now",
    href: "https://kinyoga.org/teachers",
  },
};

const PRICE = "£6.50";
const AM = "10:30–11:00 am";
const PM = "7:00–7:30 pm";
const WKND = "8:30–9:00 am";
const am = (title: string): ScheduleSession => ({ time: AM, title, price: PRICE, kind: "morning" });
const pm = (title: string): ScheduleSession => ({ time: PM, title, price: PRICE, kind: "evening" });
const wk = (title: string): ScheduleSession => ({ time: WKND, title, price: PRICE, kind: "weekend" });

export const SCHEDULE_CONTENT: ScheduleContent = {
  eyebrow: "Live class schedule",
  title: "December 2026",
  description: "Times are shown in UK time.",
  infoCards: [
    {
      title: "Regular live classes",
      meta: "30 minutes · £6.50 per class",
      body: "Kin members can join any regular live class, with unlimited bookings across the weekly schedule.",
    },
    {
      title: "Weekend workshops",
      body: "Workshops vary in format and duration. Members receive exclusive discounts on selected workshops, special events and retreats.",
    },
  ],
  notice: {
    title: "Christmas & New Year schedule",
    lines: [
      "No live classes on Christmas Day (25 December), Boxing Day (26 December) or New Year’s Day (1 January).",
      "Morning and evening classes run 28–30 December. 27 and 31 December are morning-only classes.",
    ],
  },
  legend: [
    { kind: "morning", label: "Morning" },
    { kind: "evening", label: "Evening" },
    { kind: "weekend", label: "Weekend" },
    { kind: "event", label: "Special event" },
  ],
  weekdays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  leadingBlanks: 1,
  days: [
    { date: 1, status: "today", sessions: [am("Sol Flow"), pm("Gentle Hatha")] },
    { date: 2, sessions: [am("Vinyasa with Qigong"), pm("Yin & Yoga Nidra")] },
    { date: 3, sessions: [am("Somatic Hatha Yoga"), pm("Gentle Vinyasa")] },
    { date: 4, sessions: [am("Gentle Heart Openers"), pm("Yin Yoga")] },
    { date: 5, sessions: [wk("Gentle Flow — Vinyasa with Yin")] },
    { date: 6, sessions: [wk("Bhakti Sunday — Joy & Stillness")] },
    { date: 7, sessions: [am("Asana, Mudras, Mantras & Meditation"), pm("Yin & Yoga Nidra")] },
    { date: 8, sessions: [am("Sol Flow"), pm("Gentle Hatha")] },
    { date: 9, sessions: [am("Vinyasa with Qigong"), pm("Soma Flow")] },
    { date: 10, sessions: [am("Somatic Hatha Yoga"), pm("Gentle Vinyasa")] },
    { date: 11, sessions: [am("Gentle Hip Openers"), pm("Yin Yoga")] },
    { date: 12, sessions: [wk("Yoga for Joint Mobility")] },
    { date: 13, sessions: [wk("Breathwork & Meditation")] },
    { date: 14, sessions: [am("Fascia & Flow"), pm("Soma Flow")] },
    { date: 15, sessions: [am("Sol Flow"), pm("Gentle Hatha")] },
    { date: 16, sessions: [am("Vinyasa with Qigong"), pm("Yin & Yoga Nidra")] },
    { date: 17, sessions: [am("Somatic Hatha Yoga"), pm("Gentle Vinyasa")] },
    { date: 18, sessions: [am("Gentle Heart Openers"), pm("Yin Yoga")] },
    { date: 19, sessions: [wk("Fascia & Flow")] },
    { date: 20, sessions: [wk("Gentle Flow — Vinyasa with Yin")] },
    { date: 21, sessions: [am("Asana, Mudras, Mantras & Meditation"), pm("Yin & Yoga Nidra")] },
    { date: 22, sessions: [am("Sol Flow"), pm("Gentle Hatha")] },
    { date: 23, sessions: [am("Vinyasa with Qigong"), pm("Breathwork & Meditation")] },
    { date: 24, sessions: [am("Self-Love & Inner Celebration — Dance Meditation")] },
    {
      date: 25,
      status: "special",
      label: "Special event",
      sessions: [
        {
          time: "6:00–8:00 pm",
          title: "Virtual Christmas Party",
          price: "Members £2 · Non-members £15",
          kind: "event",
        },
      ],
    },
    { date: 26, status: "closed", label: "No live classes", sessions: [] },
    { date: 27, sessions: [wk("Breathwork & Meditation")] },
    { date: 28, sessions: [am("Asana, Mudras, Mantras & Meditation"), pm("Yin & Yoga Nidra")] },
    { date: 29, sessions: [am("Sol Flow"), pm("Yoga for Joint Mobility")] },
    { date: 30, sessions: [am("Vinyasa with Qigong"), pm("Soma Flow")] },
    { date: 31, sessions: [am("Gentle Heart Openers")] },
  ],
  cta: { label: "Join Kin", href: "#contact" },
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
