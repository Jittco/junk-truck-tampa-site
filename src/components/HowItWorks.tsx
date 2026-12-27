import { CalendarDays, Phone } from "lucide-react";
import { BrandButton, Section, SectionHeading, cardTitle } from "@/components/redesign/brand";
type HowItWorksProps = {
  step1Img: string; // book/schedule
  step2Img: string; // on-site estimate
  step3Img: string; // hauling/clean result
};
const BOOK_URL = "https://book.housecallpro.com/book/JunkintheTruckco/2eef934dbbae44e09e5d7b3ec87330ae";
const PHONE = "844-858-6546";
export default function HowItWorks({
  step1Img,
  step2Img,
  step3Img
}: HowItWorksProps) {
  const steps = [{
    title: "Book Your Tampa Haul",
    desc: "Call or book online to choose a window that fits your schedule. We offer same-day junk removal for everything from old furniture removal to full property cleanouts.",
    img: step1Img,
    alt: "A customer opening the front door to a Junk in the Truck Co crew member"
  }, {
    title: "Get an Upfront Price",
    desc: "Our team arrives on time to provide a transparent, on-site quote. Whether you have construction debris or a single appliance, you'll get a clear price before any work begins.",
    img: step2Img,
    alt: "A crew member going over the quote on a clipboard with a customer"
  }, {
    title: "Watch the Clutter Vanish",
    desc: "Once you say 'go,' we handle the heavy lifting, loading, and sweeping. We prioritize recycling and donating to local Tampa facilities to keep our Florida communities clean.",
    img: step3Img,
    alt: "Two crew members carrying a couch out of a house"
  }];
  const howToJsonLd = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": "3 Simple Steps to Get a Junk Removal Quote in Tampa | Junk in the Truck Co",
    "description": "From residential cleanouts to commercial hauling, Junk in the Truck Co. makes clearing clutter fast and stress-free with reliable, eco-conscious hauling.",
    "step": steps.map((s, i) => ({
      "@type": "HowToStep",
      "position": i + 1,
      "name": s.title,
      "text": s.desc,
      "image": s.img
    })),
    "performer": {
      "@type": "LocalBusiness",
      "name": "Junk in the Truck Co",
      "telephone": PHONE
    }
  };
  return (
    <Section tone="dark" labelledBy="how-it-works-heading">
      <SectionHeading
        dark
        id="how-it-works-heading"
        title="3 Simple Steps to Get a Junk Removal Quote in Tampa"
      >
        <p>
          From residential cleanouts to commercial hauling across the Tampa Bay area, Junk in the Truck Co makes clearing clutter fast and stress-free. Our local crews provide reliable, eco-conscious junk removal on your schedule.
        </p>
      </SectionHeading>

      <ol className="grid gap-10 md:grid-cols-3 md:gap-6 lg:gap-8">
        {steps.map((step, idx) => (
          <li key={step.title}>
            <img
              src={step.img}
              alt={step.alt}
              className="aspect-[3/2] w-full rounded-xl object-cover"
              width="1080"
              height="720"
              loading="lazy"
              decoding="async"
            />
            <p className="mt-5 text-sm font-semibold text-hero-accent">Step {idx + 1}</p>
            <h3 className={`mt-1 ${cardTitle}`}>{step.title}</h3>
            <p className="mt-2 text-base leading-relaxed text-hero-text/85">{step.desc}</p>
          </li>
        ))}
      </ol>

      <div className="mt-12 border-t border-hero-text/20 pt-10">
        <p className={cardTitle}>Ready to get rid of your junk today?</p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <BrandButton href={`tel:${PHONE.replace(/[^0-9]/g, "")}`} aria-label={`Call now get a quote in 60 seconds: Junk in the Truck Co, ${PHONE}`}>
            <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
            Call Now Get a Quote in 60 Seconds
          </BrandButton>
          <BrandButton variant="outlineLight" href={BOOK_URL} target="_blank" rel="noopener noreferrer" aria-label="Request your free quote online from Junk in the Truck Co (opens in a new tab)">
            <CalendarDays className="h-5 w-5 shrink-0" aria-hidden="true" />
            Request Your Free Quote Online
          </BrandButton>
        </div>
        <p className="mt-5 text-base text-hero-text/85">
          Fast response • No obligation
          <br />
          Proudly serving: Tampa • St. Petersburg • Clearwater • Brandon • Riverview • Town 'n' Country • Westchase
        </p>
      </div>

      <script type="application/ld+json">{JSON.stringify(howToJsonLd)}</script>
    </Section>
  );
}
