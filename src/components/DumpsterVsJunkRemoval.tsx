import { ArrowRight } from "lucide-react";
import { Section, SectionHeading, cardTitle, inlineLink } from "@/components/redesign/brand";

const options = [
  {
    title: "Dumpster Rental (15 & 20-Yard Roll-Off)",
    rows: [
      ["Best For:", "DIY projects, renovations, yard cleanups"],
      ["Cost-Effectiveness:", "Most affordable option for larger loads"],
      ["Labor:", "You load it yourself"],
      ["Flexibility:", "3, 7, 14 or 30 day rentals"],
      ["Included:", "1 ton of disposal, driveway-friendly placement"],
    ],
    href: "/services/dumpster-rental/",
    cta: "View Tampa Bay Dumpster Rental Options",
  },
  {
    title: "Full-Service Junk Removal",
    rows: [
      ["Best For:", "Furniture removal, estate cleanouts, bulky items"],
      ["Convenience:", "We do all the lifting & loading for you"],
      ["Pricing:", "Flat, transparent truck-based rates"],
      ["Flexibility:", "Same-day or next-day service"],
      ["Included:", "2-man crew, sweep-up service, eco-friendly disposal"],
    ],
    href: "/services",
    cta: "See all our Junk Removal Services",
  },
];

const DumpsterVsJunkRemoval = () => (
  <Section tone="sand">
    <SectionHeading title="Dumpster Rental vs. Junk Removal in Tampa Bay: Which Is Right for You?">
      <p>
        Wondering whether to book a dumpster rental in Tampa or go with full-service junk removal?
        Both options save you time and hassle. It just depends on your project. Here's a side-by-side comparison:
      </p>
    </SectionHeading>

    <div className="grid gap-6 lg:grid-cols-2">
      {options.map((option) => (
        <div key={option.href} className="flex flex-col rounded-xl bg-hero-paper p-6 sm:p-8">
          <h3 className={cardTitle}>{option.title}</h3>
          <dl className="mt-5 flex-1">
            {option.rows.map(([label, value]) => (
              <div key={label} className="border-t border-hero-bg/15 py-3 text-base leading-relaxed sm:grid sm:grid-cols-[11rem_1fr]">
                <dt className="font-bold">{label}</dt>
                <dd className="text-hero-muted">{value}</dd>
              </div>
            ))}
          </dl>
          <a
            href={option.href}
            className="group mt-5 inline-flex min-h-11 items-center gap-2 font-bold text-hero-banner underline-offset-4 hover:underline"
          >
            {option.cta}
            <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
          </a>
        </div>
      ))}
    </div>

    <p className="mt-10 text-base sm:text-lg">
      <strong>Not sure which option is right for your project?</strong>{" "}
      Call us at <a href="tel:844-858-6546" className={inlineLink}>844-858-6546</a> and we'll recommend the most affordable and convenient choice for you.
    </p>
  </Section>
);

export default DumpsterVsJunkRemoval;
