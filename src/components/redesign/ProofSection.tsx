import { useState } from "react";
import { Section, SectionHeading } from "./brand";
import garageBefore from "@/assets/garage-job-before-1440.webp";
import garageBeforeSmall from "@/assets/garage-job-before-800.webp";
import garageAfter from "@/assets/garage-job-after-1440.webp";
import garageAfterSmall from "@/assets/garage-job-after-800.webp";
import hotTubBefore from "@/assets/hot-tub-job-before.webp";
import hotTubAfter from "@/assets/hot-tub-job-after.webp";
import shedBefore from "@/assets/shed-job-before.webp";
import shedAfter from "@/assets/shed-job-after.webp";

interface Step {
  /** Two lines: the setup, then the point. */
  title: [string, string];
  detail: string;
  src: string;
  srcSet?: string;
  /** Which part of the photo to keep when a card crops it. */
  position?: string;
  alt: string;
}

interface Story {
  name: string;
  width: number;
  height: number;
  before: Step;
  after: Step;
}

/*
  Problem, then payoff. All real jobs, from the owner's own photos, and the
  wording is his. Keep it that way: no illustrations here. The two photos of a
  pair are cropped to the same shape so the place lines up.
*/
const [LEAD, ...MORE]: Story[] = [
  {
    name: "Garage cleanout",
    width: 1440,
    height: 1200,
    before: {
      title: ["The problem:", "no room for the car."],
      detail: "Boxes, old furniture, stuff you keep meaning to deal with.",
      src: garageBefore,
      srcSet: `${garageBeforeSmall} 800w, ${garageBefore} 1440w`,
      alt: "Garage cleanout before: boxes, a mattress, toys and tools piled across the floor",
    },
    after: {
      title: ["Problem solved.", "Park your car again."],
      detail: "You pointed. We hauled it. Your garage is a garage again.",
      src: garageAfter,
      srcSet: `${garageAfterSmall} 800w, ${garageAfter} 1440w`,
      alt: "The same garage after the cleanout: empty and swept",
    },
  },
  {
    name: "Hot tub removal",
    width: 710,
    height: 591,
    before: {
      title: ["The problem:", "a hot tub nobody uses."],
      detail: "It's heavy, it's in the way, and you can't move it yourself.",
      src: hotTubBefore,
      position: "object-top",
      alt: "Hot tub removal before: a crew member standing behind a large hot tub on a covered patio",
    },
    after: {
      title: ["Problem solved.", "Get your patio back."],
      detail: "We took it out and hauled it off. The space is yours again.",
      src: hotTubAfter,
      position: "object-bottom",
      alt: "The same patio after the hot tub was removed: open floor",
    },
  },
  {
    name: "Shed demolition",
    width: 1280,
    height: 720,
    before: {
      title: ["The problem:", "a shed you're done with."],
      detail: "It's old, it's in the way, and it's taking up your yard.",
      src: shedBefore,
      alt: "Shed demolition before: an old wooden shed with its doors open",
    },
    after: {
      title: ["Problem solved.", "Get your yard back."],
      detail: "We tore it down and hauled it away.",
      src: shedAfter,
      alt: "The same spot after the shed was torn down: a cleared slab",
    },
  },
];

type State = "before" | "after";
const STATES: State[] = ["before", "after"];

const StoryText = ({ step, state }: { step: Step; state: State }) => (
  <div className={`border-t-4 pt-5 ${state === "before" ? "border-hero-bg" : "border-hero-cta"}`}>
    <p className="font-hero text-2xl font-black uppercase italic leading-[1.05] tracking-[-0.02em] [text-wrap:balance] xl:text-[1.7rem]">
      {step.title.map((line) => (
        <span key={line} className="block">{line} </span>
      ))}
    </p>
    <p className="mt-3 text-base leading-relaxed text-hero-muted sm:text-lg">{step.detail}</p>
  </div>
);

const StateTag = ({ state }: { state: State }) => (
  <span
    className={`absolute right-3 top-3 rounded-md px-3 py-1.5 font-hero text-sm font-black uppercase italic sm:right-4 sm:top-4 sm:text-base ${
      state === "before" ? "bg-hero-bg text-hero-text" : "bg-hero-cta text-hero-bg"
    }`}
  >
    {state}
  </span>
);

const StoryName = ({ children }: { children: string }) => (
  <h3 className="mb-6 font-inter text-base font-semibold text-hero-muted sm:text-lg">{children}</h3>
);

/**
 * Starts on the problem; a tap anywhere on the photo swaps in the after.
 * Both texts share one grid cell so the card never changes height. The lead
 * story puts its text beside a larger photo on desktop.
 */
const RevealStory = ({ story, lead = false }: { story: Story; lead?: boolean }) => {
  const [state, setState] = useState<State>("before");
  const other = state === "before" ? "after" : "before";

  return (
    <div className={lead ? "grid lg:grid-cols-12 lg:gap-x-12" : "flex flex-col"}>
      <div className={lead ? "lg:col-span-12" : ""}>
        <StoryName>{story.name}</StoryName>
      </div>
      <div className={`mb-5 grid ${lead ? "content-start lg:col-span-4" : ""}`} aria-live="polite">
        {STATES.map((s) => (
          <div key={s} className={`col-start-1 row-start-1 ${s === state ? "" : "invisible"}`}>
            <StoryText step={story[s]} state={s} />
          </div>
        ))}
      </div>
      <div
        className={`relative aspect-[3/2] overflow-hidden rounded-xl bg-hero-bg ${
          lead ? "lg:col-span-8" : "mt-auto"
        }`}
      >
        {STATES.map((s) => (
          <img
            key={s}
            src={story[s].src}
            srcSet={story[s].srcSet}
            sizes={story[s].srcSet && "(min-width: 1024px) 800px, 100vw"}
            width={story.width}
            height={story.height}
            alt={story[s].alt}
            aria-hidden={s !== state}
            className={`absolute inset-0 h-full w-full object-cover ${story[s].position ?? ""} transition-opacity duration-500 motion-reduce:transition-none ${
              s === "after" && state === "before" ? "opacity-0" : "opacity-100"
            }`}
            loading="lazy"
            decoding="async"
          />
        ))}
        <StateTag state={state} />
        <button
          type="button"
          onClick={() => setState(other)}
          className="group absolute inset-0 flex items-end justify-center rounded-xl p-4 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-hero-cta"
        >
          <span
            className={`inline-flex min-h-12 items-center rounded-xl px-6 font-hero text-[0.95rem] font-black uppercase italic shadow-lg transition-colors sm:text-base ${
              state === "before"
                ? "bg-hero-cta text-hero-bg group-hover:bg-hero-cta-deep"
                : "bg-hero-bg text-hero-text"
            }`}
          >
            See the {other}
            <span className="sr-only">: {story.name}</span>
          </span>
        </button>
      </div>
    </div>
  );
};

/**
 * Before/after. The only one on the home page.
 *
 * The owner asked for no slider. Every job starts on the problem and a tap
 * shows the after, which also keeps the page short.
 */
const ProofSection = () => (
  <Section tone="sand">
    <SectionHeading eyebrow="Before & after" title="Imagine your space without the junk.">
      <p>
        Garage, patio or full teardown — we clear it out so you can take back
        your space. Real photos from our own jobs.
      </p>
    </SectionHeading>

    <RevealStory story={LEAD} lead />

    <div className="mt-20 grid gap-16 md:grid-cols-2 md:gap-8 lg:mt-28 lg:gap-12">
      {MORE.map((story) => (
        <RevealStory key={story.name} story={story} />
      ))}
    </div>
  </Section>
);

export default ProofSection;
