/**
 * zod schemas for every content file (content/*.json, data/*.json).
 *
 * - Objects are strict: an unknown or misspelled key is an error.
 * - `pnpm validate` (scripts/validate-content.ts) runs these plus cross-file checks.
 * - Form schemas live in src/lib/form-schemas.ts so zod is not bundled eagerly on form pages.
 */
import { z } from "zod";

import { ICON_NAMES } from "@/components/primitives/icon-names";
import { BUSINESS_CATEGORIES } from "@/lib/seo/categories";
import { COLOR_PRESET_NAMES } from "@/theme/presets";

/* -------------------------------------------------------------------------- */
/* Building blocks                                                            */
/* -------------------------------------------------------------------------- */

export const text = z.string().trim().min(1, "Must not be empty");

export const href = text.refine(
  (v) => /^(\/(?!\/)|#|https?:\/\/|mailto:|tel:)/.test(v),
  "Must start with '/', '#', 'https://', 'http://', 'mailto:' or 'tel:'",
);

export const imageSrc = text.refine(
  (v) => /^(\/(?!\/)|https:\/\/)/.test(v),
  "Must be a /public path (starting with '/') or an https:// URL",
);

export const slug = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and single hyphens");

const time24 = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Use 24h HH:MM, e.g. 09:30");

export const DAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"] as const;
export const daySchema = z.enum(DAYS);
export const iconName = z.enum(ICON_NAMES);

export const SOCIAL_PLATFORMS = [
  "facebook",
  "instagram",
  "youtube",
  "whatsapp",
  "x",
  "linkedin",
  "pinterest",
  "google",
  "threads",
  "telegram",
] as const;

export const SHARED_SECTION_KEYS = [
  "rangoli",
  "trustBadges",
  "causes",
  "events",
  "timings",
  "stats",
  "gallery",
  "testimonials",
  "live",
  "team",
  "faq",
  "volunteerCta",
  "cta",
] as const;

export type SharedSectionKey = (typeof SHARED_SECTION_KEYS)[number];
const sharedSectionKey = z.enum(SHARED_SECTION_KEYS);

export const linkSchema = z.strictObject({
  label: text,
  href,
});

export const imageSchema = z.strictObject({
  src: imageSrc,
  alt: z.string().trim(),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  blurDataURL: z.string().startsWith("data:image/").optional(),
});

export const sectionCopySchema = z.strictObject({
  eyebrow: text.optional(),
  title: text,
  subtitle: text.optional(),
});

export const pageSeoSchema = z.strictObject({
  title: text,
  description: text.max(300),
});

const pageHeaderSchema = z.strictObject({
  title: text,
  subtitle: text.optional(),
});

/* -------------------------------------------------------------------------- */
/* content/site.json                                                          */
/* -------------------------------------------------------------------------- */

const addressSchema = z.strictObject({
  street: text,
  locality: z.string().trim(),
  city: text,
  region: text,
  postalCode: text,
  country: text,
  countryCode: z.string().regex(/^[A-Z]{2}$/, "ISO 3166-1 alpha-2, e.g. IN"),
});

const hoursSchema = z.strictObject({
  days: z.array(daySchema).min(1),
  opens: time24,
  closes: time24,
});

const uiSchema = z.strictObject({
  skipToContent: text,
  home: text,
  openMenu: text,
  closeMenu: text,
  close: text,
  breadcrumb: text,
  menuTitle: text,
  toggleTheme: text,
  callNow: text,
  whatsapp: text,
  whatsappAria: text,
  email: text,
  getDirections: text,
  learnMore: text,
  viewAll: text,
  backToCauses: text,
  backToEvents: text,
  sampleBadge: text,
  externalLinkSuffix: text,
  contactInfo: z.strictObject({
    phone: text,
    email: text,
    address: text,
    hours: text,
    closed: text,
  }),
  days: z.strictObject({
    Mo: text,
    Tu: text,
    We: text,
    Th: text,
    Fr: text,
    Sa: text,
    Su: text,
  }),
  map: z.strictObject({
    load: text,
    note: text,
    iframeTitle: text,
  }),
  video: z.strictObject({
    play: text,
  }),
  cookie: z.strictObject({
    message: text,
    accept: text,
    decline: text,
    policyLink: text,
  }),
  causes: z.strictObject({
    raisedOf: text,
    supportersLabel: text,
    donateCta: text,
    sevaDakshinaLabel: text,
    allCategories: text,
  }),
  events: z.strictObject({
    rsvpCta: text,
    freeEntry: text,
    sevaPassLabel: text,
    spotsLeft: text,
    listView: text,
    calendarView: text,
    noEventsDay: text,
    allCategories: text,
    scheduleTitle: text,
    venueLabel: text,
    dateLabel: text,
    timeLabel: text,
  }),
  form: z.strictObject({
    labels: z.strictObject({
      name: text,
      phone: text,
      email: text,
      service: text,
      message: text,
      consent: text,
    }),
    placeholders: z.strictObject({
      name: z.string(),
      phone: z.string(),
      email: z.string(),
      message: z.string(),
    }),
    optional: text,
    selectService: text,
    submit: text,
    submitting: text,
    successTitle: text,
    successMessage: text,
    errorMessage: text,
    errors: z.strictObject({
      required: text,
      invalidEmail: text,
      invalidPhone: text,
      tooShort: text,
      tooLong: text,
      consent: text,
    }),
  }),
  footer: z.strictObject({
    contact: text,
    legal: text,
    followUs: text,
    gstin: text,
  }),
  legal: z.strictObject({
    lastUpdated: text,
  }),
  notFound: z.strictObject({
    code: text,
    title: text,
    message: text,
    cta: text,
  }),
});

const blocksSchema = z.strictObject({
  trustBadges: sectionCopySchema,
  causes: sectionCopySchema,
  events: sectionCopySchema,
  timings: sectionCopySchema,
  stats: sectionCopySchema,
  gallery: sectionCopySchema,
  testimonials: sectionCopySchema,
  live: sectionCopySchema,
  team: sectionCopySchema,
  faq: sectionCopySchema,
  volunteerCta: z.strictObject({
    eyebrow: text.optional(),
    title: text,
    subtitle: text,
    primary: linkSchema,
    secondary: linkSchema.optional(),
    highlights: z.array(text).max(4),
  }),
  cta: z.strictObject({
    title: text,
    subtitle: text.optional(),
    primary: linkSchema,
    secondary: linkSchema.optional(),
  }),
});

const pagesSchema = z.strictObject({
  home: z.strictObject({
    seo: pageSeoSchema,
    sections: z.array(z.enum(["hero", "countdown", ...SHARED_SECTION_KEYS])).min(1),
    hero: z.strictObject({
      eyebrow: text.optional(),
      title: text,
      subtitle: text,
      primaryCta: linkSchema,
      secondaryCta: linkSchema.optional(),
      highlights: z.array(text).max(4),
      image: imageSchema.optional(),
      aartiCardTitle: text,
      aartiCardLink: linkSchema,
    }),
    countdown: z.strictObject({
      eyebrow: text,
      title: text,
      subtitle: text,
      eventSlug: slug,
      daysLabel: text,
      hoursLabel: text,
      minsLabel: text,
      secsLabel: text,
      ctaLabel: text,
    }),
  }),
  about: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    sections: z.array(z.enum(["story", "values", ...SHARED_SECTION_KEYS])).min(1),
    story: z.strictObject({
      title: text,
      paragraphs: z.array(text).min(1),
      image: imageSchema.optional(),
    }),
    values: sectionCopySchema.extend({
      items: z
        .array(z.strictObject({ icon: iconName, title: text, description: text }))
        .max(6),
    }),
  }),
  causes: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    sections: z.array(z.enum(["causeCatalog", ...SHARED_SECTION_KEYS])).min(1),
    detail: z.strictObject({
      benefitsTitle: text,
      ctaTitle: text,
      ctaSubtitle: text.optional(),
      otherCausesTitle: text,
    }),
  }),
  donate: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    sections: z.array(z.enum(["donateFlow", ...SHARED_SECTION_KEYS])).min(1),
    flow: z.strictObject({
      presetAmounts: z.array(z.number().int().positive()).min(3).max(6),
      defaultAmount: z.number().int().positive(),
      oneTimeLabel: text,
      monthlyLabel: text,
      causeLabel: text,
      amountLabel: text,
      customAmountLabel: text,
      donorSectionTitle: text,
      nameLabel: text,
      emailLabel: text,
      phoneLabel: text,
      cityLabel: text,
      gotraLabel: text,
      sankalpLabel: text,
      g80ToggleLabel: text,
      g80Hint: text,
      panLabel: text,
      panPlaceholder: text,
      paymentTitle: text,
      paymentMethods: z.array(
        z.strictObject({
          id: z.enum(["upi", "card", "netbanking"]),
          label: text,
          hint: text,
        }),
      ),
      submitLabel: text,
      processingLabel: text,
      trustNote: text,
      receipt: z.strictObject({
        title: text,
        subtitle: text,
        refLabel: text,
        dateLabel: text,
        donorLabel: text,
        panLabel: text,
        causeLabel: text,
        amountLabel: text,
        frequencyLabel: text,
        trustRegLabel: text,
        trustRegValue: text,
        printLabel: text,
        newDonationLabel: text,
      }),
    }),
  }),
  events: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    sections: z.array(z.enum(["eventsExplorer", ...SHARED_SECTION_KEYS])).min(1),
    rsvp: z.strictObject({
      title: text,
      subtitle: text,
      nameLabel: text,
      phoneLabel: text,
      emailLabel: text,
      passesLabel: text,
      prasadLabel: text,
      prasadOptions: z.array(
        z.strictObject({
          value: z.enum(["none", "sattvic-prasad", "special-seva"]),
          label: text,
        }),
      ),
      submitLabel: text,
      successTitle: text,
      successNote: text,
      ticketLabel: text,
      anotherLabel: text,
    }),
  }),
  timings: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    sections: z.array(z.enum(["timingsSchedule", ...SHARED_SECTION_KEYS])).min(1),
    dailyTitle: text,
    specialTitle: text,
    guidelinesTitle: text,
  }),
  gallery: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    sections: z.array(z.enum(["galleryFull", ...SHARED_SECTION_KEYS])).min(1),
    allLabel: text,
  }),
  live: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    sections: z.array(z.enum(["liveStream", ...SHARED_SECTION_KEYS])).min(1),
    scheduleTitle: text,
    highlightsTitle: text,
  }),
  volunteer: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    sections: z.array(z.enum(["volunteerForm", ...SHARED_SECTION_KEYS])).min(1),
    form: z.strictObject({
      title: text,
      subtitle: text,
      sevaAreas: z.array(text).min(1),
      availabilities: z.array(text).min(1),
      nameLabel: text,
      phoneLabel: text,
      emailLabel: text,
      cityLabel: text,
      sevaAreaLabel: text,
      availabilityLabel: text,
      skillsLabel: text,
      skillsPlaceholder: text,
      consentLabel: text,
      submitLabel: text,
      submittingLabel: text,
      successTitle: text,
      successMessage: text,
      refLabel: text,
    }),
  }),
  reports: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    sections: z.array(z.enum(["reportsList", ...SHARED_SECTION_KEYS])).min(1),
    allLabel: text,
    downloadLabel: text,
    previewLabel: text,
    downloadedNote: text,
  }),
  faq: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    sections: z.array(sharedSectionKey).min(1),
  }),
  contact: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    sections: z.array(z.enum(["contactMain", "map", ...SHARED_SECTION_KEYS])).min(1),
    form: sectionCopySchema,
    info: sectionCopySchema,
    map: sectionCopySchema,
  }),
});

