import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vite-plus/test";
import BookACall from "./book-a-call";

describe("BookACall", () => {
  it("is the region every Free Consultation link jumps to", () => {
    render(<BookACall />);

    expect(
      screen.getByRole("region", { name: "Book a call with me" }),
    ).toHaveAttribute("id", "book-a-call");
  });

  it("opens an email, and says so to screen readers", () => {
    render(<BookACall />);

    expect(
      screen.getByRole("link", { name: /^Free Consultation\s*by email$/ }),
    ).toHaveAttribute("href", "mailto:amir@example.com");
  });
});
