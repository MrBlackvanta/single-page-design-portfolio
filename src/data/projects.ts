import slide1 from "@/assets/image-slide-1.webp";
import slide2 from "@/assets/image-slide-2.webp";
import slide3 from "@/assets/image-slide-3.webp";
import slide4 from "@/assets/image-slide-4.webp";
import slide5 from "@/assets/image-slide-5.webp";
import type { StaticImageData } from "next/image";
import type { Project } from "./projects.types";

function project({ src, width, height }: StaticImageData, alt: string) {
  return { src, width, height, alt } satisfies Project;
}

export const projects: Project[] = [
  project(slide1, "Twisted teal glass strands against a pale blue sky"),
  project(slide2, "A geometric poster of violet shapes on deep blue"),
  project(slide3, "A hand holding a newspaper over a bright geometric collage"),
  project(
    slide4,
    "A Graphic Design Solutions notebook resting on vinyl records",
  ),
  project(
    slide5,
    "A phone showing a designer’s landing page beside a cup of coffee",
  ),
];
