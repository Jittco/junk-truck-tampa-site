import { Fragment } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Check, MessageSquareText, Phone, X } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import TrustindexWidget from "@/components/TrustindexWidget";
import YouTubeLite from "@/components/YouTubeLite";
import { BrandButton, ReviewRating, Section, SectionHeading, Slashes, cardTitle, inlineLink } from "@/components/redesign/brand";
import { buildTelHref, buildSmsHref } from "@/config/hero";
import HeroVideo from "@/components/redesign/HeroVideo";
import heroMp4 from "@/assets/hero-dumpster.mp4";
import heroWebm from "@/assets/hero-dumpster.webm";
import heroPoster from "@/assets/hero-dumpster-poster.webp";
import dumpsterImg from "@/assets/dumpster-driveway.webp";
import thumbsUpImg from "@/assets/dumpster-thumbs-up.webp";

const PHONE = "844-858-6546";
const TEXT_PHONE = "813-531-9858";

/**
 * Never link this page to the Housecall Pro BOOKING page. That flow is junk
 * removal only: it opens with "Welcome to Junk in the Truck Co Junk Removal",
 * gates on a zip code, and has no dumpster option. The buttons call or text.
 *
 * The Housecall Pro REQUEST form near the bottom is different, and Carlos asked
 * for it here (December 2026). It is the same form as the home page, so the
 * text above it asks people to say it is for a dumpster, with size and dates.
 */
const CALL_HREF = buildTelHref("+1" + PHONE);
const TEXT_HREF = buildSmsHref(
  "+1" + TEXT_PHONE,
  "Hi! I'd like to check dumpster availability for:"
);

/**
 * Confirmed customer-facing dumpster pricing (October 2026). Every rental
 * period includes 1 ton; overage is $0.06 per pound. These are rentals, which
 * are a separate service from the 20 cubic yard junk-removal truck — do not mix
 * the two price structures.
 */
const DUMPSTER_SIZES = [
  {
    name: "15-Yard Dumpster",
    bestFor: "Single-room remodels, garage and estate cleanouts, roofing debris from smaller projects (with approval)",
    rates: [
      { days: "3 days", price: "$400" },
      { days: "7 days", price: "$450" },
      { days: "14 days", price: "$475" },
    ],
  },
  {
    name: "20-Yard Dumpster",
    bestFor: "Whole-home cleanouts, larger renovations, construction debris",
    rates: [
      { days: "3 days", price: "$450" },
      { days: "7 days", price: "$525" },
      { days: "14 days", price: "$550" },
    ],
  },
] as const;

const PAGE_CRUMBS = [
  { name: "Home", url: "/" },
  { name: "Services", url: "/services/" },
  { name: "Dumpster Rental", url: "/services/dumpster-rental/" },
];

const BADGES = ["Same-Day Available", "Flat, Upfront Pricing", "1 Ton Included", "Residential & Commercial"];

const INCLUDED = [
  ["Flat, transparent pricing", "No hidden fees"],
  ["Flexible rental periods", "3, 7 or 14 days"],
  ["Same-day delivery available", "When you need it fast"],
  ["First ton of disposal included", "Covers most projects"],
  ["Driveway-friendly placement", "We protect your property"],
  ["Professional delivery & pickup", "Hassle-free service"],
];

const REASONS = [
  ["Locally owned & operated in Tampa Bay", "Supporting our community with personalized service"],
  ["Transparent, flat-rate pricing", "No surprises or hidden fees"],
  ["Driveway-friendly dumpster delivery", "Professional placement that protects your property"],
  ["Courteous, reliable team", "Professional service you can count on"],
  ["Flexible scheduling to fit your project", "3, 7 or 14 day rentals with same-day delivery available"],
];

const PROJECTS = [
  "Home cleanouts",
  "Furniture removal",
  "Yard waste",
  "Small renovations",
  "Metal recycling",
  "Light construction debris",
];

