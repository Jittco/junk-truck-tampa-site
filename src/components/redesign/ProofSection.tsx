import BeforeAfterSlider from "./BeforeAfterSlider";
import { Section, SectionHeading } from "./brand";
import garageBefore from "@/assets/garage-before.jpg";
import garageAfter from "@/assets/generated/garage-after-matched.jpg";
import yardBefore from "@/assets/yard-before.jpg";
import yardAfter from "@/assets/generated/yard-after-matched.jpg";
import shedBefore from "@/assets/shed-before-new.jpg";
import shedAfter from "@/assets/generated/shed-after-matched.jpg";

/*
  About these "after" images.

  The originals were two independently generated pictures per pair, so the
  before and after showed different rooms - the slider made that obvious the
  moment both frames sat in one view.

  These afters are retouches of the actual before frames (Gemini
  gemini-3-pro-image, image-to-image), with the prompt locking camera position,
  exposure, white balance and existing wear so only the junk is removed. That is
  why they register under the handle instead of jumping.

  They are still illustrations of the service, not documentation of specific
  jobs, so the copy below does not claim otherwise. Swap in Carlos's real phone
  photos when he sends them - the component takes any matched pair.
*/

const JOBS = [
  {
    before: garageBefore,
    after: garageAfter,
    alt: "Two-car garage cleanout",
    title: "Garage Cleanout",
    detail: "Clean, open space ready to use again",
  },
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

/**
 * Before/after. The only one on the page: a second carousel of the same three
 * pairs used to sit further down and was merged into this.
 *
 * The first pair gets the full width because one convincing image beats three
 * small ones; the other two sit in a row underneath.
 */
const ProofSection = () => {
  const [lead, ...rest] = JOBS;

  return (
    <Section tone="sand">
      <SectionHeading
        eyebrow="Before & after"
        title="Imagine your space without the junk."
      >
        {/* Copy describes the service, not the provenance of the photographs. */}
        <p>
          Garage, yard or full teardown — we clear it out so you can take back
          your space. Drag the handle to see the difference.
        </p>
      </SectionHeading>

      <BeforeAfterSlider {...lead} />
      <div className="mt-10 grid gap-10 md:grid-cols-2">
        {rest.map((job) => (
          <BeforeAfterSlider key={job.title} {...job} />
        ))}
      </div>
      <p className="mt-8 text-sm text-hero-muted">
        Images illustrate the service.
      </p>
    </Section>
  );
};

export default ProofSection;
