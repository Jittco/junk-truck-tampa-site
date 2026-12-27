import { Phone } from "lucide-react";
import { BrandButton, Section, SectionHeading } from "@/components/redesign/brand";

const ChristianValues = () => (
  <Section tone="dark">
    <SectionHeading dark title="A Christian Company in Tampa">
      <p className="font-medium italic text-hero-text">
        "Whatever you do, work at it with all your heart, as working for the Lord…"<br />
        Colossians 3:23
      </p>
    </SectionHeading>

    <div className="grid gap-6 text-base leading-relaxed text-hero-text/85 sm:text-lg md:grid-cols-2 md:gap-12">
      <p>
        At Junk in the Truck Co, we're more than just a junk removal service. We're a
        Christian company guided by values of honesty, hard work, and treating every
        customer like a neighbor. Our faith shapes how we do business, ensuring that
        every interaction is marked by integrity and genuine care.
      </p>
      <p>
        When you choose us, you're choosing a team that believes in doing the right thing,
        going the extra mile, and serving our Tampa Bay community with excellence. We take
        pride in our work because we know that serving you well is part of our calling.
      </p>
    </div>

    <BrandButton href="tel:8448586546" aria-label="Call a local junk removal team: Junk in the Truck Co, 844-858-6546" className="mt-10 w-full sm:w-auto">
      <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
      Call a Local Junk Removal Team
    </BrandButton>
  </Section>
);

export default ChristianValues;