/**
 * Tires and auto parts are deliberately not here. Both are accepted: tires with
 * an extra disposal fee, auto parts once fluids are drained. The FAQs explain.
 */
const PROHIBITED = [
  "Hazardous waste & chemicals",
  "Paints, stains & solvents",
  "Oils, fuels & flammable liquids",
  "Asbestos & contaminated materials",
  "Concrete & dirt",
  "Batteries & electronics (e-waste)",
  "Medical waste & sharps",
  "Propane tanks & pressurized containers",
];

const AREAS = [
  {
    county: "Hillsborough County",
    cities: ["Tampa", "Brandon", "Riverview", "Gibsonton", "Apollo Beach", "Valrico", "Seffner", "Plant City", "Ruskin", "Sun City Center"],
  },
  {
    county: "Pinellas County",
    cities: ["St. Petersburg", "Clearwater", "Largo", "Pinellas Park", "Dunedin", "Tarpon Springs", "Palm Harbor", "Safety Harbor", "Seminole", "Gulfport"],
  },
];

const CallLink = ({ className = "" }: { className?: string }) => (
  <a href={CALL_HREF} className={`whitespace-nowrap ${inlineLink} ${className}`}>{PHONE}</a>
);
const TextLink = () => (
  <a href={TEXT_HREF} className={`whitespace-nowrap ${inlineLink}`}>{TEXT_PHONE}</a>
);

const STEPS = [
  {
    title: "Call or Text to Reserve Your Dumpster",
    body: <>Call <CallLink /> or text <TextLink /> and we'll confirm size, rental period and delivery. Same-day available throughout Hillsborough &amp; Pinellas County</>,
  },
  {
    title: "Fill Your Dumpster",
    body: "Take 3, 7 or 14 days to load household junk, construction debris, or renovation materials at your own pace",
  },
  {
    title: "Professional Pickup & Disposal",
    body: "We collect your full dumpster and responsibly dispose of all materials, with no extra work for you",
  },
];

const FAQS = [
  {
    id: "size",
    question: "What size is your dumpster?",
    answer: <>We offer two sizes: a <strong>15-yard</strong> and a <strong>20-yard roll-off dumpster</strong>. The 15-yard suits single-room remodels, garage cleanouts and smaller roofing projects (subject to approval; no full roof replacements); the 20-yard suits whole-home cleanouts, larger renovations and construction debris. Not sure which you need? Call us at <CallLink /> and we will help you choose.</>,
  },
  {
    id: "cost",
    question: "How much does it cost to rent a dumpster?",
    answer: <>A 15-yard dumpster is $400 for 3 days, $450 for 7 days, or $475 for 14 days. A 20-yard is $450 for 3 days, $525 for 7 days, or $550 for 14 days. Every rental includes 1 ton of disposal, with additional weight at $0.06 per lb over the first ton. No hidden fees or surprises.</>,
  },
  {
    id: "longer",
    question: "Can I keep the dumpster longer than 14 days?",
    answer: <>Sometimes. Longer rentals depend on availability, so call us at <CallLink /> and we'll tell you what we can do.</>,
  },
  {
    id: "commercial",
    question: "Do you rent dumpsters to businesses?",
    answer: <>Yes. We rent dumpsters to both residential and commercial customers in Hillsborough and Pinellas County.</>,
  },
  {
    id: "same-day",
    question: "Do you offer same-day delivery?",
    answer: <>Yes. Call <CallLink /> to confirm availability. Same-day delivery is often available for urgent projects.</>,
  },
  {
    id: "allowed",
    question: "What can I put in the dumpster?",
    answer: <>Household junk, furniture, yard waste, remodeling debris, and light construction debris. Most common project materials are accepted. Small amounts of roofing shingles are OK. Full roof tear-offs aren't accepted. Call or text us first if you're not sure. Roofing debris from smaller projects can be accepted with approval, but entire house roof replacements are not. Tires are accepted with an additional disposal fee. Contact us first. Automotive parts are accepted as long as all fluids such as oil, fuel and coolant have been drained.</>,
  },
  {
    id: "prohibited",
    question: "What items are prohibited?",
    answer: <>Hazardous waste, chemicals, paints (including wet or liquid paint), oils, asbestos, batteries, medical waste, propane tanks, and flammable materials. Concrete and dirt are also not accepted in standard dumpster rentals. Tires are not prohibited. They are accepted with an additional disposal fee, so contact us first. Call us if you're unsure about specific items.</>,
  },
  {
    id: "booking",
    question: "How do I book?",
    answer: <>Call us at <CallLink /> or text <TextLink />. We'll confirm the size, rental period and delivery time, and place the dumpster in a driveway-friendly location with proper protection for your property.</>,
  },
];

