import type { ImgHTMLAttributes } from "react";
import { Section, SectionHeading, cardTitle } from "./brand";
import garageBefore from "@/assets/garage-job-before-1440.webp";
import garageBeforeSmall from "@/assets/garage-job-before-800.webp";
import garageAfter from "@/assets/garage-job-after-1440.webp";
import garageAfterSmall from "@/assets/garage-job-after-800.webp";
import yardBefore from "@/assets/yard-before.jpg";
import yardAfter from "@/assets/generated/yard-after-matched.jpg";
import shedBefore from "@/assets/shed-before-new.jpg";
import shedAfter from "@/assets/generated/shed-after-matched.jpg";

/* Problem, then payoff: the owner's wording for the garage photos. */
const GARAGE_STORY = [
  {
    state: "Before",
    title: ["The problem:", "no room for the car."],
    detail: "Boxes, old furniture, stuff you keep meaning to deal with.",
    src: garageBefore,
    small: garageBeforeSmall,
    alt: "Garage cleanout before: boxes, a mattress, toys and tools piled across the floor",
  },
  {
    state: "After",
    title: ["Problem solved.", "Park your car again."],
    detail: "You pointed. We hauled it. Your garage is a garage again.",
    src: garageAfter,
    small: garageAfterSmall,
    alt: "The same garage after the cleanout: empty and swept",
  },
] as const;

/*
  The garage pair is a real job: the owner's own photos, cropped to the same
  shape so the garage lines up, with the shipping labels blurred.

  The yard and shed "after" pictures are retouches of the before frames, not
  documented jobs, so the copy says so. Replace them with the owner's photos
  when he sends them, then drop the note.
*/
const EXAMPLES = [
  {
    before: yardBefore,
    after: yardAfter,
    alt: "Yard debris haul-off",
    title: "Yard Debris Removal",
    detail: "Branches and debris cleared away",
  },
  {
    before: shedBefore,
    after: shedAfter,
    alt: "Backyard shed demolition and removal",
    title: "Shed Demolition",
    detail: "Complete demolition and site cleanup",
  },
];

const Photo = ({
  state,
  className = "",
  ...img
}: ImgHTMLAttributes<HTMLImageElement> & { state: "Before" | "After" }) => (
  <div className="relative overflow-hidden rounded-xl bg-hero-bg">
    <img
      {...img}
      className={`block w-full object-cover ${className}`}
      loading="lazy"
      decoding="async"
    />
    <span
      className={`absolute left-3 top-3 rounded-md px-3 py-1.5 font-hero text-sm font-black uppercase italic sm:left-4 sm:top-4 sm:text-base ${
        state === "Before" ? "bg-hero-bg text-hero-text" : "bg-hero-cta text-hero-bg"
      }`}
    >
      {state}
    </span>
  </div>
);

/**
 * Before/after. The only one on the home page.
 *
 * The owner asked for no slider: show the before at full size, then let the
 * visitor scroll into the after. Each photo carries its half of the story,
 * beside it on desktop and above it on phones.
 */
const ProofSection = () => (
  <Section tone="sand">
    <SectionHeading eyebrow="Before & after" title="Imagine your space without the junk.">
      <p>
        Garage, yard or full teardown — we clear it out so you can take back
        your space.
      </p>
    </SectionHeading>

    <h3 className="mb-6 font-inter text-base font-semibold text-hero-muted sm:text-lg">
      Garage cleanout. Real photos from one of our jobs.
    </h3>
    <div className="space-y-12 lg:space-y-6">
      {GARAGE_STORY.map((step) => (
        <div key={step.state} className="grid gap-5 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <div
              className={`border-t-4 pt-5 lg:sticky lg:top-40 ${
                step.state === "Before" ? "border-hero-bg" : "border-hero-cta"
              }`}
            >
              <p className="font-hero text-2xl font-black uppercase italic leading-[1.05] tracking-[-0.02em] [text-wrap:balance] xl:text-[1.7rem]">
                {step.title.map((line) => (
                  <span key={line} className="block">{line} </span>
                ))}
              </p>
              <p className="mt-3 text-base leading-relaxed text-hero-muted sm:text-lg">
                {step.detail}
              </p>
            </div>
          </div>
          <div className="lg:col-span-8">
            <Photo
              state={step.state}
              src={step.src}
              srcSet={`${step.small} 800w, ${step.src} 1440w`}
              sizes="(min-width: 1024px) 800px, 100vw"
              width={1440}
              height={1200}
              alt={step.alt}
            />
          </div>
        </div>
      ))}
    </div>

    <div className="mt-16 grid gap-12 md:grid-cols-2 md:gap-10">
      {EXAMPLES.map((job) => (
        <div key={job.title}>
          <div className="space-y-4">
            <Photo state="Before" src={job.before} alt={`${job.alt} — before`} className="aspect-[3/2]" />
            <Photo state="After" src={job.after} alt={`${job.alt} — after`} className="aspect-[3/2]" />
          </div>
          <h3 className={`mt-4 ${cardTitle}`}>{job.title}</h3>
          <p className="mt-1 text-base text-hero-muted">{job.detail}</p>
        </div>
      ))}
    </div>
    <p className="mt-8 text-sm text-hero-muted">
      Yard and shed images illustrate the service.
    </p>
  </Section>
);

export default ProofSection;
