import { Suspense } from "react";
import { preloadable } from "@/lib/preloadable";
import { Helmet } from "react-helmet-async";
import Navigation from "@/components/Navigation";
import HeroRedesign from "@/components/redesign/HeroRedesign";
import PriceRail from "@/components/redesign/PriceRail";
const ProofSection = preloadable(() => import("@/components/redesign/ProofSection"));
import TrustStrip from "@/components/TrustStrip";
import Services from "@/components/Services";

import LocalBusinessSchema from "@/components/LocalBusinessSchema";
import FAQPageSchema from "@/components/FAQPageSchema";
import FacebookPixel from "@/components/FacebookPixel";

// Import How It Works images
import scheduleImg from "@/assets/step-door.webp";
import estimateImg from "@/assets/step-quote.webp";
import haulImg from "@/assets/step-couch.webp";

// Lazy load components below the fold
const HowItWorks = preloadable(() => import("@/components/HowItWorks"));
const ServiceAreaSection = preloadable(() => import("@/components/ServiceAreaSection"));
const WhatWeTake = preloadable(() => import("@/components/WhatWeTake"));
const WhoWeHelp = preloadable(() => import("@/components/WhoWeHelp"));
const CustomerReviews = preloadable(() => import("@/components/CustomerReviews"));
const DumpsterVsJunkRemoval = preloadable(() => import("@/components/DumpsterVsJunkRemoval"));
const WhyChooseUs = preloadable(() => import("@/components/WhyChooseUs"));
const BrandStory = preloadable(() => import("@/components/BrandStory"));
const ChristianValues = preloadable(() => import("@/components/ChristianValues"));
const FAQ = preloadable(() => import("@/components/FAQ"));
const Contact = preloadable(() => import("@/components/Contact"));
const Footer = preloadable(() => import("@/components/Footer"));

const Index = () => {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Junk in the Truck Co",
    url: "https://www.junkinthetruckco.com/",
    publisher: { "@id": "https://www.junkinthetruckco.com/#organization" },
  };

  return (
    <div className="min-h-screen">
      <Helmet>
        <link rel="canonical" href="https://www.junkinthetruckco.com/" />
        <script type="application/ld+json">{JSON.stringify(websiteSchema)}</script>
      </Helmet>
      <LocalBusinessSchema />
      <FAQPageSchema />
      <FacebookPixel />
      <Navigation />
      {/* Note: no pt-32 here. The redesigned hero owns its own top spacing and
          sits under the fixed nav on purpose, so the photo runs behind it
          instead of starting below a band of empty white. */}
      <main>
        {/* Order follows buyer anxiety, not site-map convenience: can you come
            today (hero), what will it cost (price rail), can I see proof
            (before/after), then everything else. Price and proof used to sit
            below four sections of copy. */}
        <HeroRedesign />
        <PriceRail />
        <Suspense fallback={<div className="h-96 bg-hero-sand animate-pulse" />}>
          <ProofSection />
        </Suspense>
        <TrustStrip />
        <Services />
        <Suspense fallback={<div className="h-20 bg-hero-sand animate-pulse" />}>
          <HowItWorks
            step1Img={scheduleImg}
            step2Img={estimateImg}
            step3Img={haulImg}
          />
        </Suspense>
        <Suspense fallback={<div className="h-20 bg-hero-sand animate-pulse" />}>
          <CustomerReviews />
        </Suspense>
        <Suspense fallback={<div className="h-20 bg-hero-sand animate-pulse" />}>
          <ServiceAreaSection />
        </Suspense>
        
        <Suspense fallback={<div className="h-20 bg-hero-sand animate-pulse" />}>
          <WhatWeTake />
        </Suspense>
        <Suspense fallback={<div className="h-20 bg-hero-sand animate-pulse" />}>
          <WhoWeHelp />
        </Suspense>
        <Suspense fallback={<div className="h-20 bg-hero-sand animate-pulse" />}>
          <DumpsterVsJunkRemoval />
        </Suspense>
        <Suspense fallback={<div className="h-20 bg-hero-sand animate-pulse" />}>
          <WhyChooseUs />
        </Suspense>
        <Suspense fallback={<div className="h-20 bg-hero-sand animate-pulse" />}>
          <BrandStory />
        </Suspense>
        <Suspense fallback={<div className="h-20 bg-hero-sand animate-pulse" />}>
          <ChristianValues />
        </Suspense>
        <Suspense fallback={<div className="h-20 bg-hero-sand animate-pulse" />}>
          <FAQ />
        </Suspense>
        <Suspense fallback={<div className="h-20 bg-hero-sand animate-pulse" />}>
          <Contact />
        </Suspense>
        <Suspense fallback={<div className="h-20 bg-hero-sand animate-pulse" />}>
          <Footer />
        </Suspense>
      </main>
    </div>
  );
};

Index.preload = async () => {
  await Promise.all(
    [ProofSection, HowItWorks, ServiceAreaSection, WhatWeTake, WhoWeHelp, CustomerReviews, DumpsterVsJunkRemoval, WhyChooseUs, BrandStory, ChristianValues, FAQ, Contact, Footer].map((section) =>
      section.preload(),
    ),
  );
};

export default Index;