export const siteSchema = z.strictObject({
  url: z
    .url({ protocol: /^https?$/ })
    .refine((v) => !v.endsWith("/"), "No trailing slash, e.g. https://example.com"),
  locale: z.string().regex(/^[a-z]{2}(-[A-Z]{2})?$/, "e.g. en or en-IN"),
  business: z.strictObject({
    name: text,
    legalName: text,
    tagline: text,
    description: text.max(500),
    category: z.enum(BUSINESS_CATEGORIES),
    schemaType: text.optional(),
    foundedYear: z.number().int().min(1800).max(2100).optional(),
    priceRange: text.optional(),
    logo: imageSchema.optional(),
  }),
  contact: z.strictObject({
    phone: text.regex(/^\+?[\d\s\-()]{7,20}$/, "Digits, spaces, +, -, ( ) only"),
    whatsapp: z.string().regex(/^\d{8,15}$/, "Digits only incl. country code, no +"),
    whatsappMessage: text,
    email: z.email(),
    address: addressSchema,
    geo: z.strictObject({
      lat: z.number().min(-90).max(90),
      lng: z.number().min(-180).max(180),
    }),
    hours: z.array(hoursSchema),
    hoursNote: text.optional(),
  }),
  social: z.array(
    z.strictObject({
      platform: z.enum(SOCIAL_PLATFORMS),
      url: z.url({ protocol: /^https$/ }),
      label: text,
    }),
  ),
  youtube: z.strictObject({
    channelUrl: z.url({ protocol: /^https$/ }).optional(),
    featuredVideoId: z
      .string()
      .regex(/^[\w-]{11}$/, "11-character YouTube video id")
      .optional(),
    featuredVideoTitle: text.optional(),
  }),
  nav: z.strictObject({
    main: z.array(linkSchema).min(1).max(8),
    cta: linkSchema,
  }),
  footer: z.strictObject({
    about: text,
    columns: z.array(z.strictObject({ title: text, links: z.array(linkSchema).min(1) })).max(3),
    copyright: text,
  }),
  seo: z.strictObject({
    titleTemplate: text.refine((v) => v.includes("%s"), "Must contain %s"),
    defaultTitle: text,
    description: text.max(300),
    keywords: z.array(text),
    twitterHandle: z
      .string()
      .regex(/^@\w{1,15}$/, "e.g. @business")
      .optional(),
    noindex: z.boolean(),
  }),
  compliance: z.strictObject({
    cookieNotice: z.boolean(),
    legalPages: z.strictObject({
      privacy: z.boolean(),
      terms: z.boolean(),
      refund: z.boolean(),
      shipping: z.boolean(),
    }),
    legalLastUpdated: z.iso.date(),
    jurisdiction: text,
    gstin: text.optional(),
    grievanceOfficer: z
      .strictObject({
        name: text,
        email: z.email(),
      })
      .optional(),
  }),
  features: z.strictObject({
    lite: z.boolean(),
    smoothScroll: z.boolean(),
    whatsappButton: z.boolean(),
    mobileCallBar: z.boolean(),
    themeToggle: z.boolean(),
  }),
  theme: z.strictObject({
    defaultMode: z.enum(["light", "dark", "system"]),
    colorPreset: z.enum(COLOR_PRESET_NAMES),
  }),
  demoBadge: z.strictObject({
    enabled: z.boolean(),
    label: text,
    href: z.url({ protocol: /^https$/ }),
  }),
  forms: z.strictObject({
    endpoint: z.union([z.literal(""), z.url({ protocol: /^https$/ })]),
  }),
  blocks: blocksSchema,
  pages: pagesSchema,
  ui: uiSchema,
});

