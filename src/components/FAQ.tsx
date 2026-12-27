import SmsText from "@/components/SmsText";
import { Section, SectionHeading } from "@/components/redesign/brand";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { homepageFaqs } from "@/data/homepageFaqs";

const FAQ = () => (
  <Section tone="paper">
    <SectionHeading title="Tampa Junk Removal FAQs" />

    <Accordion type="single" collapsible className="w-full border-t-2 border-hero-bg">
      {homepageFaqs.map((faq, index) => (
        <AccordionItem
          key={faq.question}
          value={`item-${index}`}
          className="border-b border-hero-bg/20"
        >
          <AccordionTrigger className="gap-6 py-5 text-left hover:text-hero-banner hover:no-underline">
            <h3 className="m-0 font-inter text-lg font-bold sm:text-xl">{faq.question}</h3>
          </AccordionTrigger>
          <AccordionContent className="max-w-3xl pb-6 text-base leading-relaxed text-hero-muted sm:text-lg">
            <SmsText>{faq.answer}</SmsText>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  </Section>
);

export default FAQ;
