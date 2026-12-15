import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vite-plus/test";
import SiteHeader from "./site-header";

describe("SiteHeader", () => {
  it("is the banner landmark carrying the brand", () => {
    render(<SiteHeader />);

    const banner = screen.getByRole("banner");

    expect(
      within(banner).getByRole("img", { name: "Amir" }),
    ).toBeInTheDocument();
  });

  it("sends the call to action to the home page's booking section from any route", () => {
    render(<SiteHeader />);

    expect(
      screen.getByRole("link", { name: "Free Consultation" }),
    ).toHaveAttribute("href", "/#book-a-call");
  });

  it("keeps the logo out of the tab order, since a one-page site has nowhere to send it", () => {
    render(<SiteHeader />);

    expect(screen.getAllByRole("link")).toHaveLength(1);
  });
});
