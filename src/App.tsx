import { Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HelmetProvider } from "react-helmet-async";
import { BrowserRouter, Routes, Route, createRoutesFromElements, matchRoutes } from "react-router-dom";
import { preloadable } from "@/lib/preloadable";
import ScrollToTop from "./components/ScrollToTop";
import Index from "./pages/Index";
import RedirectComponent from "./components/RedirectComponent";

// Lazy-load all non-homepage routes for code splitting
const Services = preloadable(() => import("./pages/Services"));
const ServicesHub = preloadable(() => import("./pages/ServicesHub"));
const ResidentialJunkRemoval = preloadable(() => import("./pages/ResidentialJunkRemoval"));
const CommercialJunkRemoval = preloadable(() => import("./pages/CommercialJunkRemoval"));
const DemolitionServices = preloadable(() => import("./pages/DemolitionServices"));
const DumpsterRental = preloadable(() => import("./pages/DumpsterRental"));
const Pricing = preloadable(() => import("./pages/Pricing"));
const NotFound = preloadable(() => import("./pages/NotFound"));
const ResidentialJunkRemovalService = preloadable(() => import("./pages/ResidentialJunkRemovalService"));
const CommercialJunkRemovalService = preloadable(() => import("./pages/CommercialJunkRemovalService"));
const ApplianceRemovalService = preloadable(() => import("./pages/ApplianceRemovalService"));
const CleanOutService = preloadable(() => import("./pages/CleanOutService"));
const GarageCleanOutService = preloadable(() => import("./pages/GarageCleanOutService"));
const EstateCleanOutService = preloadable(() => import("./pages/EstateCleanOutService"));
const FurnitureRemovalService = preloadable(() => import("./pages/FurnitureRemovalService"));
const CouchDisposalService = preloadable(() => import("./pages/CouchDisposalService"));
const HotTubRemovalService = preloadable(() => import("./pages/HotTubRemovalService"));
const YardWasteRemovalService = preloadable(() => import("./pages/YardWasteRemovalService"));
const ShedRemovalService = preloadable(() => import("./pages/ShedRemovalService"));
const PlaysetRemovalService = preloadable(() => import("./pages/PlaysetRemovalService"));
const HoarderCleanupService = preloadable(() => import("./pages/HoarderCleanupService"));
const HomelessEncampmentCleanupService = preloadable(() => import("./pages/HomelessEncampmentCleanupService"));
const JunkRemovalHub = preloadable(() => import("./pages/JunkRemovalHub"));
const ServiceAreaHub = preloadable(() => import("./pages/ServiceAreaHub"));
const BrandonFL = preloadable(() => import("./pages/serviceAreas/BrandonFL"));
const CarrollwoodFL = preloadable(() => import("./pages/serviceAreas/CarrollwoodFL"));
const TempleTerraceFL = preloadable(() => import("./pages/serviceAreas/TempleTerraceFL"));
const SouthTampaFL = preloadable(() => import("./pages/serviceAreas/SouthTampaFL"));
const TownNCountryFL = preloadable(() => import("./pages/serviceAreas/TownNCountryFL"));
const RiverviewFL = preloadable(() => import("./pages/serviceAreas/RiverviewFL"));
const ValricoFL = preloadable(() => import("./pages/serviceAreas/ValricoFL"));
const ApolloBeachFL = preloadable(() => import("./pages/serviceAreas/ApolloBeachFL"));
const OurStory = preloadable(() => import("./pages/OurStory"));
const Partners = preloadable(() => import("./pages/Partners"));
const FAQPage = preloadable(() => import("./pages/FAQPage"));
const PrivacyPolicy = preloadable(() => import("./pages/PrivacyPolicy"));
const TermsOfService = preloadable(() => import("./pages/TermsOfService"));

const queryClient = new QueryClient();

