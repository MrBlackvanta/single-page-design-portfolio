import { projects } from "@/data";
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import {
  afterEach,
  describe,
  expect,
  it,
  onTestFinished,
  vi,
} from "vite-plus/test";
import WorkCarousel from "./work-carousel";

const VIEWPORT = 1440;
const SLIDE = 540;
const GAP = 30;
const PADDING = VIEWPORT / 2 - SLIDE / 2;
const RESTING = 2;

function leftOf(index: number) {
  return index * (SLIDE + GAP);
}

function renderCarousel() {
  let scrollLeft = 0;
  const scrollTo = vi.spyOn(Element.prototype, "scrollTo");
  vi.spyOn(Element.prototype, "scrollLeft", "get").mockImplementation(
    () => scrollLeft,
  );
  vi.spyOn(Element.prototype, "clientWidth", "get").mockReturnValue(VIEWPORT);
  vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockReturnValue(SLIDE);
  vi.spyOn(HTMLElement.prototype, "offsetLeft", "get").mockImplementation(
    function (this: HTMLElement) {
      const siblings = Array.from(this.parentElement?.children ?? []);
      return PADDING + leftOf(siblings.indexOf(this));
    },
  );

  render(<WorkCarousel projects={projects} initialIndex={RESTING} />);
  const list = screen.getByRole("list", { name: "Projects" });

  return {
    list,
    scrollTo,
    restOn(index: number) {
      scrollLeft = leftOf(index);
    },
    lastScrollLeft() {
      return scrollTo.mock.lastCall?.[0];
    },
  };
}

function hideScrollEnd() {
  let owner: object | null = window;
  while (owner && !Object.hasOwn(owner, "onscrollend")) {
    owner = Object.getPrototypeOf(owner);
  }
  if (!owner) throw new Error("onscrollend is already missing");
  const descriptor = Object.getOwnPropertyDescriptor(owner, "onscrollend");
  Reflect.deleteProperty(owner, "onscrollend");
  onTestFinished(() => {
    if (owner && descriptor) {
      Object.defineProperty(owner, "onscrollend", descriptor);
    }
  });
}

function next() {
  fireEvent.click(screen.getByRole("button", { name: "Next project" }));
}

function previous() {
  fireEvent.click(screen.getByRole("button", { name: "Previous project" }));
}

function announcement(index: number) {
  return `Project ${index + 1} of ${projects.length}: ${projects[index].alt}`;
}

afterEach(() => {
  vi.useRealTimers();
});

describe("WorkCarousel", () => {
  it("lists every project, described, in order", () => {
    const { list } = renderCarousel();

    expect(
      within(list)
        .getAllByRole("img")
        .map((image) => image.getAttribute("alt")),
    ).toEqual(projects.map(({ alt }) => alt));
  });

  it("lets the keyboard reach the track, so arrow keys scroll it in every browser", () => {
    const { list } = renderCarousel();

    expect(list).toHaveAttribute("tabindex", "0");
  });

  it("points both arrows at the list they scroll", () => {
    const { list } = renderCarousel();

    for (const name of ["Previous project", "Next project"]) {
      expect(screen.getByRole("button", { name })).toHaveAttribute(
        "aria-controls",
        list.id,
      );
    }
  });

  it("opens centred on the resting project without animating there", () => {
    const { scrollTo } = renderCarousel();

    expect(scrollTo).toHaveBeenCalledWith({
      left: leftOf(RESTING),
      behavior: "instant",
    });
  });

  it("centres the next project", () => {
    const carousel = renderCarousel();
    carousel.restOn(RESTING);

    next();

    expect(carousel.lastScrollLeft()).toEqual({ left: leftOf(RESTING + 1) });
  });

  it("wraps from the first project back to the last", () => {
    const carousel = renderCarousel();
    carousel.restOn(0);

    previous();

    expect(carousel.lastScrollLeft()).toEqual({
      left: leftOf(projects.length - 1),
    });
  });

  it("wraps from the last project round to the first", () => {
    const carousel = renderCarousel();
    carousel.restOn(projects.length - 1);

    next();

    expect(carousel.lastScrollLeft()).toEqual({ left: leftOf(0) });
  });

  it("counts rapid clicks from the project already on its way", () => {
    const carousel = renderCarousel();
    carousel.restOn(RESTING);

    next();
    next();

    expect(carousel.lastScrollLeft()).toEqual({ left: leftOf(RESTING + 2) });
  });

  it("forgets the pending project once a scroll settles somewhere else", () => {
    const carousel = renderCarousel();
    carousel.restOn(RESTING);

    next();
    carousel.restOn(0);
    fireEvent(carousel.list, new Event("scrollend"));
    next();

    expect(carousel.lastScrollLeft()).toEqual({ left: leftOf(1) });
  });

  it("announces a project once scrolling settles on it, and nothing at load", () => {
    vi.useFakeTimers();
    const carousel = renderCarousel();
    carousel.restOn(RESTING);
    fireEvent(carousel.list, new Event("scrollend"));

    expect(screen.queryByText(/^Project \d of/)).not.toBeInTheDocument();

    carousel.restOn(RESTING + 1);
    fireEvent.scroll(carousel.list);
    act(() => {
      vi.runAllTimers();
    });

    expect(screen.queryByText(/^Project \d of/)).not.toBeInTheDocument();

    fireEvent(carousel.list, new Event("scrollend"));

    expect(screen.getByText(announcement(RESTING + 1))).toHaveAttribute(
      "aria-live",
      "polite",
    );
  });

  it("settles on a scroll pause where scrollend is missing", () => {
    hideScrollEnd();
    vi.useFakeTimers();
    const carousel = renderCarousel();

    carousel.restOn(RESTING + 1);
    fireEvent.scroll(carousel.list);
    vi.advanceTimersByTime(99);

    expect(screen.queryByText(/^Project \d of/)).not.toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(1);
    });

    expect(screen.getByText(announcement(RESTING + 1))).toBeInTheDocument();
  });
});
