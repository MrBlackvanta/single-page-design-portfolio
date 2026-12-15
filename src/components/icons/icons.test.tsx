import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vite-plus/test";
import { ArrowLeftIcon, ArrowRightIcon, Logo } from ".";

describe("Logo", () => {
  it("is an image named after the brand", () => {
    render(<Logo />);

    expect(screen.getByRole("img", { name: "Amy" })).toBeInTheDocument();
  });
});

describe.each([
  ["ArrowLeftIcon", ArrowLeftIcon],
  ["ArrowRightIcon", ArrowRightIcon],
])("%s", (_name, Icon) => {
  it("is decorative, hidden from assistive technology", () => {
    const { container } = render(<Icon />);

    expect(container.querySelector("svg")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
  });

  it("paints with the text colour so its button can restyle it", () => {
    const { container } = render(<Icon />);

    expect(container.querySelector("path")).toHaveAttribute(
      "fill",
      "currentColor",
    );
  });
});