export type Site = z.infer<typeof siteSchema>;
export type UiStrings = Site["ui"];
export type Link = z.infer<typeof linkSchema>;
export type ImageData = z.infer<typeof imageSchema>;
export type SectionCopy = z.infer<typeof sectionCopySchema>;
export type Day = z.infer<typeof daySchema>;
export type SocialPlatform = (typeof SOCIAL_PLATFORMS)[number];

/* -------------------------------------------------------------------------- */
/* data/*.json                                                                */
/* -------------------------------------------------------------------------- */

const sample = z.boolean();

export const causeSchema = z.strictObject({
  slug,
  title: text,
  category: text,
  summary: text.max(220),
  description: z.array(text).min(1),
  icon: iconName,
  image: imageSchema,
  goalInr: z.number().int().positive(),
  raisedInr: z.number().int().nonnegative(),
  supporters: z.number().int().nonnegative(),
  suggestedAmounts: z.array(z.number().int().positive()).min(2),
  sevaDakshina: z.number().int().positive().optional(),
  benefits: z.array(text).min(1),
  featured: z.boolean(),
  seo: pageSeoSchema.optional(),
});

export const eventSchema = z.strictObject({
  slug,
  title: text,
  category: text,
  date: z.iso.date(),
  time: text,
  venue: text,
  summary: text.max(220),
  description: z.array(text).min(1),
  image: imageSchema,
  entryType: z.enum(["Free RSVP", "Seva Pass"]),
  passPriceInr: z.number().int().nonnegative(),
  capacity: z.number().int().positive(),
  registered: z.number().int().nonnegative(),
  featured: z.boolean(),
  schedule: z.array(z.strictObject({ time: text, activity: text })).min(1),
  seo: pageSeoSchema.optional(),
});

