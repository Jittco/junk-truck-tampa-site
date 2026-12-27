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
const STORIES: Story[] = [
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
      alt: "Hot tub removal before: a crew member standing behind a large hot tub on a covered patio",
    },
    after: {
      title: ["Problem solved.", "Get your patio back."],
      detail: "We took it out and hauled it off. The space is yours again.",
      src: hotTubAfter,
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

const StoryStep = ({ story, state }: { story: Story; state: "before" | "after" }) => {
  const step = story[state];
  const isBefore = state === "before";

  return (
    <div className="grid gap-5 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-4">
        <div
          className={`border-t-4 pt-5 lg:sticky lg:top-40 ${
            isBefore ? "border-hero-bg" : "border-hero-cta"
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
      <div className="relative overflow-hidden rounded-xl bg-hero-bg lg:col-span-8">
        <img
          src={step.src}
          srcSet={step.srcSet}
          sizes={step.srcSet && "(min-width: 1024px) 800px, 100vw"}
          width={story.width}
          height={story.height}
          alt={step.alt}
          className="block h-auto w-full"
          loading="lazy"
          decoding="async"
        />
        <span
          className={`absolute right-3 top-3 rounded-md px-3 py-1.5 font-hero text-sm font-black uppercase italic sm:right-4 sm:top-4 sm:text-base ${
            isBefore ? "bg-hero-bg text-hero-text" : "bg-hero-cta text-hero-bg"
          }`}
        >
          {state}
        </span>
      </div>
    </div>
  );
};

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
        Garage, patio or full teardown — we clear it out so you can take back
        your space. Real photos from our own jobs.
      </p>
    </SectionHeading>

    <div className="space-y-20 lg:space-y-28">
      {STORIES.map((story) => (
        <div key={story.name}>
          <h3 className="mb-6 font-inter text-base font-semibold text-hero-muted sm:text-lg">
            {story.name}
          </h3>
          <div className="space-y-12 lg:space-y-6">
            <StoryStep story={story} state="before" />
            <StoryStep story={story} state="after" />
          </div>
        </div>
      ))}
    </div>
  </Section>
);

export default ProofSection;
