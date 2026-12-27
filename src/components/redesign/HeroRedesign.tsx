import { Check, Phone } from "lucide-react";
import TextPhotoButton from "./TextPhotoButton";
import HeroVideo from "./HeroVideo";
import heroMainImage from "@/assets/hero-main-page.webp";
import heroMp4 from "@/assets/hero-crew.mp4";
import heroWebm from "@/assets/hero-crew.webm";
import heroPoster from "@/assets/hero-crew-poster.webp";
import { ReviewRating } from "./brand";
import TrustindexWidget from "@/components/TrustindexWidget";
import { VOICE_PHONE, buildTelHref } from "@/config/hero";

const REASSURANCE = ["Free Quotes", "Upfront Pricing", "No Obligation"];

/**
 * Hero.
 *
 * Bold italic type set hard left, crew footage bleeding off the right. The
 * message is the customer's choice first, our labour second, then two ways to
 * act. Colours are the hero-* tokens; orange is a graphic accent only.
 */
const HeroRedesign = () => {
  return (
    <section className="relative isolate overflow-hidden bg-hero-bg">
      {/* Photo bleeds from the right. On mobile it sits behind everything at
          low contrast; from lg up it occupies its own column so the headline
          never has to fight the image for legibility. */}
      <div className="absolute inset-y-0 right-0 w-full lg:top-[120px] lg:w-[72%] 2xl:w-[68%]">
        {/* Phones keep the truck photo. Desktop gets the video's first frame,
            then the video itself fades in over it once the page has loaded. */}
        <picture className="contents">
          <source media="(min-width: 1024px)" srcSet={heroPoster} />
          <img
            src={heroMainImage}
            alt="Junk in the Truck Co crew on a job in Tampa Bay"
            className="h-full w-full object-cover lg:object-[100%_12%]"
            width={1920}
            height={1080}
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
        </picture>
        <HeroVideo mp4={heroMp4} webm={heroWebm} position="object-[100%_12%]" />
        {/* Phones: text sits over the whole photo, so shade it top to bottom. */}
        <div className="absolute inset-0 bg-gradient-to-b from-hero-bg/80 via-hero-bg/60 to-hero-bg/75 lg:hidden" />
        {/* Desktop: shade only the side the text is on. The element stops short
            of the right edge so nothing at all covers the crew there. */}
        <div className="absolute inset-y-0 -left-0.5 hidden w-[62%] bg-gradient-to-r from-hero-bg via-hero-bg/70 via-55% to-transparent lg:block" />
      </div>

      {/* Top padding clears the two-tier fixed nav (~128px). The old layout got
          this via pt-32 on <main>, which pushed the hero photo below the nav
          instead of letting it run behind it. */}
      <div className="relative mx-auto max-w-7xl px-5 pb-12 pt-36 sm:px-8 lg:pb-20 lg:pt-44">
        <div className="max-w-3xl">
          {/* The line above the headline is part of the h1, so the page's main
              heading says what we do and where. It looks the same as before. */}
          <h1>
            <span className="flex items-center gap-3 font-inter text-[0.7rem] font-semibold uppercase tracking-[0.06em] sm:tracking-[0.14em] text-hero-text sm:text-sm">
              <span className="flex gap-1" aria-hidden="true">
                {[0, 1, 2].map((n) => (
                  <span key={n} className="h-4 w-1.5 -skew-x-[20deg] bg-hero-orange" />
                ))}
              </span>
              Tampa&apos;s local junk removal team
            </span>{" "}
            <span className="mt-5 block font-hero text-[clamp(2.25rem,12.2vw,5.5rem)] font-black uppercase italic leading-[0.92] tracking-[-0.03em] text-hero-text lg:text-[clamp(4.5rem,6.6vw,6.25rem)]">
              Junk
              <br /> gotta go?
            </span>
          </h1>
          <p className="mt-4 font-hero text-[clamp(1.25rem,6.3vw,2.75rem)] font-black uppercase italic leading-none tracking-[-0.02em] text-hero-accent lg:text-[clamp(2.25rem,3.3vw,3.1rem)]">
            Take your space back.
          </p>

          <p className="mt-6 max-w-xl text-lg font-semibold leading-snug text-hero-text sm:text-xl">
            You decide what goes. You approve the price.{" "}
            <span className="sm:block">We handle the rest.</span>
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a
              href={buildTelHref(VOICE_PHONE)}
              aria-label={`Get started today: call Junk in the Truck Co at ${VOICE_PHONE} for a free quote`}
              className="group inline-flex items-center justify-center gap-3 rounded-xl border-2 border-hero-cta bg-hero-cta px-6 lg:px-5 xl:px-6 py-4 font-hero text-base font-black uppercase italic text-hero-bg transition-colors duration-200 hover:border-hero-accent hover:bg-hero-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Phone
                className="h-5 w-5 shrink-0 transition-transform duration-300 ease-out group-hover:-rotate-12"
                aria-hidden="true"
              />
              Get started today
            </a>
            <TextPhotoButton />
          </div>

          <ul className="mt-6 flex flex-wrap gap-x-3 gap-y-2 text-[0.8rem] font-semibold sm:gap-x-5 text-hero-text sm:text-base">
            {REASSURANCE.map((r) => (
              <li key={r} className="flex items-center gap-1 sm:gap-1.5">
                <Check className="h-4 w-4 text-hero-accent" strokeWidth={3.5} aria-hidden="true" />
                {r}
              </li>
            ))}
          </ul>

          {/* Proof sits with the text, not over the footage: the video ends on
              the verse painted on the truck, and a box there covered it. */}
          <div className="mt-7 flex max-w-md items-center gap-3 border-t min-[375px]:gap-4 border-hero-text/25 pt-5 text-hero-text sm:gap-8">
            {/* Live Google rating. Our own stars hold the spot until it loads;
                the min height matches the badge so nothing jumps. */}
            <TrustindexWidget
              widgetId="db02508885bb5979d0866161d56"
              fallback={<ReviewRating />}
              className="grid min-h-[100px] min-w-0 content-center sm:min-h-20"
            />
            <p className="border-l border-hero-text/25 pl-3 min-[375px]:pl-4 sm:pl-8">
              <span className="block whitespace-nowrap font-hero text-base font-black min-[375px]:text-lg italic leading-none sm:text-2xl">
                Same day
              </span>
              <span className="mt-1.5 block text-xs font-semibold sm:text-sm leading-none">Most jobs</span>
            </p>
          </div>
        </div>
      </div>

      {/* Full-bleed brand rule closing the section. */}
      <div className="relative h-1.5 w-full bg-hero-orange" />
    </section>
  );
};

export default HeroRedesign;
