import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vite-plus/test";
import Home from "./page";

describe("Home", () => {
  it("lands every in-page link on an element that exists", () => {
    const { container } = render(<Home />);

    const targets = screen
      .getAllByRole("link")
      .map((link) => link.getAttribute("href") ?? "")
      .filter((href) => href.startsWith("#"));

    expect(targets.length).toBeGreaterThan(0);
    for (const target of targets) {
      expect(container.querySelector(target)).toBeInTheDocument();
    }
  });
});
