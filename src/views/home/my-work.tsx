import { projects } from "@/data";
import WorkCarousel from "./work-carousel";

const RESTING_PROJECT = 2;

export default function MyWork() {
  return (
    <section
      aria-labelledby="work-title"
      aria-roledescription="carousel"
      className="mt-25 md:mt-30 lg:mt-22"
    >
      <h2
        id="work-title"
        className="text-center text-title text-ink md:text-heading-md"
      >
        My Work
      </h2>
      <WorkCarousel projects={projects} initialIndex={RESTING_PROJECT} />
    </section>
  );
}
