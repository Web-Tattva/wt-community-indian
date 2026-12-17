# wt-community-indian: Temples, NGOs, Community & Events ("Indian Traditional")

A Web Tattva **foundation template**, created from [wt-base](https://github.com/Web-Tattva/wt-base). It covers the **Temples, NGOs, Community & Events** family in the **Indian Traditional** style: sacred mandala & rangoli SVG line-draw motifs (GSAP stroke-dashoffset via `HeavyEffect`), warm festive palettes (`sindoor`, `peacock`, `saffron`), and Devanagari-friendly typography (`Eczar + Hind` or `Rozha One + Poppins`).

Signature moment: **Mandala line-draw hero**, **aarti timings card**, **seva booking / 80G donation flow**, and **festival countdown**.

The demo is a fictional temple & charitable trust ("Shri Padmanabha Seva Mandir", Pune, INR prices, Section 80G mock receipts). Client sites and other niches are made by editing only `content/*.json`, `data/*.json`, `public/images/`, and theme tokens.

Frontend only. Forms, RSVPs, and 80G donations are UI-only with mock responses (see `src/lib/forms.ts`). A backend will replace `src/lib/data.ts` and `src/lib/forms.ts` later.

## Niches this template suits

Any community, spiritual, cultural, or non-profit organisation in India where visitors look for **causes/sevas, daily timings/schedules, upcoming events, live broadcasts, volunteering, and transparent 80G donations**:

- **Temples & Spiritual Centres:** Hindu temples, mathas, ashrams, meditation centres, dharmashalas, religious event organisers.
- **NGOs & Charitable Trusts:** Annadaan trusts, animal shelters / gaushalas, educational trusts, social welfare organisations, foundations.
- **Community, Cultural & Heritage:** Cultural associations, heritage trusts, museums, exhibition organisers, festival committees.
- **Ticketed Community Venues:** Event ticketing organisers, cultural auditoriums, family activity & heritage centres.

## Stack

Next.js 16 (App Router, static export) · React 19 · TypeScript strict · Tailwind CSS 4 · shadcn/ui (Radix) · next/font · zod 4 (lazy-loaded on forms via `lazyZodResolver`) · react-hook-form · GSAP (lazy-loaded via `HeavyEffect`) · pnpm.

## Rules

1. **No business text inside components.** Every word a visitor reads comes from `content/site.json`, `content/legal.json`, or `data/*.json`.
2. **All data access goes through `src/lib/data.ts` (server-only).** Never import JSON files in pages or components.
3. **Strict zod schemas** in `src/lib/schema.ts`; form schemas live in `src/lib/form-schemas.ts` and are loaded lazily by `src/lib/lazy-resolver.ts`.
4. **Static-export safe.** Every dynamic route (`/causes/[slug]`, `/events/[slug]`, `/legal/[slug]`) has `generateStaticParams` and `dynamicParams = false`.
5. **Performance & Accessibility.** Heavy motion (`mandalaHero`, `rangoli`) is gated by `<HeavyEffect>` and turns off when `features.lite` or `prefers-reduced-motion` is on. YouTube embeds and maps load on click (`YouTubeLite`, with the local `data/live.json` poster; `MapEmbed`). Keep static SVG posters in `motion/effects/rangoli-svg.tsx` (no GSAP import) so GSAP stays out of the first load; fonts use `preload: false` so the Devanagari subsets load on demand; the hero photo is hidden below 640px so the h1 is the mobile LCP.

## Switching the colour preset and font pairing

- **Colour preset:** Edit `content/site.json` → `theme.colorPreset`:
  - `"sindoor"` (default): Deep vermilion/maroon primary + antique gold highlight. Best for temples, heritage trusts, classical cultural centres.
  - `"peacock"` : Deep peacock teal primary + warm gold highlight. Best for spiritual centres, meditation retreats, museums, cultural associations.
  - `"saffron"`: Sacred saffron/terracotta primary + crimson highlight. Best for NGOs, gaushalas, festivals, social welfare trusts.
  Presets live in `src/theme/presets.ts` and `src/theme/tokens.ts`.
- **Font pairing:** Swap the one import in `src/theme/fonts.ts`:
  - `./font-pairings/heritage` (default): `Eczar` headings + `Hind` body (Latin + Devanagari).
  - `./font-pairings/festive`: `Rozha One` display headings + `Poppins` body (Latin + Devanagari).

## Sections and their props

Every section lives in `src/components/sections/` and is ordered per page in `content/site.json` → `pages.<page>.sections`. `SectionList` (`src/components/sections/registry.tsx`) alternates `default` / `surface` backgrounds automatically.

All shared sections accept `SectionBaseProps` (`id: string`, `tone?: "default" | "surface"`) and `copy: SectionCopy` (`{ eyebrow?, title, subtitle? }`):

| Key | Component | Props (besides `id`, `tone`) | Data source |
| --- | --- | --- | --- |
| `rangoli` | `RangoliDivider` | — | GSAP/SVG rangoli divider |
| `trustBadges` | `TrustBadgesSection` | `copy`, `badges` | `data/trust-badges.json` |
| `causes` | `CausesSection` | `copy`, `causes`, `causeCopy`, `learnMoreLabel`, `viewAll?` | `data/causes.json` |
| `events` | `EventsSection` | `copy`, `events`, `eventCopy`, `viewAll?` | `data/events.json` |
| `timings` | `TimingsSection` | `copy`, `timings`, `viewAll?` | `data/timings.json` |
| `stats` | `StatsSection` | `copy`, `stats`, `sampleLabel` | `data/stats.json` |
| `gallery` | `GallerySection` | `copy`, `items`, `viewAll?` | `data/gallery.json` |
| `testimonials` | `TestimonialsSection` | `copy`, `reviews`, `sampleLabel` | `data/testimonials.json` |
| `live` | `LiveSection` | `copy`, `live`, `playLabel` | `data/live.json` |
| `team` | `TeamSection` | `copy`, `team`, `sampleLabel` | `data/team.json` |
| `faq` | `FaqSection` | `copy`, `faqs` | `data/faqs.json` |
| `volunteerCta` | `VolunteerCtaSection` | `copy`, `externalLabel` | `site.json` → `blocks.volunteerCta` |
| `cta` | `CtaSection` | `copy`, `externalLabel` | `site.json` → `blocks.cta` |

### Page-only sections & interactive feature blocks (`src/components/features/`)

| Page | Key / Component | Purpose & Props |
| --- | --- | --- |
| `/` | `HeroSection` + `AartiTimingsCard` | `hero` copy, `timings`, `externalLabel` |
| `/` | `CountdownSection` + `FestivalCountdown` | `copy`, `event` (live countdown to next festival) |
| `/causes` | `causeCatalog` + `CauseCard` | All causes with INR donation progress bars |
| `/donate` | `donateFlow` + `DonateFlow` | `config`, `causes`, `trustName`, `endpoint` (monthly toggle, presets, PAN 80G, mock payment & receipt) |
| `/events` | `eventsExplorer` + `EventsExplorer` | `events`, `copy` (list + monthly calendar view + category filter) |
| `/events/[slug]` | `EventRsvpForm` | `eventSlug`, `eventTitle`, `passPriceInr`, `copy`, `endpoint` |
| `/timings` | `timingsSchedule` | Daily darshan/aarti, special tithis, visitor guidelines |
| `/gallery` | `GalleryExplorer` | `items`, `allLabel` (category filter) |
| `/live` | `liveStream` + `YouTubeLite` | Live darshan embed, broadcast timings, highlights |
| `/volunteer` | `volunteerForm` + `VolunteerForm` | `copy`, `endpoint` |
| `/reports` | `reportsList` + `ReportsExplorer` | `reports`, `allLabel`, `downloadLabel`, `previewLabel`, `downloadedNote` |
| `/contact` | `contactMain`, `map` | `ContactForm`, `ContactDetails`, `MapEmbed` |

## Pages & routes

`/` · `/about/` · `/causes/` · `/causes/<slug>/` · `/donate/` · `/events/` · `/events/<slug>/` · `/timings/` · `/gallery/` · `/live/` · `/volunteer/` · `/reports/` · `/faq/` · `/contact/` · `/legal/<slug>/` · `/404`

## JSON files to edit when adapting to a new niche

| File | What to change |
| --- | --- |
| `content/site.json` | `business`, `contact`, `nav`, `footer`, `seo`, `theme.colorPreset`, `features`, `blocks`, `pages` (copy & section order), `ui` |
| `content/legal.json` | Legal page templates with `{{placeholders}}` |
| `data/causes.json` | Causes/sevas, INR goals, raised amounts, suggested amounts, benefits, images |
| `data/events.json` | Events/festivals, dates, venues, schedules, Free RSVP vs Seva Pass pricing |
| `data/timings.json` | Daily schedule, special days/tithis, visitor guidelines |
| `data/reports.json` | Annual reports, 80G/12A certificates, audit statements, calendars |
| `data/live.json` | YouTube stream ID, broadcast timings, highlight recordings |
| `data/trust-badges.json` | Accountability/trust badges |
| `data/gallery.json` | Categorised WebP photos |
| `data/stats.json`, `data/team.json`, `data/testimonials.json`, `data/faqs.json` | Impact counters, trustees/leaders, devotee/donor stories, FAQs |
| `public/images/` | Local WebP images (`<= 200 KB` each); see `images.md` & `docs/CREDITS.md` |
