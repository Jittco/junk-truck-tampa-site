import type { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { CalendarDays, Check, Phone } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import ServiceHead from "@/components/ServiceHead";
import SmsText from "@/components/SmsText";
import { SERVICE_AREAS } from "@/components/ServiceAreasLinks";
import { VOICE_PHONE, buildTelHref } from "@/config/hero";
import { servicePath, type SubService } from "@/data/services";
import { BrandButton, Section, SectionHeading, buttonClass, cardTitle, inlineLink } from "./brand";
import { ClosingBand, FaqSection, PageHero, ReviewWall, bandButton, heroButton } from "./pageBlocks";
import PriceRail from "./PriceRail";
import TextPhotoButton from "./TextPhotoButton";

const BOOK_URL = "https://book.housecallpro.com/book/JunkintheTruckco/2eef934dbbae44e09e5d7b3ec87330ae";
const GOOGLE_PROFILE = "https://share.google/8g6Efh9rhmdj578cp";
const CALL_HREF = buildTelHref(VOICE_PHONE);
const CITIES = ["Tampa", "Brandon", "Carrollwood", "Riverview", "Apollo Beach", "St. Petersburg", "Seffner", "Temple Terrace"];

const INCLUDES = [
  "Complete removal of all unwanted items",
  "Professional team with proper equipment",
  "Same-day and next-day service available",
  "Upfront pricing with no hidden fees",
  "Eco-friendly donation and recycling",
  "Complete cleanup and debris removal",
];

const STEPS = [
  ["Book Online", "Schedule your service online in 60 seconds or call us directly."],
  ["Free Estimate", "We'll assess your items and provide upfront, honest pricing."],
  ["Fast Removal", "Our professional team quickly and safely removes your items."],
  ["Responsible Disposal", "We donate, recycle, and dispose of items responsibly."],
];

const REASONS = [
  ["Upfront Pricing", "No hidden fees or surprises. We provide clear, honest pricing before we start."],
  ["Same-Day Service", "Quick response times with same-day and next-day service available."],
  ["Eco-Friendly Disposal", "We prioritize recycling and donation to minimize environmental impact."],
  ["Professional Team", "Experienced, insured team members who treat your property with respect."],
];

interface Photo {
  src: string;
  alt: string;
  width: number;
  height: number;
}

interface ServicePageProps {
  service: SubService;
  categoryName: string;
  categorySlug: string;
  relatedServices: SubService[];
  /** The h1. Its words should match service.heading. */
  title: ReactNode;
  accent: ReactNode;
  heroImage: Photo & { subjectLeft?: boolean };
  priceTitle: string;
  itemsTitle: string;
  items: string[];
  itemsPhoto: Photo;
  crewPhoto: Photo;
  /** What the service includes, in this service's own words. */
  includes?: string[];
  /** The four steps, as [name, text], in this service's own words. */
  steps?: string[][];
  /** Extra sections, shown after the list of items. */
  children?: ReactNode;
}

/**
 * Service page in the home page style. Furniture is the first one on it; the
 * others still use ServiceDetailPage until Carlos approves the look.
 */
const ServicePage = ({
  service,
  categoryName,
  categorySlug,
  relatedServices,
  title,
  accent,
  heroImage,
  priceTitle,
  itemsTitle,
  items,
  itemsPhoto,
  crewPhoto,
  includes = INCLUDES,
  steps = STEPS,
  children,
}: ServicePageProps) => {
  const { pathname } = useLocation();
  const lowerName = service.name.toLowerCase();

  return (
    <>
      <ServiceHead service={service} categoryName={categoryName} categorySlug={categorySlug} />
      <Navigation />

      <main>
        <PageHero
          crumbs={[
            { name: "Home", url: "/" },
            { name: "Services", url: "/services/" },
            { name: categoryName, url: `/services/${categorySlug}/` },
            { name: service.name, url: pathname },
          ]}
          title={title}
          accent={accent}
          intro={service.shortDescription}
          badges={["Same-Day Available", "Upfront Pricing", "No Obligation"]}
          buttons={
            <>
              <BrandButton href={CALL_HREF} className={heroButton}>
                <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
                Call {VOICE_PHONE}
              </BrandButton>
              <TextPhotoButton className={heroButton} />
            </>
          }
          note={
            <>
              Or{" "}
              <a href={BOOK_URL} target="_blank" rel="noopener noreferrer" className={inlineLink}>
                book online in 60 seconds
              </a>
            </>
          }
          image={heroImage}
        />

        <PriceRail title={priceTitle} />

        {/* What we take and what's included */}
        <Section tone="sand">
          <SectionHeading title={itemsTitle}>
            <p>{service.longDescription}</p>
          </SectionHeading>
          <ul className="grid gap-x-10 border-t-2 border-hero-bg sm:grid-cols-2 lg:grid-cols-4">
            {items.map((item) => (
              <li key={item} className={`flex items-center gap-3 border-b border-hero-bg/20 py-5 ${cardTitle}`}>
                <Check className="h-5 w-5 shrink-0 text-hero-cta-deep" strokeWidth={3} aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
            <img {...itemsPhoto} className="aspect-[6/5] w-full rounded-xl object-cover" loading="lazy" decoding="async" />
            <div>
              <h2 className="font-hero text-2xl font-black uppercase italic leading-tight tracking-[-0.02em] sm:text-3xl">
                What Our {service.name} Includes
              </h2>
              <ul className="mt-6 space-y-4">
                {includes.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-base font-semibold sm:text-lg">
                    <Check className="mt-1 h-5 w-5 shrink-0 text-hero-cta-deep" strokeWidth={3} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-base leading-relaxed text-hero-muted">
                We prioritize eco-friendly disposal through donation and recycling programs, ensuring your unwanted items are handled responsibly and sustainably.
              </p>
            </div>
          </div>
        </Section>

        {children}

        {/* How it works */}
        <Section tone="dark">
          <SectionHeading dark title={`How Our ${service.name} Works`} />
          <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {steps.map(([name, text], i) => (
              <li key={name} className="border-t-2 border-hero-accent pt-5">
                <p className="text-sm font-semibold text-hero-accent">Step {i + 1}</p>
                <h3 className={`mt-1 ${cardTitle}`}>{name}</h3>
                <p className="mt-2 text-base leading-relaxed text-hero-text/85">{text}</p>
              </li>
            ))}
          </ol>
          <BrandButton href={BOOK_URL} target="_blank" rel="noopener noreferrer" className="mt-12 w-full sm:w-auto">
            <CalendarDays className="h-5 w-5 shrink-0" aria-hidden="true" />
            Book Online in 60 Seconds
          </BrandButton>
        </Section>

        {/* Why us */}
        <Section tone="paper">
          <SectionHeading title="Why Choose Junk in the Truck Co?" />
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
            <img {...crewPhoto} className="aspect-[6/5] w-full rounded-xl object-cover" loading="lazy" decoding="async" />
            <ul className="border-t-2 border-hero-bg">
              {REASONS.map(([name, text]) => (
                <li key={name} className="border-b border-hero-bg/20 py-5">
                  <h3 className={cardTitle}>{name}</h3>
                  <p className="mt-1 text-base text-hero-muted">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </Section>

        <ReviewWall title="5-Star Rated in Tampa: Verified Customer Reviews" />

        <FaqSection
          title={`${service.name} FAQs`}
          faqs={service.faq.map((faq) => ({ id: faq.question, question: faq.question, answer: <SmsText>{faq.answer}</SmsText> }))}
        />

        <Contact title={`Get Your Free ${service.name} Quote`} formTitle={`Request ${lowerName}`} />

        {/* Where */}
        <Section tone="paper">
          <SectionHeading title={`${service.name} Across Tampa Bay`}>
            <p>
              South Tampa is our home base. We provide {lowerName} throughout Hillsborough and Pinellas counties, including {CITIES.slice(0, -1).join(", ")}, and {CITIES[CITIES.length - 1]}.
            </p>
          </SectionHeading>
          <ul className="grid gap-x-10 border-t-2 border-hero-bg sm:grid-cols-2 lg:grid-cols-4">
            {SERVICE_AREAS.map((area) => (
              <li key={area.href} className="border-b border-hero-bg/20">
                <Link to={area.href} className="block py-4 text-base font-semibold hover:text-hero-banner hover:underline">
                  {service.name} in {area.name}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-base text-hero-muted">
            <Link to="/service-areas/" className={`text-hero-bg ${inlineLink}`}>View all service areas</Link>, or{" "}
            <a href={GOOGLE_PROFILE} target="_blank" rel="noopener" className={`text-hero-bg ${inlineLink}`}>
              see our location, hours and reviews on Google
            </a>
            .
          </p>
        </Section>

        {/* Other services */}
        {relatedServices.length > 0 && (
          <Section tone="sand">
            <SectionHeading title={`Related ${categoryName}`}>
              <p>Explore our other {categoryName.toLowerCase()} options in Tampa Bay.</p>
            </SectionHeading>
            <ul className="grid gap-10 md:grid-cols-3 md:gap-6 lg:gap-8">
              {relatedServices.slice(0, 3).map((related) => (
                <li key={related.slug}>
                  <img
                    src={related.heroImage}
                    alt={`${related.name} in Tampa Bay`}
                    className="aspect-[3/2] w-full rounded-xl object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                  <h3 className={`mt-5 ${cardTitle}`}>{related.name}</h3>
                  <p className="mt-2 text-base leading-relaxed text-hero-muted">{related.shortDescription}</p>
                  <Link to={servicePath(categorySlug, related.slug)} className={`mt-3 inline-block ${inlineLink}`}>
                    View {related.name}
                  </Link>
                </li>
              ))}
            </ul>
            <Link to={`/services/${categorySlug}/`} className={`mt-10 w-full sm:w-auto ${buttonClass("outline")}`}>
              View All {categoryName}
            </Link>
          </Section>
        )}

        <ClosingBand
          title="Ready to Get Started?"
          text="Get your free estimate now and schedule your service today."
          buttons={
            <>
              <BrandButton href={BOOK_URL} target="_blank" rel="noopener noreferrer" className={bandButton}>
                <CalendarDays className="h-5 w-5 shrink-0" aria-hidden="true" />
                Book Online in 60 Seconds
              </BrandButton>
              <BrandButton href={CALL_HREF} variant="outlineLight">
                <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
                Call {VOICE_PHONE}
              </BrandButton>
            </>
          }
        />
      </main>

      <Footer />
    </>
  );
};

export default ServicePage;
