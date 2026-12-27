import type { ReactNode } from "react";
import { CalendarDays } from "lucide-react";
import { BrandButton, Section, SectionHeading, inlineLink } from "@/components/redesign/brand";

interface ContactProps {
  title?: string;
  /** Sentence that leads into the phone number. */
  intro?: ReactNode;
  tone?: "paper" | "sand";
  formTitle?: string;
}

const Contact = ({
  title = "Book Your Service Online",
  intro = "Fast, easy scheduling in seconds. Fill out the form below or call us at",
  tone = "sand",
  formTitle = "Book Junk Removal Service",
}: ContactProps) => (
  <Section tone={tone}>
    <SectionHeading title={title}>
      <p>
        {intro}{" "}
        <a href="tel:844-858-6546" className={`text-hero-bg ${inlineLink}`}>
          844-858-6546
        </a>.
      </p>
      <BrandButton href="#hcp-lead-iframe" aria-label="Request a free quote: go to the request form below" className="mt-6 w-full sm:w-auto">
        <CalendarDays className="h-5 w-5 shrink-0" aria-hidden="true" />
        Request a Free Quote
      </BrandButton>
    </SectionHeading>

    {/* Housecall Pro Form */}
    <iframe
      id="hcp-lead-iframe"
      src="https://book.housecallpro.com/lead-form/Junk-in-the-Truck-Co-Junk-Removal/b44873c13a744f49a3fa39fa83e5fa88"
      className="block min-h-[750px] w-full scroll-mt-32 rounded-xl border-0 bg-white"
      loading="lazy"
      scrolling="yes"
      title={formTitle}
    />
  </Section>
);

export default Contact;
