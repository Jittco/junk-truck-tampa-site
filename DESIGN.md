# Junk in the Truck Co — design system

What the site looks like and why. Read this before changing anything visual, so
new work matches what is already there instead of drifting.

---

## The idea

This is a family junk removal company, not a national franchise. The design
should feel like a real local crew: warm, direct, a bit loud, never corporate.
Signature green for action, deep charcoal, orange from the truck logo as an
accent, warm off-white paper rather than clinical white.

The homepage is ordered around what an anxious customer actually wants to know,
in order: **can you come today** (hero), **what will it cost** (price rail),
**can I see proof** (before/after), then everything else. Price and proof used to
sit below four sections of marketing copy. They do not any more. Keep that order.

## Colour

Defined in `tailwind.config.ts` and `src/index.css`.

**Home page, header and footer: the `hero-*` tokens.** The owner approved this
palette and wants the whole home page to use it.

| Token | Hex | Use |
|---|---|---|
| `hero-bg` | `#141A16` | Charcoal: hero, dark sections, footer, text on light. |
| `hero-text` / `hero-paper` | `#F7F5EF` | Warm white: text on dark, light sections. |
| `hero-sand` | `#ECE8DD` | Alternate light section. |
| `hero-muted` | `#4A534C` | Secondary text on light. |
| `hero-cta` | `#23A954` | Primary buttons, with charcoal text. |
| `hero-accent` | `#53D76C` | Bright green, on charcoal only. |
| `hero-banner` | `#126B36` | Announcement bar, trust band, prices and links on light. |
| `hero-orange` | `#E88B32` | Graphic accent only: slashes, rules. Never text or buttons. |
| `hero-gold` | `#F5B52E` | Review stars only. |

**Other pages** still use the older palette below. Do not bring it back to the
home page, neon `#18D13D` and Anton in particular.

**Brand**

| Token | Hex | Use |
|---|---|---|
| `brand-green` | `#18D13D` | Buttons, calls to action. The action colour. |
| `brand-green-deep` | `#12A82F` | Hover state for green. |
| `brand-orange` | `#E98922` | Accent, sampled from the truck logo artwork. |
| `brand-orange-deep` | `#C96F14` | Hover state for orange. |

**Neutrals — warm on purpose**

| Token | Hex | Use |
|---|---|---|
| `ink-900` | `#17120F` | Darkest text. Near-black but warm, never pure black. |
| `ink-800` | `#221B16` | Headings on light backgrounds. |
| `ink-700` | `#31271F` | Body text. |
| `ink-500` | `#6B5D53` | Secondary text, captions. |
| `ink-300` | `#A99C92` | Disabled, hairlines. |
| `sand-50` | `#FAF6F1` | Page background. Warm off-white. |
| `sand-100` | `#F2EBE2` | Alternating section background. |
| `sand-200` | `#E5DACB` | Borders, dividers. |

There is no pure `#000` or `#FFF` anywhere in the redesigned sections. The
neutrals are tinted toward the logo's orange, which is what makes the orange feel
native to the page rather than pasted on. Keep that.

**Sister company**

DND navy `#061638` appears only in the DND callout and on `/partners`. It is
their colour, used deliberately so a referral block reads as a different company
at a glance. Do not use it anywhere else.

## Type

| Role | Typeface | Notes |
|---|---|---|
| Home page headlines, buttons | **Montserrat Black Italic** | `font-hero font-black italic uppercase`. Self-hosted. Also the footer. |
| Display / headings, other pages | **Anton** | Also aliased as `font-display`. Condensed, heavy, shouty in a good way. |
| Body | **Inter** | Everything readable. |
| Alternates | Changa One, Poppins | Present in the config, used sparingly. |

Headings get `text-wrap: balance`. That is set globally in CSS rather than as a
utility class on components, because Lovable rewrites component class strings
when the site is edited there and would silently strip it.

## Components worth knowing

Redesigned pieces live in `src/components/redesign/`:

- **`HeroRedesign`** — Montserrat Black Italic (`font-hero font-black italic`,
  self-hosted) over deep charcoal. Colours are the `hero-*`
  tokens in `tailwind.config.ts`, shared with the site header. Orange is a
  graphic accent there, never text or buttons. The owner chose the
  text colours on `hero-cta`: charcoal on the hero button, bold white on the
  header and phone-bar buttons.
  The scrim stops short of the right edge deliberately: a full-width gradient
  rendered the photo flat black even with transparent end stops. The section
  uses `isolate` and no negative z-index, because a negative z-index escaped the
  section and painted the hero image behind the page background.
  On desktop (1024px and up) `HeroVideo` fades a silent crew video in over a
  still of its first frame, after page load. Phones and tablets keep the truck
  photo and never download the video. The rate card on the clipboard is
  blurred in the video files; do not swap in the raw footage. Keep boxes off the
  footage: it ends on the verse painted on the truck.
- **`brand.tsx`** — The shared pieces every home page section is built from:
  `Section` (paper, sand or dark), `SectionHeading`, `BrandButton`, `cardTitle`,
  `ReviewRating`. Change type, colour, buttons or spacing here, not per section.
- **`PriceRail`** — Real price tiers, straight after the hero.
- **`ProofSection`** — The only before/after on the home page. No slider, at the
  owner's request: the before is shown at full size and visitors scroll into the
  after. Garage, hot tub and shed, each told as "The problem" then "Problem
  solved", all real jobs from the owner's photos. Never add an illustration here.
  The garage shows both photos; hot tub and shed swap to the after on a tap. (`BeforeAfter`, the old carousel, is
  still used by the residential page.)
- **`TextPhotoButton`** — Opens a text to the business with the message prefilled;
  the customer attaches the photo in Messages. No `sms:` link can carry an
  attachment; that is a platform limit, not a bug.

## Voice

Plain, specific, and never salesy. Concrete numbers beat adjectives.

Good, and actually on the site:

> Most garage cleanouts run $400–$950.

> Snap a photo of your pile, text it to 813-531-9858, and we'll text a price
> back within 24 hours — no walkthrough, no sales call.

> You point. We carry it down the stairs, sweep up after, and haul it off — no
> dumpster parked in your driveway for a week.

Avoid: "premium", "seamless", "we pride ourselves on", "your trusted partner".

**Never claim a photo is a real customer job unless it is.** Some before/after
images on this site are AI-generated demonstrations. Copy describes the service,
never the specific customer. This came up once and was corrected; do not
reintroduce it.

## Rules that are easy to break

- **A Tailwind class that isn't in the config emits nothing.** This has caused
  three separate silent failures — `bg-cta-green` existed only as a raw CSS
  variable, `via-22%` isn't on the default 5% gradient scale. If a colour or
  spacing value doesn't appear, check the built CSS before assuming the markup
  is wrong.
- **Check the rendered page, not the source.** Lazy-loaded images frequently
  report as broken in automated checks when they are simply not scrolled into
  view yet.
- Review count on the site is **485+** (`REVIEW_PROOF`), from the live review widget. Do not lower
  it based on a scraped number from somewhere else.
