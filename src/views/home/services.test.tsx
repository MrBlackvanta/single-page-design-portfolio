import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vite-plus/test";
import Services from "./services";

describe("Services", () => {
  it("is a named list of the six design services, in reading order", () => {
    render(<Services />);

    const list = screen.getByRole("list", { name: "Design services" });
    const names = within(list)
      .getAllByRole("listitem")
      .map((item) => item.textContent);

    expect(names).toEqual([
      "Graphic Design",
      "UI/UX",
      "Apps",
      "Illustrations",
      "Photography",
      "Motion Graphics",
    ]);
  });

  it("keeps the decorative patterns out of the accessibility tree", () => {
    render(<Services />);

    expect(screen.queryAllByRole("img")).toHaveLength(0);
  });
});
