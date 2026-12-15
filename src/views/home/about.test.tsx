import { render, screen, within } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vite-plus/test";
import About from "./about";

const title = "I’m Amir, and I’d love to work on your next project";

function webpCanvasSize(file: string) {
  const bytes = readFileSync(join(import.meta.dirname, "../../assets", file));
  if (bytes.toString("ascii", 12, 16) !== "VP8X") {
    throw new Error(`${file} is not an extended WebP`);
  }
  return {
    width: bytes.readUIntLE(24, 3) + 1,
    height: bytes.readUIntLE(27, 3) + 1,
  };
}

describe("About", () => {
  it("is a region named by its h2", () => {
    render(<About />);

    const region = screen.getByRole("region", { name: title });

    expect(
      within(region).getByRole("heading", { level: 2, name: title }),
    ).toBeInTheDocument();
  });

  it("describes the portrait", () => {
    render(<About />);

    expect(
      screen.getByRole("img", {
        name: "Amir smiling with his arms crossed, framed by a teal circle and geometric shapes",
      }),
    ).toBeInTheDocument();
  });

  it("sends the call to action to the booking section", () => {
    render(<About />);

    expect(
      screen.getByRole("link", { name: "Free Consultation" }),
    ).toHaveAttribute("href", "#book-a-call");
  });

  it("offers a 2x portrait that is exactly double the 1x, so the density is honest", () => {
    const single = webpCanvasSize("image-amir.webp");
    const double = webpCanvasSize("image-amir-2x.webp");

    expect(double).toEqual({
      width: single.width * 2,
      height: single.height * 2,
    });
  });
});
