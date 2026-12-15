import type { StaticImageData } from "next/image";

export type Project = Pick<StaticImageData, "src" | "width" | "height"> & {
  alt: string;
};
