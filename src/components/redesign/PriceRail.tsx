import { PRICE_TIERS, VOICE_PHONE, buildTelHref } from "@/config/hero";
import { BrandButton, Section, SectionHeading, cardTitle, inlineLink } from "./brand";

/**
 * Price ladder. The buyer's first question is "what will this cost", so the
 * published tiers sit straight after the hero. Figures come from PRICE_TIERS
 * and nowhere else. One ruled rate sheet, not floating cards.
 */
const PriceRail = ({ title }: { title?: string }) => (
  <Section tone="paper">
    <SectionHeading
      eyebrow="What it costs"
      title={
        title ?? (
          <>
            <span className="block">Know your price.</span>{" "}
            <span className="block [text-wrap:balance]">Before we lift a thing.</span>
          </>
        )
      }
    >
      <p>
        We price by how much truck you fill. Not by the hour, and not by the
        item. You get the number before we start. If you don&apos;t like it, we
        drive away and it costs you nothing.
      </p>
    </SectionHeading>

    <div className="grid grid-cols-1 border-t-2 border-hero-bg sm:grid-cols-2 lg:grid-cols-4">
      {PRICE_TIERS.map((tier) => (
        <div
          key={tier.label}
          className="border-b border-hero-bg/20 py-6 sm:px-6 sm:py-8 sm:odd:pl-0 lg:border-l lg:odd:pl-6 lg:first:border-l-0 lg:first:!pl-0"
        >
          <p className="text-sm font-semibold text-hero-muted">{tier.fill}</p>
          <h3 className={`mt-2 ${cardTitle}`}>{tier.label}</h3>
          <p className="mt-3 whitespace-nowrap font-hero text-[2rem] font-black italic leading-none tracking-[-0.03em] text-hero-banner lg:text-[1.75rem] xl:text-[2.1rem]">
            {tier.price}
          </p>
          <p className="mt-3 max-w-[28ch] text-base leading-relaxed text-hero-muted">
            {tier.detail}
          </p>
        </div>
      ))}
    </div>

    <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center">
      <BrandButton href="#hcp-lead-iframe" aria-label="Get my free quote: go to the junk removal request form on this page">Get my free quote</BrandButton>
      <p className="text-base text-hero-muted">
        Free estimate. No obligation. Or call{" "}
        <a href={buildTelHref(VOICE_PHONE)} className={`whitespace-nowrap text-hero-bg ${inlineLink}`}>
          {VOICE_PHONE}
        </a>
        .
      </p>
    </div>
  </Section>
);

export default PriceRail;
