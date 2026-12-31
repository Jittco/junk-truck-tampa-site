import { Helmet } from "react-helmet-async";
import { ArrowUpRight, Check, Facebook, Instagram, Linkedin, Phone, Star } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import PartnerApplicationForm from "@/components/PartnerApplicationForm";
import { BrandButton, Section, SectionHeading, cardTitle } from "@/components/redesign/brand";
import { ClosingBand, PageHero, bandButton, heroButton } from "@/components/redesign/pageBlocks";
import { VOICE_PHONE, buildTelHref } from "@/config/hero";
import { PARTNERS, type Partner } from "@/data/partners";
import crewImg from "@/assets/crew-arriving.webp";

/**
 * Partners page: local companies Carlos refers customers to. The companies are
 * in src/data/partners.ts.
 *
 * DND Demolition is the sister company. The goal there is not to hand
 * demolition traffic away, but to have somewhere honest to send the jobs that
 * are too big.
 */

const PAGE_URL = "https://www.junkinthetruckco.com/partners/";
const PAGE_TITLE = "Trusted Local Partners in Tampa Bay | Junk in the Truck Co";
const PAGE_DESCRIPTION =
  "Need something we don't do? See who Junk in the Truck Co refers people to for demolition, fences, mobile car detailing and business software.";

const CRUMBS = [
  { name: "Home", url: "/" },
  { name: "Partners", url: "/partners/" },
];

const CALL_HREF = buildTelHref(VOICE_PHONE);

const LOOKING_FOR = [
  ["Aligned in faith", "You run your business by the same Christian values we try to run ours by."],
  ["Outstanding reputation", "Your customers speak well of you, and your reviews show it."],
  ["Local to Tampa Bay", "You live and work here, like we do."],
  ["Honest, upfront pricing", "People know what they'll pay before the work starts."],
  ["Shows up and communicates", "You answer the phone, arrive on time, and call if you're running late."],
  ["Licensed and insured", "You carry what your line of work requires."],
];

const CheckList = ({ title, items }: { title: string; items: string[] }) => (
  <div>
    <h3 className={cardTitle}>{title}</h3>
    <ul className="mt-4 space-y-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-base">
          <Check className="mt-0.5 h-5 w-5 shrink-0 text-hero-cta-deep" strokeWidth={3} aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  </div>
);

const socialLink =
  "inline-flex min-h-11 items-center gap-2 text-base font-semibold underline-offset-4 hover:underline";

/** Where people can look a partner up for themselves. Shows only the links we have. */
const PartnerLinks = ({ partner }: { partner: Partner }) => {
  const links = [
    { href: partner.google, label: "Google reviews", Icon: Star },
    { href: partner.facebook, label: "Facebook", Icon: Facebook },
    { href: partner.instagram, label: "Instagram", Icon: Instagram },
    { href: partner.linkedin, label: "LinkedIn", Icon: Linkedin },
  ].filter((link) => link.href);
  if (links.length === 0) return null;
  return (
    <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-1">
      <p className="w-full text-base text-hero-muted sm:w-auto">Check them out:</p>
      {links.map(({ href, label, Icon }) => (
        <a key={label} href={href} target="_blank" rel="noopener" aria-label={`${partner.name}: ${label}`} className={socialLink}>
          <Icon className="h-5 w-5 shrink-0 text-hero-cta-deep" aria-hidden="true" />
          {label}
        </a>
      ))}
    </div>
  );
};

const Partners = () => (
  <>
    <Helmet>
      <title>{PAGE_TITLE}</title>
      <meta name="description" content={PAGE_DESCRIPTION} />
      <link rel="canonical" href={PAGE_URL} />
      <meta property="og:title" content={PAGE_TITLE} />
      <meta property="og:description" content={PAGE_DESCRIPTION} />
      <meta property="og:url" content={PAGE_URL} />
    </Helmet>
    <BreadcrumbSchema items={CRUMBS} />

    <Navigation />

    <main>
      <PageHero
        crumbs={CRUMBS}
        title={<>Trusted Local <br />Partners in <br />Tampa Bay</>}
        compact
        accent="People we know."
        intro="Need something we don't do? We're a local, Christian-based company, and here's who we'd send our own family to."
        buttons={
          <>
            <BrandButton href={CALL_HREF} className={heroButton}>
              <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
              Ask us who to call
            </BrandButton>
            <BrandButton href="#become-a-partner" variant="outlineLight" className={heroButton}>
              Become a partner
            </BrandButton>
          </>
        }
        image={{ src: crewImg, alt: "Junk in the Truck Co crew and truck at a customer's home", width: 1226, height: 634 }}
      />

      {PARTNERS.map((partner, i) => (
        <Section key={partner.name} tone={i % 2 === 0 ? "paper" : "sand"}>
          <SectionHeading eyebrow={partner.eyebrow} title={partner.name}>
            <p>{partner.intro}</p>
          </SectionHeading>

          <div className="overflow-hidden rounded-xl bg-white lg:grid lg:grid-cols-12">
            <div className={`flex flex-col items-center justify-center p-8 text-center lg:col-span-4 ${partner.panel}`}>
              <img
                src={partner.logo.src}
                alt={`${partner.name} logo`}
                width={partner.logo.width}
                height={partner.logo.height}
                loading="lazy"
                decoding="async"
                className={`h-auto ${partner.logo.className}`}
              />
              <p className="mt-4 text-base text-white/80">{partner.tagline}</p>
            </div>
            <div className="p-6 sm:p-10 lg:col-span-8">
              <div className="grid gap-8 sm:grid-cols-2">
                {partner.lists.map((list) => (
                  <CheckList key={list.title} {...list} />
                ))}
              </div>
              <div className="mt-8 flex flex-col gap-3 border-t border-hero-bg/20 pt-8 sm:flex-row">
                <BrandButton href={partner.url} target="_blank" rel="noopener" variant="outline">
                  Visit {partner.shortName}
                  <ArrowUpRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                </BrandButton>
                {partner.phone && (
                  <BrandButton href={buildTelHref(partner.phone)} variant="outline" aria-label={`Call ${partner.name} at ${partner.phone}`}>
                    <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
                    {partner.phone}
                  </BrandButton>
                )}
              </div>
              <PartnerLinks partner={partner} />
            </div>
          </div>
        </Section>
      ))}

      {/* For companies who want to be listed */}
      <div id="become-a-partner" className="scroll-mt-28">
        <Section tone="dark">
          <SectionHeading dark title="Want to Be a Partner?">
            <p>We're looking for local, Christian-based companies to send our customers to. Our name goes with every one, so here's what we look for.</p>
          </SectionHeading>
          <ul className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {LOOKING_FOR.map(([name, text]) => (
              <li key={name} className="border-t-2 border-hero-accent pt-5">
                <h3 className={cardTitle}>{name}</h3>
                <p className="mt-2 text-base leading-relaxed text-hero-text/85">{text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-14">
            <PartnerApplicationForm />
          </div>
        </Section>
      </div>

      <ClosingBand
        title="Not Sure Who You Need?"
        text="Call and describe the job. We'll tell you straight, even when the answer is the other guys."
        buttons={
          <BrandButton href={CALL_HREF} className={bandButton}>
            <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
            Call {VOICE_PHONE}
          </BrandButton>
        }
      />
    </main>

    <Footer />
  </>
);

export default Partners;