export const timingsSchema = z.strictObject({
  daily: z.array(
    z.strictObject({
      id: text,
      name: text,
      sanskritName: text.optional(),
      time: text,
      description: text,
      icon: iconName,
      highlight: z.boolean().optional(),
    }),
  ).min(1),
  specialDays: z.array(
    z.strictObject({
      day: text,
      title: text,
      timings: text,
      note: text,
    }),
  ),
  guidelines: z.array(text).min(1),
});

export const reportSchema = z.strictObject({
  id: text,
  title: text,
  category: text,
  year: text,
  fileSize: text,
  fileType: text,
  summary: text,
  highlights: z.array(text).min(1),
});

export const liveSchema = z.strictObject({
  youtubeId: z.string().regex(/^[\w-]{11}$/),
  streamTitle: text,
  statusLabel: text,
  scheduleNote: text,
  poster: imageSchema,
  dailyBroadcasts: z.array(
    z.strictObject({
      title: text,
      time: text,
      note: text,
    }),
  ),
  highlights: z.array(
    z.strictObject({
      title: text,
      duration: text,
      date: text,
      youtubeId: z.string().regex(/^[\w-]{11}$/),
    }),
  ),
});

export const trustBadgeSchema = z.strictObject({
  icon: iconName,
  title: text,
  text: text,
});