const DumpsterRental = () => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Dumpster Rental Tampa Bay",
    "description": "Dumpster rental in Tampa with 15-yard and 20-yard roll-off dumpsters. Same-day delivery, flat-rate 3, 7 and 14 day pricing, 1 ton included. For homes and businesses in Hillsborough & Pinellas County.",
    // Reference the one canonical business entity rather than restating a
    // partial copy of it. The full LocalBusiness — with the confirmed hours,
    // phone and address — is emitted once per page by the build's prerender
    // step (scripts/seo-defaults.mjs).
    "provider": {
      "@id": "https://www.junkinthetruckco.com/#organization"
    },
    "areaServed": AREAS.flatMap(({ county, cities }) => [
      { "@type": "AdministrativeArea", "name": `${county}, FL` },
      ...cities.map((city) => ({ "@type": "City", "name": `${city}, FL` })),
    ]),
    "serviceType": "Dumpster Rental",
    "offers": {
      "@type": "AggregateOffer",
      "lowPrice": "400",
      "highPrice": "550",
      "priceCurrency": "USD",
      "offerCount": DUMPSTER_SIZES.reduce((n, size) => n + size.rates.length, 0),
      "offers": DUMPSTER_SIZES.flatMap((size) => size.rates.map((rate) => ({
        "@type": "Offer",
        "name": `${size.name}, ${rate.days}, 1 ton included`,
        "price": rate.price.replace("$", ""),
        "priceCurrency": "USD"
      })))
    }
  };
  return (
    <>
      <Helmet>
        <title>Dumpster Rental Tampa | 15 & 20 Yard Roll-Off | Same-Day Delivery</title>
        <meta name="description" content="Dumpster rental Tampa for homes and businesses: 15 and 20-yard roll-offs from $400 for 3, 7 or 14 days, 1 ton included. Same-day delivery. Call 844-858-6546." />
        <link rel="canonical" href="https://www.junkinthetruckco.com/services/dumpster-rental/" />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.junkinthetruckco.com/services/dumpster-rental/" />
        <meta property="og:title" content="Dumpster Rental Tampa | 15 & 20 Yard Roll-Off | Same-Day Delivery" />
        <meta property="og:description" content="Dumpster rental Tampa: 15-yard and 20-yard roll-off dumpsters. Same-day delivery, flat rates for 3, 7 or 14 days, 1 ton included." />
        <meta property="og:site_name" content="Junk in the Truck Co" />

        <script type="application/ld+json">
          {JSON.stringify(jsonLd)}
        </script>
      </Helmet>

      <Navigation />
      <BreadcrumbSchema items={PAGE_CRUMBS} />

      <main>
        {/* Hero. Same type and colours as the home page. The dumpster is the
            product, so phones get the photo in full under the buttons instead
            of behind the text. */}
        <section className="relative isolate overflow-hidden bg-hero-bg text-hero-text">
          <div className="relative mx-auto max-w-7xl px-5 pb-10 pt-32 sm:px-8 lg:z-10 lg:pb-20 lg:pt-40">
            <div className="max-w-3xl lg:max-w-[36rem] xl:max-w-[40rem]">
              <nav aria-label="Breadcrumb">
                <ol className="flex flex-wrap items-center gap-2 text-sm text-hero-text/80">
                  {PAGE_CRUMBS.map((crumb, i) => (
                    <Fragment key={crumb.url}>
                      {i > 0 && <li aria-hidden="true">/</li>}
                      <li>
                        {i === PAGE_CRUMBS.length - 1 ? (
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
              <h1 className="mt-4 font-hero text-[clamp(2.25rem,12vw,4.5rem)] font-black uppercase italic leading-[0.94] tracking-[-0.03em] lg:text-[clamp(3.75rem,5.6vw,5.25rem)]">
                Dumpster <br />
                Rental <br />
                in Tampa
              </h1>
              <p className="mt-4 font-hero text-[clamp(1.25rem,6vw,2.25rem)] font-black uppercase italic leading-none tracking-[-0.02em] text-hero-accent">
                15 &amp; 20 yard. From $400.
              </p>
              <p className="mt-6 max-w-xl text-lg font-semibold leading-snug sm:text-xl">
                Clean 15-yard and 20-yard roll-off dumpsters with same-day delivery available, flat-rate pricing for 3, 7 or 14 days, and local service you can trust.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <BrandButton href={CALL_HREF} className="lg:whitespace-nowrap lg:px-4 lg:text-sm xl:px-5 xl:text-base">
                  <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
                  Call to Rent a Dumpster
                </BrandButton>
                <BrandButton href={TEXT_HREF} variant="outlineLight" className="lg:whitespace-nowrap lg:px-4 lg:text-sm xl:px-5 xl:text-base">
                  <MessageSquareText className="h-5 w-5 shrink-0" aria-hidden="true" />
                  Text for Availability
                </BrandButton>
              </div>

              <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold sm:gap-x-5 sm:text-base">
                {BADGES.map((badge) => (
                  <li key={badge} className="flex items-center gap-1.5">
                    <Check className="h-4 w-4 text-hero-accent" strokeWidth={3.5} aria-hidden="true" />
                    {badge}
                  </li>
                ))}
              </ul>

              <div className="mt-7 max-w-xs border-t border-hero-text/25 pt-5">
                <TrustindexWidget
                  widgetId="db02508885bb5979d0866161d56"
                  fallback={<ReviewRating />}
                  className="grid min-h-[100px] min-w-0 content-center sm:min-h-20"
                />
              </div>
            </div>
          </div>

          <div className="relative lg:absolute lg:bottom-1.5 lg:right-0 lg:top-[120px] lg:w-[56%]">
            {/* Phones keep the driveway photo. Desktop gets the video's first
                frame, then the video fades in over it, as on the home page. */}
            <picture className="contents">
              <source media="(min-width: 1024px)" srcSet={heroPoster} />
              <img
                src={dumpsterImg}
              alt="A white Junk in the Truck Co roll-off dumpster"
              className="aspect-[4/3] w-full object-cover lg:aspect-auto lg:h-full"
              width={940}
              height={788}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              />
            </picture>
            <HeroVideo mp4={heroMp4} webm={heroWebm} />
            <div className="absolute inset-y-0 -left-0.5 hidden w-[30%] bg-gradient-to-r from-hero-bg to-transparent lg:block" />
          </div>
          <div className="relative h-1.5 w-full bg-hero-orange lg:z-10" />
        </section>

        {/* Prices */}
        <Section tone="paper">
          <SectionHeading eyebrow="What it costs" title="Dumpster Sizes & Pricing">
            <p>
              Two sizes, flat rates, and your choice of 3, 7 or 14 days. Every
              rental includes 1 ton of disposal. Need it longer? Call us. Longer
              rentals depend on availability.
            </p>
          </SectionHeading>

          <div className="grid gap-12 md:grid-cols-2 md:gap-10 lg:gap-16">
            {DUMPSTER_SIZES.map((size) => (
              <div key={size.name} className="flex flex-col">
                <h3 className="font-hero text-2xl font-black uppercase italic leading-tight tracking-[-0.02em] sm:text-3xl">{size.name}</h3>
                <p className="mt-2 text-base leading-relaxed text-hero-muted md:min-h-[5rem] lg:min-h-[3.5rem]">{size.bestFor}</p>
                <ul className="mt-5 border-t-2 border-hero-bg">
                  {size.rates.map((rate) => (
                    <li key={rate.days} className="flex items-baseline justify-between border-b border-hero-bg/20 py-4">
                      <span className="text-lg font-semibold">{rate.days}</span>
                      <span className="font-hero text-3xl font-black italic leading-none tracking-[-0.03em] text-hero-banner sm:text-4xl">{rate.price}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-base text-hero-muted">1 ton included. $0.06 per lb over 1 ton.</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center">
            <BrandButton href={CALL_HREF} className="shrink-0">
              <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
              Call to Rent a Dumpster
            </BrandButton>
            <p className="max-w-2xl text-base text-hero-muted">
              Not sure which size or rental period is right for your project? Call us today at <CallLink className="text-hero-bg" /> and we'll help you choose the best option, or <a href="#hcp-lead-iframe" className={`text-hero-bg ${inlineLink}`}>request it online</a>. Same-day delivery available (call to confirm availability).
            </p>
          </div>

          <h2 className={`mt-16 ${cardTitle} sm:text-2xl`}>What's Included with Your Dumpster Rental</h2>
          <ul className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {INCLUDED.map(([title, detail]) => (
              <li key={title} className="flex items-start gap-3">
                <Check className="mt-1 h-5 w-5 shrink-0 text-hero-cta-deep" strokeWidth={3} aria-hidden="true" />
                <span>
                  <strong className="block text-base">{title}</strong>
                  <span className="text-base text-hero-muted">{detail}</span>
                </span>
              </li>
            ))}
          </ul>
        </Section>

        {/* How it works */}
        <Section tone="dark">
          <SectionHeading dark title="How Dumpster Rental Works" />
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-7">
              <YouTubeLite id="Ri3ZM6FCOBQ" title="How Dumpster Rental Works" />
            </div>
            <ol className="space-y-8 lg:col-span-5">
              {STEPS.map((step, i) => (
                <li key={step.title}>
                  <p className="text-sm font-semibold text-hero-accent">Step {i + 1}</p>
                  <h3 className={`mt-1 ${cardTitle}`}>{step.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-hero-text/85">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
          <BrandButton href={CALL_HREF} className="mt-12 w-full sm:w-auto">
            <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
            Check Availability
          </BrandButton>
        </Section>

        {/* What can and can't go in */}
        <Section tone="sand">
          <SectionHeading title="A Dumpster for Every Project in Tampa">
            <p>
              We rent to both <strong>residential and commercial</strong> customers. No matter your project, our <strong>15-yard and 20-yard roll-off dumpsters</strong> make cleanup fast and stress-free.
            </p>
          </SectionHeading>
          <ul className="grid gap-x-10 border-t-2 border-hero-bg sm:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((project) => (
              <li key={project} className={`flex items-center gap-3 border-b border-hero-bg/20 py-5 ${cardTitle}`}>
                <Check className="h-5 w-5 shrink-0 text-hero-cta-deep" strokeWidth={3} aria-hidden="true" />
                {project}
              </li>
            ))}
          </ul>

          <div className="mt-14 rounded-xl bg-hero-bg p-6 text-hero-text sm:p-10">
            <h2 className="font-hero text-2xl font-black uppercase italic leading-tight tracking-[-0.02em] sm:text-3xl">
              What You Can't Put in Your Dumpster
            </h2>
            <ul className="mt-6 grid gap-x-10 gap-y-3 sm:grid-cols-2">
              {PROHIBITED.map((item) => (
                <li key={item} className="flex items-start gap-3 text-base leading-relaxed sm:text-lg">
                  <X className="mt-1 h-5 w-5 shrink-0 text-hero-orange" strokeWidth={3} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-hero-text/85">
              For safety and compliance, some materials <strong>cannot</strong> be placed in our dumpsters. Concrete and dirt are not accepted in standard dumpster rentals. Tires and automotive parts are not on this list. Both can go in, with conditions explained in the FAQs below. If you're unsure, give us a call.
            </p>
          </div>
        </Section>

        {/* Why us */}
        <Section tone="paper">
          <SectionHeading title="Why Choose Junk in the Truck Co for Dumpster Rentals in Tampa?" />
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
            <img
              src={thumbsUpImg}
              alt="Junk in the Truck Co team member giving a thumbs up in front of a dumpster"
              className="aspect-[6/5] w-full rounded-xl object-cover"
              width={940}
              height={788}
              loading="lazy"
              decoding="async"
            />
            <ul className="border-t-2 border-hero-bg">
              {REASONS.map(([title, detail]) => (
                <li key={title} className="border-b border-hero-bg/20 py-5">
                  <h3 className={cardTitle}>{title}</h3>
                  <p className="mt-1 text-base text-hero-muted">{detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </Section>

        {/* Google review wall, the same one as the home page */}
        <Section tone="sand">
          <SectionHeading title="5-Star Rated in Tampa: Verified Customer Reviews">
            <ReviewRating className="mb-4 text-hero-bg" />
            <p>Real reviews from homeowners, contractors, and businesses across Tampa Bay.</p>
          </SectionHeading>
          <TrustindexWidget widgetId="70ae7c528dd947220a166ea296a" className="min-h-[300px]" lazy />
        </Section>

        {/* FAQs */}
        <Section tone="paper">
          <SectionHeading title="Tampa Dumpster Rental FAQs" />
          <Accordion type="single" collapsible className="w-full border-t-2 border-hero-bg">
            {FAQS.map((faq) => (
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

        <Contact
          title="Request Your Dumpster Online"
          intro={<>Fill out the form below and tell us it's for a <strong>dumpster rental</strong>, with the size you want, your dates, and how many days. Need it today? Call us at</>}
          formTitle="Request a dumpster rental"
        />

        {/* Where */}
        <Section tone="paper">
          <SectionHeading title="Service Areas: Dumpster Rentals in Tampa Bay">
            <p>
              We proudly serve <strong>Hillsborough County</strong> and <strong>Pinellas County</strong> with fast delivery and local support.
            </p>
          </SectionHeading>
          <div className="grid gap-10 md:grid-cols-2 lg:gap-16">
            {AREAS.map((area) => (
              <div key={area.county}>
                <h3 className={cardTitle}>{area.county}</h3>
                <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 border-t-2 border-hero-bg pt-4 text-base">
                  {area.cities.map((city) => <li key={city}>{city}</li>)}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-10 text-base text-hero-muted">
            Don't see your city? Call us at <CallLink className="text-hero-bg" /> to check availability.
          </p>
        </Section>

        {/* Last call to action */}
        <section className="bg-hero-banner py-16 text-white md:py-20">
          <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="font-hero text-[clamp(1.7rem,7vw,2.25rem)] font-black uppercase italic leading-[1.02] tracking-[-0.02em] lg:text-[clamp(2.25rem,3.3vw,3rem)]">
                Ready to Book Your Dumpster?
              </h2>
              <p className="mt-4 max-w-xl text-lg">
                Get your <strong>15-yard or 20-yard dumpster delivered today</strong>, fast, affordable, and local.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <BrandButton href={CALL_HREF} className="!border-white !bg-white hover:!bg-hero-sand">
                <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
                Call to Rent a Dumpster
              </BrandButton>
              <BrandButton href={TEXT_HREF} variant="outlineLight">
                <MessageSquareText className="h-5 w-5 shrink-0" aria-hidden="true" />
                Text for Availability
              </BrandButton>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};
export default DumpsterRental;
