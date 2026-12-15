import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vite-plus/test";
import MyWork from "./my-work";

describe("MyWork", () => {
  it("is a carousel region named by its h2", () => {
    render(<MyWork />);

    const region = screen.getByRole("region", { name: "My Work" });

    expect(region).toHaveAttribute("aria-roledescription", "carousel");
    expect(
      within(region).getByRole("list", { name: "Projects" }),
    ).toBeInTheDocument();
  });
});
