import { Phone, Camera } from "lucide-react";
import TextPhotoButton from "./TextPhotoButton";
import HeroVideo from "./HeroVideo";
import heroMainImage from "@/assets/hero-main-page.webp";
import heroPoster from "@/assets/hero-crew-poster.webp";
import {
  VOICE_PHONE,
  SMS_PHONE,
  SMS_VERIFIED,
  SMS_REPLY_WINDOW,
  PRICE_ANCHOR,
  REVIEW_PROOF,
  SMS_BODY,
  buildSmsHref,
  buildTelHref,
} from "@/config/hero";

/**
 * Hero.
 *
 * Deliberately not the centered-headline-over-a-photo layout the rest of the
 * category uses. The type is set hard left at a size that crowds the frame, the
 * photo bleeds off the right edge, and an orange rule runs the full width under
 * the whole thing — the page should read as a poster before it reads as a
 * website.
 *
 * Content order follows what a junk-removal buyer is actually anxious about, in
 * order: can you come today, what will it cost, how do I reach you, and has
 * anyone else trusted you.
 */
const HeroRedesign = () => {
  return (
    <section className="relative isolate overflow-hidden bg-hero-bg">
      {/* Photo bleeds from the right. On mobile it sits behind everything at
          low contrast; from lg up it occupies its own column so the headline
          never has to fight the image for legibility. */}
      <div className="absolute inset-y-0 right-0 w-full lg:w-[68%]">
        {/* Phones keep the truck photo. Desktop gets the video's first frame,
            then the video itself fades in over it once the page has loaded. */}
        <picture className="contents">
          <source media="(min-width: 1024px)" srcSet={heroPoster} />
          <img
            src={heroMainImage}
            alt="Junk in the Truck Co crew on a job in Tampa Bay"
            className="h-full w-full object-cover lg:object-right"
            width={1920}
            height={1080}
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
        </picture>
        <HeroVideo />
        {/* Scrim: heavy on mobile where text overlaps the photo, and a hard
            left-edge fade on desktop so the photo dissolves into the ink
            rather than sitting in a box. */}
        <div className="absolute inset-0 bg-hero-bg/75 lg:hidden" />
        {/* Desktop scrim spans only the LEFT 60% of the photo column rather than
            sitting over all of it. A full-width overlay with transparent end
            stops still rendered the crew and the branded truck as flat black in
            practice; constraining the element itself means there is physically
            nothing above the right side of the photo. Verified against the
            deployed preview, not just the build. */}
        <div className="absolute inset-y-0 -left-0.5 hidden w-3/5 bg-gradient-to-r from-hero-bg via-hero-bg/85 via-55% to-transparent lg:block" />
      </div>

      {/* Top padding clears the two-tier fixed nav (~128px). The old layout got
          this via pt-32 on <main>, which pushed the hero photo below the nav
          instead of letting it run behind it. */}
      <div className="relative mx-auto grid max-w-7xl gap-y-10 px-5 pb-16 pt-40 sm:px-8 lg:grid-cols-[minmax(0,1fr)_44%] lg:pb-24 lg:pt-48">
        <div className="max-w-2xl">
          <p className="flex items-center gap-3 font-display text-[0.7rem] uppercase tracking-[0.3em] text-hero-accent">
            <span className="h-px w-8 bg-hero-accent" aria-hidden="true" />
            Tampa Bay&apos;s local junk removal team
          </p>

          <h1 className="mt-6 font-display text-[clamp(3.25rem,9vw,6.5rem)] uppercase leading-[0.88] tracking-[-0.01em] text-hero-text">
            Junk gotta go.
          </h1>
          <p className="mt-4 font-display text-[clamp(1.75rem,4.6vw,3.25rem)] uppercase leading-[0.95] text-hero-accent">
            Take your space back.
          </p>

          <p className="mt-7 max-w-lg text-lg leading-relaxed text-hero-text">
            Get your space back without lifting a finger. We&apos;ll handle the
            lifting, loading, and hauling with upfront pricing.
          </p>

          {PRICE_ANCHOR && (
            <p className="mt-5 inline-block border-l-2 border-hero-accent pl-4 font-display text-lg uppercase tracking-wide text-hero-text">
              {PRICE_ANCHOR}
            </p>
          )}

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href={buildTelHref(VOICE_PHONE)}
              className="group inline-flex items-center justify-center gap-3 bg-brand-green px-8 py-5 font-display text-lg uppercase tracking-wide text-ink-900 transition-colors duration-200 hover:bg-brand-green-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hero-text"
            >
              <Phone
                className="h-5 w-5 transition-transform duration-300 ease-out group-hover:-rotate-12"
                aria-hidden="true"
              />
              Get started today
            </a>

            {/* Shown on every breakpoint, not just mobile: on desktop it still
                resolves to a pre-addressed message for anyone with Messages
                linked to their Mac, and the number below covers everyone else. */}
            <TextPhotoButton variant="solid" />
          </div>

          {/* The text-a-photo promise, spelled out. On desktop sms: links do
              nothing, so this reads as an instruction rather than a button.
              The reply window is stated explicitly: "get a price back" with no
              timeframe reads as instant, and a customer expecting instant who
              waits a day feels ignored. */}
          {SMS_PHONE && (
            <p className="mt-4 text-sm text-hero-text/80">
              <Camera
                className="mr-1.5 inline h-4 w-4 align-[-2px] text-hero-accent"
                aria-hidden="true"
              />
              Snap a photo of your pile, text it to{" "}
              <a
                href={buildSmsHref(SMS_PHONE, SMS_BODY)}
                className="font-semibold text-hero-text underline underline-offset-4 hover:text-hero-accent"
              >
                {SMS_PHONE}
              </a>
              , and we&apos;ll text a price back {SMS_REPLY_WINDOW} — no
              walkthrough, no sales call.{" "}
              <span className="text-hero-text/60">
                In a hurry? Call{" "}
                <a
                  href={buildTelHref(VOICE_PHONE)}
                  className="whitespace-nowrap font-semibold text-hero-text underline underline-offset-4 hover:text-hero-accent"
                >
                  {VOICE_PHONE}
                </a>{" "}
                and we&apos;ll price it on the spot.
              </span>
              {/* Safety guard, not a placeholder. If SMS_PHONE is ever pointed
                  at a line that cannot receive picture messages, this warns
                  rather than letting the page make a promise the number cannot
                  keep. Currently inert because the number is verified. */}
              {!SMS_VERIFIED && (
                <span className="mt-1 block text-xs text-hero-accent">
                  Photo texting is being set up on this number.
                </span>
              )}
            </p>
          )}
        </div>

        {/* Proof rail. Sits in the photo column on desktop so the numbers read
            against the truck rather than floating in dead space. */}
        <div className="self-end lg:pb-2">
          <dl className="grid grid-cols-3 gap-px overflow-hidden border border-hero-text/15 bg-hero-text/15 lg:ml-auto lg:max-w-sm">
            {[
              { n: REVIEW_PROOF, l: "Google reviews" },
              { n: "5.0", l: "Star average" },
              { n: "Same day", l: "Most jobs" },
            ].map((s) => (
              <div key={s.l} className="bg-hero-bg/85 px-4 py-5 text-center">
                <dt className="font-display text-2xl leading-none text-hero-text">
                  {s.n}
                </dt>
                <dd className="mt-2 text-[0.7rem] uppercase tracking-[0.12em] text-hero-text/75">
                  {s.l}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Full-bleed brand rule closing the section. */}
      <div className="relative h-1.5 w-full bg-hero-accent" />
    </section>
  );
};

export default HeroRedesign;