const pages = (
  <>
          <Route path="/" element={<Index />} />
          <Route path="/our-story" element={<OurStory />} />
          <Route path="/partners" element={<Partners />} />
          <Route path="/partners/" element={<Partners />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
          <Route path="/services" element={<ServicesHub />} />
          <Route path="/services/junk-removal/" element={<JunkRemovalHub />} />
          <Route path="/services/demolition/" element={<DemolitionServices />} />
          <Route path="/services/dumpster-rental/" element={<DumpsterRental />} />
          <Route path="/pricing" element={<Pricing />} />
          
          {/* Junk Removal Services - New Structure */}
          <Route path="/services/junk-removal/residential/" element={<ResidentialJunkRemovalService />} />
          <Route path="/services/junk-removal/commercial/" element={<CommercialJunkRemovalService />} />
          <Route path="/services/junk-removal/appliance-removal/" element={<ApplianceRemovalService />} />
          <Route path="/services/junk-removal/clean-outs/" element={<CleanOutService />} />
          <Route path="/services/junk-removal/garage-cleanout/" element={<GarageCleanOutService />} />
          <Route path="/services/junk-removal/estate-cleanout/" element={<EstateCleanOutService />} />
          <Route path="/services/junk-removal/furniture-removal/" element={<FurnitureRemovalService />} />
          <Route path="/services/junk-removal/hot-tub-removal/" element={<HotTubRemovalService />} />
          <Route path="/services/junk-removal/yard-waste-removal/" element={<YardWasteRemovalService />} />
          <Route path="/services/junk-removal/hoarder-cleanup/" element={<HoarderCleanupService />} />
          <Route path="/services/junk-removal/homeless-encampment-cleanup/" element={<HomelessEncampmentCleanupService />} />
          
          {/* Demolition Services */}
          <Route path="/services/demolition/shed-removal/" element={<ShedRemovalService />} />
          <Route path="/services/demolition/playset-removal/" element={<PlaysetRemovalService />} />
          {/* Additional demolition services will use generic service detail pages until custom pages are created */}
          
          {/* Service Area pages */}
          <Route path="/service-areas/" element={<ServiceAreaHub />} />
          <Route path="/service-areas/brandon-fl/" element={<BrandonFL />} />
          <Route path="/service-areas/carrollwood-fl/" element={<CarrollwoodFL />} />
          <Route path="/service-areas/temple-terrace-fl/" element={<TempleTerraceFL />} />
          <Route path="/service-areas/south-tampa-fl/" element={<SouthTampaFL />} />
          <Route path="/service-areas/town-n-country-fl/" element={<TownNCountryFL />} />
          <Route path="/service-areas/riverview-fl/" element={<RiverviewFL />} />
          <Route path="/service-areas/valrico-fl/" element={<ValricoFL />} />
          <Route path="/service-areas/apollo-beach-fl/" element={<ApolloBeachFL />} />


          {/* Service × Location combo pages (Batch 3) */}
          
          {/* 301 Redirects from old /services/{slug}/ to new /services/junk-removal/{slug}/ */}
          <Route path="/services/residential-junk-removal/" element={<RedirectComponent to="/services/junk-removal/residential/" />} />
          <Route path="/services/commercial-junk-removal/" element={<RedirectComponent to="/services/junk-removal/commercial/" />} />
          <Route path="/services/appliance-removal/" element={<RedirectComponent to="/services/junk-removal/appliance-removal/" />} />
          <Route path="/services/clean-out/" element={<RedirectComponent to="/services/junk-removal/clean-outs/" />} />
          <Route path="/services/garage-clean-out/" element={<RedirectComponent to="/services/junk-removal/garage-cleanout/" />} />
          <Route path="/services/estate-clean-out/" element={<RedirectComponent to="/services/junk-removal/estate-cleanout/" />} />
          <Route path="/services/furniture-removal/" element={<RedirectComponent to="/services/junk-removal/furniture-removal/" />} />
          <Route path="/services/couch-disposal/" element={<RedirectComponent to="/services/junk-removal/furniture-removal/" />} />
          <Route path="/services/hot-tub-removal/" element={<RedirectComponent to="/services/junk-removal/hot-tub-removal/" />} />
          <Route path="/services/yard-waste-removal/" element={<RedirectComponent to="/services/junk-removal/yard-waste-removal/" />} />
          <Route path="/services/hoarder-cleanup/" element={<RedirectComponent to="/services/junk-removal/hoarder-cleanup/" />} />
          <Route path="/services/homeless-encampment-cleanup/" element={<RedirectComponent to="/services/junk-removal/homeless-encampment-cleanup/" />} />
          
          {/* 301 Redirects from legacy /junk-removal-services/ URLs */}
          <Route path="/junk-removal-services/residential-junk-removal/" element={<RedirectComponent to="/services/junk-removal/residential/" />} />
          <Route path="/junk-removal-services/commercial-junk-removal/" element={<RedirectComponent to="/services/junk-removal/commercial/" />} />
          <Route path="/junk-removal-services/appliance-removal/" element={<RedirectComponent to="/services/junk-removal/appliance-removal/" />} />
          <Route path="/junk-removal-services/clean-out/" element={<RedirectComponent to="/services/junk-removal/clean-outs/" />} />
          <Route path="/junk-removal-services/clean-outs/" element={<RedirectComponent to="/services/junk-removal/clean-outs/" />} />
          <Route path="/junk-removal-services/garage-clean-out/" element={<RedirectComponent to="/services/junk-removal/garage-cleanout/" />} />
          <Route path="/junk-removal-services/garage-cleanout/" element={<RedirectComponent to="/services/junk-removal/garage-cleanout/" />} />
          <Route path="/junk-removal-services/estate-clean-out/" element={<RedirectComponent to="/services/junk-removal/estate-cleanout/" />} />
          <Route path="/junk-removal-services/estate-cleanout/" element={<RedirectComponent to="/services/junk-removal/estate-cleanout/" />} />
          <Route path="/junk-removal-services/furniture-removal/" element={<RedirectComponent to="/services/junk-removal/furniture-removal/" />} />
          <Route path="/junk-removal-services/furniture-removal/couch-disposal/" element={<RedirectComponent to="/services/junk-removal/furniture-removal/" />} />
          <Route path="/junk-removal-services/couch-disposal/" element={<RedirectComponent to="/services/junk-removal/furniture-removal/" />} />
          <Route path="/junk-removal-services/hot-tub-removal/" element={<RedirectComponent to="/services/junk-removal/hot-tub-removal/" />} />
          <Route path="/junk-removal-services/hot-tub-removal-2/" element={<RedirectComponent to="/services/junk-removal/hot-tub-removal/" />} />
          <Route path="/junk-removal-services/yard-waste-removal/" element={<RedirectComponent to="/services/junk-removal/yard-waste-removal/" />} />
          <Route path="/junk-removal-services/hoarder-cleanup/" element={<RedirectComponent to="/services/junk-removal/hoarder-cleanup/" />} />
          
          {/* 301 Redirects from legacy /service/ URLs */}
          <Route path="/service/residential-junk-removal-services/" element={<RedirectComponent to="/services/junk-removal/residential/" />} />
          <Route path="/service/commercial-junk-removal-services/" element={<RedirectComponent to="/services/junk-removal/commercial/" />} />
          <Route path="/service/appliance-removal-services/" element={<RedirectComponent to="/services/junk-removal/appliance-removal/" />} />
          <Route path="/service/furniture-removal-services/" element={<RedirectComponent to="/services/junk-removal/furniture-removal/" />} />
          <Route path="/service/hot-tub-removal-services/" element={<RedirectComponent to="/services/junk-removal/hot-tub-removal/" />} />
          <Route path="/service/yard-waste-removal-services/" element={<RedirectComponent to="/services/junk-removal/yard-waste-removal/" />} />
          
          {/* Demolition Services redirects */}
          <Route path="/demolition-services/" element={<RedirectComponent to="/services/demolition/" />} />
          <Route path="/demolition-services/playset-removal/" element={<RedirectComponent to="/services/demolition/playset-removal/" />} />
          <Route path="/demolition-services/shed-removal/" element={<RedirectComponent to="/services/demolition/shed-removal/" />} />
          <Route path="/demolition-services/pergola-demolition/" element={<RedirectComponent to="/services/demolition/pergola-removal/" />} />
          <Route path="/demolition-services/driveway-demolition/" element={<RedirectComponent to="/services/demolition/driveway-demolition/" />} />
          <Route path="/demolition-services/interior-demolition/" element={<RedirectComponent to="/services/demolition/interior-demolition/" />} />
          <Route path="/demolition-services/deck-removal/" element={<RedirectComponent to="/services/demolition/deck-removal/" />} />
          <Route path="/demolition-services/fence-removal/" element={<RedirectComponent to="/services/demolition/fence-removal/" />} />
          <Route path="/demolition-services/pool-removal/" element={<RedirectComponent to="/services/demolition/pool-removal/" />} />
          
          {/* Legacy demolition URLs (various old formats) */}
          <Route path="/services/deck-removal/" element={<RedirectComponent to="/services/demolition/deck-removal/" />} />
          <Route path="/services/interior-demolition/" element={<RedirectComponent to="/services/demolition/interior-demolition/" />} />
          <Route path="/services/pergola-demolition/" element={<RedirectComponent to="/services/demolition/pergola-removal/" />} />
          <Route path="/services/driveway-demo/" element={<RedirectComponent to="/services/demolition/driveway-demolition/" />} />
          <Route path="/services/driveway-demolition/" element={<RedirectComponent to="/services/demolition/driveway-demolition/" />} />
          <Route path="/services/fence-removal/" element={<RedirectComponent to="/services/demolition/fence-removal/" />} />
          <Route path="/services/pool-removal/" element={<RedirectComponent to="/services/demolition/pool-removal/" />} />
          
          {/* Services listed on the site that have no page of their own yet, or whose
              data slug differs from the real page. Replace with a real route when built. */}
          <Route path="/services/demolition/deck-removal/" element={<RedirectComponent to="/services/demolition/" />} />
          <Route path="/services/demolition/pergola-removal/" element={<RedirectComponent to="/services/demolition/" />} />
          <Route path="/services/demolition/driveway-demolition/" element={<RedirectComponent to="/services/demolition/" />} />
          <Route path="/services/demolition/interior-demolition/" element={<RedirectComponent to="/services/demolition/" />} />
          <Route path="/services/demolition/fence-removal/" element={<RedirectComponent to="/services/demolition/" />} />
          <Route path="/services/demolition/pool-removal/" element={<RedirectComponent to="/services/demolition/" />} />
          <Route path="/services/shed-removal/" element={<RedirectComponent to="/services/demolition/shed-removal/" />} />
          <Route path="/services/playset-removal/" element={<RedirectComponent to="/services/demolition/playset-removal/" />} />
          <Route path="/services/pergola-removal/" element={<RedirectComponent to="/services/demolition/" />} />
          <Route path="/services/junk-removal/garage-clean-out/" element={<RedirectComponent to="/services/junk-removal/garage-cleanout/" />} />
          <Route path="/services/junk-removal/estate-clean-out/" element={<RedirectComponent to="/services/junk-removal/estate-cleanout/" />} />
          <Route path="/services/junk-removal/clean-out/" element={<RedirectComponent to="/services/junk-removal/clean-outs/" />} />
          <Route path="/services/junk-removal/apartment-clean-out/" element={<RedirectComponent to="/services/junk-removal/clean-outs/" />} />
          <Route path="/services/junk-removal/couch-disposal/" element={<RedirectComponent to="/services/junk-removal/furniture-removal/" />} />
          <Route path="/services/junk-removal/mattress-removal/" element={<RedirectComponent to="/services/junk-removal/" />} />
          <Route path="/services/junk-removal/electronics-removal/" element={<RedirectComponent to="/services/junk-removal/" />} />
          <Route path="/services/apartment-clean-out/" element={<RedirectComponent to="/services/junk-removal/clean-outs/" />} />
          <Route path="/services/mattress-removal/" element={<RedirectComponent to="/services/junk-removal/" />} />
          <Route path="/services/electronics-removal/" element={<RedirectComponent to="/services/junk-removal/" />} />
          
          <Route path="/services/junk-removal/residential-junk-removal/" element={<RedirectComponent to="/services/junk-removal/residential/" />} />
          <Route path="/services/junk-removal/commercial-junk-removal/" element={<RedirectComponent to="/services/junk-removal/commercial/" />} />
          <Route path="/services/junk-removal/office-clean-out/" element={<RedirectComponent to="/services/junk-removal/commercial/" />} />
          {/* Service Areas redirects */}
          <Route path="/service-areas/davis-islands-fl/" element={<RedirectComponent to="/service-areas/south-tampa-fl/" />} />
          <Route path="/service-areas/clearwater-fl/" element={<RedirectComponent to="/service-areas/" />} />
          <Route path="/service-areas/citrus-park-fl/" element={<RedirectComponent to="/service-areas/" />} />
          <Route path="/service-areas/tampa-palms-fl/" element={<RedirectComponent to="/service-areas/" />} />
          <Route path="/service-areas/pinellas-park-fl/" element={<RedirectComponent to="/service-areas/" />} />
          <Route path="/service-areas/bloomingdale-fl/" element={<RedirectComponent to="/service-areas/" />} />
          <Route path="/services-areas/junk-removal-south-tampa/" element={<RedirectComponent to="/service-areas/south-tampa-fl/" />} />
          
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
  </>
);

/** Loads the code for the page at this address, before the first render. */
export async function preloadRoute(pathname: string) {
  const match = matchRoutes(createRoutesFromElements(pages), pathname)?.pop();
  const element = match?.route.element as { type?: { preload?: () => Promise<void> } } | undefined;
  await element?.type?.preload?.();
}

const App = () => (
  <HelmetProvider>
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Suspense fallback={<div className="min-h-screen" />}>
        <Routes>
          {pages}
        </Routes>
        </Suspense>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
  </HelmetProvider>
);

export default App;
