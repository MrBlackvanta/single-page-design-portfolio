import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vite-plus/test";
import SiteFooter from "./site-footer";

describe("SiteFooter", () => {
  it("is the contentinfo landmark carrying the brand", () => {
    render(<SiteFooter />);

    const footer = screen.getByRole("contentinfo");

    expect(
      within(footer).getByRole("img", { name: "Amir" }),
    ).toBeInTheDocument();
  });

  it("sends its call to action to the home page's booking section from any route", () => {
    render(<SiteFooter />);

    expect(
      screen.getByRole("link", { name: "Free Consultation" }),
    ).toHaveAttribute("href", "/#book-a-call");
  });

  it("ends with the signature", () => {
    render(<SiteFooter />);

    const footer = screen.getByRole("contentinfo");

    expect(footer.lastElementChild).toHaveTextContent(
      "Coded by Abdelrhman Abdelaal.",
    );
  });
});
