import { Clock, MapPin, ShieldCheck, Star } from "lucide-react";

const trustItems = [
  { icon: Star, text: "5-Star Rated by Local Customers" },
  { icon: Clock, text: "Same-Day / Next-Day Service Available" },
  { icon: ShieldCheck, text: "Licensed & Insured" },
  { icon: MapPin, text: "Locally Owned & Operated" },
];

const TrustStrip = () => (
  <section className="bg-hero-banner py-6 text-white">
    <ul className="mx-auto grid max-w-7xl gap-x-8 gap-y-3 px-5 text-base font-semibold sm:grid-cols-2 sm:px-8 lg:flex lg:justify-between">
      {trustItems.map(({ icon: Icon, text }) => (
        <li key={text} className="flex items-center gap-2.5">
          <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
          {text}
        </li>
      ))}
    </ul>
  </section>
);

export default TrustStrip;