export const teamMemberSchema = z.strictObject({
  name: text,
  role: text,
  bio: text.optional(),
  image: imageSchema.optional(),
  sample,
});

export const testimonialSchema = z.strictObject({
  name: text,
  location: text.optional(),
  quote: text,
  rating: z.number().int().min(1).max(5),
  sample,
});

export const faqSchema = z.strictObject({
  question: text,
  answer: text,
});

export const galleryItemSchema = imageSchema.extend({
  category: text,
  title: text,
  caption: text.optional(),
});

export const statSchema = z.strictObject({
  value: text,
  label: text,
  sample,
});

export const causesSchema = z.array(causeSchema).min(1);
export const eventsSchema = z.array(eventSchema).min(1);
export const reportsSchema = z.array(reportSchema).min(1);
export const trustBadgesSchema = z.array(trustBadgeSchema);
export const teamSchema = z.array(teamMemberSchema);
export const testimonialsSchema = z.array(testimonialSchema);
export const faqsSchema = z.array(faqSchema);
export const gallerySchema = z.array(galleryItemSchema);
export const statsSchema = z.array(statSchema);

export type Cause = z.infer<typeof causeSchema>;
export type TempleEvent = z.infer<typeof eventSchema>;
export type TimingsData = z.infer<typeof timingsSchema>;
export type ReportItem = z.infer<typeof reportSchema>;
export type LiveData = z.infer<typeof liveSchema>;
export type TrustBadge = z.infer<typeof trustBadgeSchema>;
export type TeamMember = z.infer<typeof teamMemberSchema>;
export type Testimonial = z.infer<typeof testimonialSchema>;
export type Faq = z.infer<typeof faqSchema>;
export type GalleryItem = z.infer<typeof galleryItemSchema>;
export type Stat = z.infer<typeof statSchema>;

/* -------------------------------------------------------------------------- */
/* content/legal.json                                                         */
/* -------------------------------------------------------------------------- */

export const LEGAL_KEYS = ["privacy", "terms", "refund", "shipping"] as const;
export type LegalKey = (typeof LEGAL_KEYS)[number];

export const legalSchema = z.strictObject({
  pages: z
    .array(
      z.strictObject({
        key: z.enum(LEGAL_KEYS),
        slug,
        title: text,
        description: text.max(300),
        intro: z.array(text),
        sections: z
          .array(
            z.strictObject({
              heading: text,
              paragraphs: z.array(text).default([]),
              list: z.array(text).default([]),
            }),
          )
          .min(1),
      }),
    )
    .refine(
      (pages) => LEGAL_KEYS.every((k) => pages.filter((p) => p.key === k).length === 1),
      `Exactly one page per key: ${LEGAL_KEYS.join(", ")}`,
    ),
});

export type Legal = z.infer<typeof legalSchema>;
export type LegalPage = Legal["pages"][number];
