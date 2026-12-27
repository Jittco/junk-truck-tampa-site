import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Section, SectionHeading, cardTitle } from "@/components/redesign/brand";
import residentialJunkRemoval from "@/assets/residential-junk-removal-new.webp";
import commercialJunkRemoval from "@/assets/commercial-junk-removal-new.webp";
import demolitionServices from "@/assets/demolition-services-new.webp";
import dumpsterRental from "@/assets/dumpster-rental-new.webp";

const services = [{
  title: "Residential Junk Removal",
  description: "Complete home cleanouts, furniture removal, and residential debris disposal with same-day service.",
  image: residentialJunkRemoval,
  link: "/services/junk-removal/residential/",
  cta: "View Residential Junk Removal"
}, {
  title: "Commercial Junk Removal",
  description: "Professional cleanouts for offices, retail spaces, and commercial properties with flexible scheduling.",
  image: commercialJunkRemoval,
  link: "/services/junk-removal/commercial/",
  cta: "View Commercial Junk Removal"
}, {
  title: "Demolition Services",
  description: "Light demolition for home renovations, deck removal, and property improvements with proper disposal.",
  image: demolitionServices,
  link: "/services/demolition/",
  cta: "View Demolition Services"
}, {
  title: "Dumpster Rental",
  description: "15- and 20-yard roll-off dumpsters delivered to your location for renovation and cleanout projects.",
  image: dumpsterRental,
  link: "/services/dumpster-rental/",
  cta: "View Dumpster Rental Options"
}];

const Services = () => (
  <Section tone="paper">
    <SectionHeading title="Junk Removal Services in Tampa Bay">
      <p>
        From single-item pickups to full property cleanouts, Junk in the Truck Co
        provides fast, reliable junk removal services for homes and businesses
        throughout Tampa Bay.
      </p>
    </SectionHeading>

    <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
      {services.map((service) => (
        <div key={service.link} className="flex flex-col">
          <img
            src={service.image}
            alt={service.title}
            className="aspect-[6/5] w-full rounded-xl object-cover"
            loading="lazy"
            decoding="async"
            width="400"
            height="335"
          />
          <h3 className={`mt-5 ${cardTitle}`}>{service.title}</h3>
          {/* No line-clamp: it cut descriptions mid-sentence. flex-1 keeps the
              links on a shared baseline instead. */}
          <p className="mt-2 flex-1 text-base leading-relaxed text-hero-muted">
            {service.description}
          </p>
          <Link
            to={service.link}
            className="group mt-4 inline-flex min-h-11 items-center gap-2 font-bold text-hero-banner underline-offset-4 hover:underline"
          >
            {service.cta}
            <ArrowRight
              className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      ))}
    </div>
  </Section>
);

export default Services;
