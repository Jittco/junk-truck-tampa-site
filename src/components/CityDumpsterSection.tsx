import { Link } from "react-router-dom";
import { Phone } from "lucide-react";
import { Section, SectionHeading, buttonClass, cardTitle, BrandButton } from "@/components/redesign/brand";
import { DUMPSTER_SIZES } from "@/data/dumpsterSizes";
import { VOICE_PHONE, buildTelHref } from "@/config/hero";
import dumpsterImg from "@/assets/dumpster-driveway.webp";

/**
 * Short dumpster section on every city page. It links to the one dumpster page.
 * Do not turn it into separate dumpster pages per city (see CLAUDE.md).
 */
const CityDumpsterSection = ({ city }: { city: string }) => (
  <Section tone="dark">
    <SectionHeading dark title={`Dumpster Rental in ${city}`}>
      <p>
        Rather load it yourself? We deliver 15-yard and 20-yard roll-off dumpsters to
        homes and businesses in {city}. Keep it 3, 7 or 14 days.
      </p>
    </SectionHeading>

    <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
      <img
        src={dumpsterImg}
        alt="A white Junk in the Truck Co roll-off dumpster in a driveway"
        className="aspect-[3/2] w-full rounded-xl object-cover"
        width={940}
        height={788}
        loading="lazy"
        decoding="async"
      />
      <div>
        <ul className="border-t-2 border-hero-text/60">
          {DUMPSTER_SIZES.map((size) => (
            <li key={size.name} className="flex items-baseline justify-between gap-4 border-b border-hero-text/25 py-5">
              <h3 className={cardTitle}>{size.name}</h3>
              <p className="whitespace-nowrap text-base">
                from{" "}
                <span className="font-hero text-3xl font-black italic leading-none tracking-[-0.03em] text-hero-accent">
                  {size.rates[0].price}
                </span>
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-base text-hero-text/85">
          1 ton of disposal included. Same-day delivery available, so call to check.
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
          <Link to="/services/dumpster-rental/" className={buttonClass()}>
            See dumpster sizes &amp; prices
          </Link>
          <BrandButton href={buildTelHref(VOICE_PHONE)} variant="outlineLight" aria-label={`Call about a dumpster in ${city}: ${VOICE_PHONE}`}>
            <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
            {VOICE_PHONE}
          </BrandButton>
        </div>
      </div>
    </div>
  </Section>
);

export default CityDumpsterSection;
