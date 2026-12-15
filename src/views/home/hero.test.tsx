import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vite-plus/test";
import Hero from "./hero";

describe("Hero", () => {
  it("starts the outline with the page's only h1", () => {
    render(<Hero />);

    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Design solutions made easy",
      }),
    ).toBeInTheDocument();
  });

  it("is a region named by its heading", () => {
    render(<Hero />);

    expect(
      screen.getByRole("region", { name: "Design solutions made easy" }),
    ).toBeInTheDocument();
  });
});
