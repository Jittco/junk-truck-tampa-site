import { Fragment, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import TrustindexWidget from "@/components/TrustindexWidget";
import HeroVideo from "./HeroVideo";
import { ReviewRating, Section, SectionHeading, Slashes } from "./brand";

/** Sections shared by the restyled service pages (dumpster, furniture). */

export interface PageCrumb {
  name: string;
  url: string;
}

interface PageHeroProps {
  crumbs: PageCrumb[];
  /** The h1. Break lines with <br />. */
  title: ReactNode;
  /** Smaller headline, for titles with long lines. */
  compact?: boolean;
  accent: ReactNode;
  intro: ReactNode;
  badges?: string[];
  /** Call and text buttons. */
  buttons: ReactNode;
  /** Small line under the buttons. */
  note?: ReactNode;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
    /** The person is at the left edge, so keep the photo clear of the text. */
    subjectLeft?: boolean;
  };
  /** Desktop only. The poster is the video's first frame. */
  video?: { mp4: string; webm: string; poster: string };
}

/** Classes for the two hero buttons, so they stay on one line on laptops. */
export const heroButton = "lg:whitespace-nowrap lg:px-4 lg:text-sm xl:px-5 xl:text-base";

/**
 * Same type and colours as the home page hero. Phones get the photo in full
 * under the buttons instead of behind the text.
 */
export const PageHero = ({ crumbs, title, compact = false, accent, intro, badges = [], buttons, note, image, video }: PageHeroProps) => (
  <section className="relative isolate overflow-hidden bg-hero-bg text-hero-text">
    <div className="relative mx-auto max-w-7xl px-5 pb-10 pt-32 sm:px-8 lg:z-10 lg:pb-20 lg:pt-40">
      <div className="max-w-3xl lg:max-w-[36rem] xl:max-w-[40rem]">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-hero-text/80">
            {crumbs.map((crumb, i) => (
              <Fragment key={crumb.url}>
                {i > 0 && <li aria-hidden="true">/</li>}
                <li>
                  {i === crumbs.length - 1 ? (
                    <span aria-current="page" className="font-semibold text-hero-text">{crumb.name}</span>
                  ) : (
                    <Link to={crumb.url} className="hover:underline">{crumb.name}</Link>
                  )}
                </li>
              </Fragment>
            ))}
          </ol>
        </nav>

        <div className="mt-6"><Slashes /></div>
        <h1
          className={`mt-4 font-hero font-black uppercase italic leading-[0.94] tracking-[-0.03em] ${
            compact
              ? "text-[clamp(1.75rem,9.4vw,3.75rem)] lg:text-[clamp(2.9rem,4.4vw,4.15rem)]"
              : "text-[clamp(2.25rem,12vw,4.5rem)] lg:text-[clamp(3.75rem,5.6vw,5.25rem)]"
          }`}
        >
          {title}
        </h1>
        <p className="mt-4 font-hero text-[clamp(1.25rem,6vw,2.25rem)] font-black uppercase italic leading-none tracking-[-0.02em] text-hero-accent">
          {accent}
        </p>
        <p className="mt-6 max-w-xl text-lg font-semibold leading-snug sm:text-xl">{intro}</p>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row">{buttons}</div>
        {note && <p className="mt-4 text-base text-hero-text/85">{note}</p>}

        {badges.length > 0 && (
          <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold sm:gap-x-5 sm:text-base">
            {badges.map((badge) => (
              <li key={badge} className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-hero-accent" strokeWidth={3.5} aria-hidden="true" />
                {badge}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-7 max-w-xs border-t border-hero-text/25 pt-5">
          <TrustindexWidget
            widgetId="db02508885bb5979d0866161d56"
            fallback={<ReviewRating />}
            className="grid min-h-[100px] min-w-0 content-center sm:min-h-20"
          />
        </div>
      </div>
    </div>

    <div className={`relative lg:absolute lg:bottom-1.5 lg:right-0 lg:top-[120px] ${image.subjectLeft ? "lg:w-1/2" : "lg:w-[56%]"}`}>
      <picture className="contents">
        {video && <source media="(min-width: 1024px)" srcSet={video.poster} />}
        <img
          src={image.src}
          alt={image.alt}
          className={`aspect-[4/3] w-full object-cover lg:aspect-auto lg:h-full ${image.subjectLeft ? "object-left" : ""}`}
          width={image.width}
          height={image.height}
          loading="eager"
          decoding="async"
          fetchPriority="high"
        />
      </picture>
      {video && <HeroVideo mp4={video.mp4} webm={video.webm} />}
      <div className={`absolute inset-y-0 -left-0.5 hidden bg-gradient-to-r from-hero-bg to-transparent lg:block ${image.subjectLeft ? "w-[12%]" : "w-[30%]"}`} />
    </div>
    <div className="relative h-1.5 w-full bg-hero-orange lg:z-10" />
  </section>
);

/** Google review wall, the same one as the home page. */
export const ReviewWall = ({ title }: { title: string }) => (
  <Section tone="sand">
    <SectionHeading title={title}>
      <ReviewRating className="mb-4 text-hero-bg" />
      <p>Real reviews from homeowners, contractors, and businesses across Tampa Bay.</p>
    </SectionHeading>
    <TrustindexWidget widgetId="70ae7c528dd947220a166ea296a" className="min-h-[300px]" lazy />
  </Section>
);

export const FaqSection = ({ title, faqs }: { title: string; faqs: { id: string; question: string; answer: ReactNode }[] }) => (
  <Section tone="paper">
    <SectionHeading title={title} />
    <Accordion type="single" collapsible className="w-full border-t-2 border-hero-bg">
      {faqs.map((faq) => (
        <AccordionItem key={faq.id} value={faq.id} className="border-b border-hero-bg/20">
          <AccordionTrigger className="gap-6 py-5 text-left hover:text-hero-banner hover:no-underline">
            <h3 className="m-0 font-inter text-lg font-bold sm:text-xl">{faq.question}</h3>
          </AccordionTrigger>
          <AccordionContent className="max-w-3xl pb-6 text-base leading-relaxed text-hero-muted sm:text-lg">
            {faq.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  </Section>
);

/** Green band that closes the page. */
export const ClosingBand = ({ title, text, buttons }: { title: string; text: ReactNode; buttons: ReactNode }) => (
  <section className="bg-hero-banner py-16 text-white md:py-20">
    <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
      <div>
        <h2 className="font-hero text-[clamp(1.7rem,7vw,2.25rem)] font-black uppercase italic leading-[1.02] tracking-[-0.02em] lg:text-[clamp(2.25rem,3.3vw,3rem)]">
          {title}
        </h2>
        <p className="mt-4 max-w-xl text-lg">{text}</p>
      </div>
      <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">{buttons}</div>
    </div>
  </section>
);

/** White button for the green band. */
export const bandButton = "!border-white !bg-white hover:!bg-hero-sand";
