import { Helmet } from "react-helmet-async";
import { ArrowUpRight, Check, MessageSquareText, Phone } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import { BrandButton, Section, SectionHeading, cardTitle, inlineLink } from "@/components/redesign/brand";
import { ClosingBand, PageHero, bandButton, heroButton } from "@/components/redesign/pageBlocks";
import { SMS_PHONE, VOICE_PHONE, buildSmsHref, buildTelHref } from "@/config/hero";
import { LOCAL_PARTNERS } from "@/data/partners";
import crewImg from "@/assets/crew-arriving.webp";
import dndLogo from "@/assets/dnd-logo.png";

/**
 * Partners page: local companies Carlos refers customers to.
 *
 * DND Demolition is the sister company and keeps its own block. The goal there
 * is not to hand demolition traffic away, but to have somewhere honest to send
 * the jobs that are too big. Everyone else goes in src/data/partners.ts, and
 * that section stays hidden until the list has a company in it.
 */

const PAGE_URL = "https://www.junkinthetruckco.com/partners/";
const PAGE_TITLE = "Trusted Local Partners in Tampa Bay | Junk in the Truck Co";
const PAGE_DESCRIPTION =
  "Need something we don't do? See the local Tampa Bay companies Junk in the Truck Co knows and refers people to, starting with our sister company, DND Demolition.";

const CRUMBS = [
  { name: "Home", url: "/" },
  { name: "Partners", url: "/partners/" },
];

const CALL_HREF = buildTelHref(VOICE_PHONE);
const PARTNER_TEXT_HREF = buildSmsHref(
  SMS_PHONE,
  "Hi! I'd like to be listed as a Junk in the Truck Co partner. My company is:",
);

const DND = {
  url: "https://www.dnddemolition.com",
  phone: "813-252-0639",
  weHandle: [
    "Sheds, decks and pergolas",
    "Playsets and swing sets",
    "Fences and gates",
    "Driveways and walkways",
    "Interior demo for remodels",
    "Above-ground pools",
  ],
  theyHandle: [
    "Mobile home demolition and removal",
    "Full structure teardowns",
    "Commercial build-out demolition",
    "Selective and structural demolition",
    "Concrete and foundation removal",
    "Larger commercial projects",
  ],
};

const LOOKING_FOR = [
  ["Local to Tampa Bay", "You live and work here, like we do."],
  ["Christian-based", "You run your business by the same values we try to run ours by."],
  ["Licensed and insured", "You carry what your line of work requires."],
  ["Someone we can vouch for", "When we send a customer your way, our name goes with it."],
];

const CATEGORIES = [...new Set(LOCAL_PARTNERS.map((p) => p.category))];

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

      {/* Sister company */}
      <Section tone="paper">
        <SectionHeading eyebrow="Our sister company" title="DND Demolition">
          <p>
            Same family, same Tampa Bay crews. When a demolition job is bigger than our trucks, we send it to DND instead of learning on your property.
          </p>
        </SectionHeading>

        <div className="overflow-hidden rounded-xl bg-white lg:grid lg:grid-cols-12">
          {/* DND's own navy, so it doesn't read as one of our services. The
              logo is brushed steel on transparent and needs the dark field. */}
          <div className="flex flex-col items-center justify-center bg-[#061638] p-8 text-center text-white lg:col-span-4">
            <img src={dndLogo} alt="DND Demolition logo" width={560} height={560} loading="lazy" decoding="async" className="h-auto w-40 lg:w-52" />
            <p className="mt-2 text-base text-[#c3cad8]">Large-scale demolition across Tampa Bay</p>
          </div>
          <div className="p-6 sm:p-10 lg:col-span-8">
            <div className="grid gap-8 sm:grid-cols-2">
              <CheckList title="We handle it" items={DND.weHandle} />
              <CheckList title="DND handles it" items={DND.theyHandle} />
            </div>
            <div className="mt-8 flex flex-col gap-3 border-t border-hero-bg/20 pt-8 sm:flex-row">
              <BrandButton href={DND.url} target="_blank" rel="noopener" variant="outline">
                Visit DND Demolition
                <ArrowUpRight className="h-5 w-5 shrink-0" aria-hidden="true" />
              </BrandButton>
              <BrandButton href={buildTelHref(DND.phone)} variant="outline" aria-label={`Call DND Demolition at ${DND.phone}`}>
                <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
                {DND.phone}
              </BrandButton>
            </div>
          </div>
        </div>
      </Section>

      {/* Everyone else, grouped by what they do */}
      {LOCAL_PARTNERS.length > 0 && (
        <Section tone="sand">
          <SectionHeading title="Local Companies We Recommend">
            <p>Contact them directly, and tell them Junk in the Truck Co sent you.</p>
          </SectionHeading>
          <div className="space-y-12">
            {CATEGORIES.map((category) => (
              <div key={category}>
                <h3 className={`border-b-2 border-hero-bg pb-3 ${cardTitle}`}>{category}</h3>
                <ul className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {LOCAL_PARTNERS.filter((p) => p.category === category).map((p) => (
                    <li key={p.name} className="flex flex-col overflow-hidden rounded-xl bg-white">
                      {p.logo && (
                        <div className={`flex justify-center px-6 py-7 ${p.logoOnDark ? "bg-hero-bg" : "border-b border-hero-bg/15"}`}>
                          <img src={p.logo} alt={`${p.name} logo`} loading="lazy" decoding="async" className="h-24 w-auto max-w-full object-contain" />
                        </div>
                      )}
                      <div className="flex grow flex-col p-6">
                        <h4 className="font-inter text-xl font-bold leading-tight">{p.name}</h4>
                        <p className="mt-1 text-sm font-semibold text-hero-muted">{p.area}</p>
                        <p className="mb-5 mt-3 text-base leading-relaxed text-hero-muted">{p.about}</p>
                        <div className="mt-auto flex flex-wrap gap-x-6 gap-y-2">
                          {p.phone && <a href={buildTelHref(p.phone)} className={inlineLink}>{p.phone}</a>}
                          {p.url && <a href={p.url} target="_blank" rel="noopener" className={inlineLink}>Visit website</a>}
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* For companies who want to be listed */}
      <div id="become-a-partner" className="scroll-mt-28">
        <Section tone="dark">
          <SectionHeading dark title="Want to Be a Partner?">
            <p>We're looking for local, Christian-based companies to send our customers to. Here's what matters to us.</p>
          </SectionHeading>
          <ul className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {LOOKING_FOR.map(([name, text]) => (
              <li key={name} className="border-t-2 border-hero-accent pt-5">
                <h3 className={cardTitle}>{name}</h3>
                <p className="mt-2 text-base leading-relaxed text-hero-text/85">{text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-12 flex flex-col gap-3 sm:flex-row">
            <BrandButton href={PARTNER_TEXT_HREF}>
              <MessageSquareText className="h-5 w-5 shrink-0" aria-hidden="true" />
              Text us to join
            </BrandButton>
            <BrandButton href={CALL_HREF} variant="outlineLight">
              <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
              Call {VOICE_PHONE}
            </BrandButton>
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
