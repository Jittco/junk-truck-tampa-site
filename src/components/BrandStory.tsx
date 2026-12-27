import { ArrowRight } from "lucide-react";
import { BrandButton, Section, SectionHeading } from "@/components/redesign/brand";
import YouTubeLite from "./YouTubeLite";

const BrandStory = () => (
  <Section tone="sand">
    <SectionHeading title="Brand Story: Junk in the Truck Co.">
      <p>
        Learn who we are, why we serve, and what makes us Tampa Bay's trusted junk removal company. Get to know our journey, our values, and what you can expect when you work with Junk in the Truck Co. Watch our short brand video to see how we combine hard work, integrity, and faith-driven service to make junk removal stress-free.
      </p>
    </SectionHeading>

    <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-7">
        <YouTubeLite id="e52h_dQO0R4" title="Junk in the Truck Co — Overview" />
      </div>
      <div className="lg:col-span-5">
        <blockquote className="text-lg font-medium leading-relaxed sm:text-xl">
          "In 2019, our founder started Junk in the Truck Co. with just a Chevy S10 and a trailer — hauling away items for neighbors while working shifts at Barnes & Noble. What began as a side hustle quickly became a calling: to serve the community with integrity, fair pricing, and a helping hand."
        </blockquote>
        <BrandButton href="/our-story" className="mt-8 w-full sm:w-auto">
          Learn More About Our Story
          <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
        </BrandButton>
      </div>
    </div>
  </Section>
);

export default BrandStory;
