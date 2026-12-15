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
const RESTING = 2;
const COUNT = projects.length;
const COPIES = 3;
const TRACK = COPIES * COUNT * (SLIDE + GAP) - GAP;

function home(project: number) {
  return COUNT + project;
}

function centred(index: number) {
  return index * (SLIDE + GAP) + SLIDE / 2 - VIEWPORT / 2;
}

function renderCarousel() {
  let scrollLeft = 0;
  const scrollTo = vi.spyOn(Element.prototype, "scrollTo");
  vi.spyOn(Element.prototype, "scrollLeft", "get").mockImplementation(
    () => scrollLeft,
  );
  vi.spyOn(Element.prototype, "clientWidth", "get").mockReturnValue(VIEWPORT);
  vi.spyOn(Element.prototype, "scrollWidth", "get").mockReturnValue(TRACK);
  vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockReturnValue(SLIDE);
  vi.spyOn(HTMLElement.prototype, "offsetLeft", "get").mockImplementation(
    function (this: HTMLElement) {
      const siblings = Array.from(this.parentElement?.children ?? []);
      return siblings.indexOf(this) * (SLIDE + GAP);
    },
  );

  render(<WorkCarousel projects={projects} initialIndex={RESTING} />);
  const list = screen.getByRole("list", { name: "Projects" });

  return {
    list,
    scrollTo,
    restOn(index: number) {
      scrollLeft = centred(index);
    },
    passThrough(left: number) {
      scrollLeft = left;
    },
    settle() {
      fireEvent(list, new Event("scrollend"));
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
  return `Project ${index + 1} of ${COUNT}: ${projects[index].alt}`;
}

afterEach(() => {
  vi.useRealTimers();
});

describe("WorkCarousel", () => {
  it("lists every project once to assistive tech, described, in order", () => {
    const { list } = renderCarousel();

    expect(
      within(list)
        .getAllByRole("img")
        .map((image) => image.getAttribute("alt")),
    ).toEqual(projects.map(({ alt }) => alt));
  });

  it("repeats the projects on both sides, hidden from assistive tech, so the track never ends", () => {
    const { list } = renderCarousel();
    const slides = Array.from(list.children);

    expect(slides).toHaveLength(COPIES * COUNT);
    expect(
      slides.map((slide) => slide.getAttribute("aria-hidden") === "true"),
    ).toEqual(
      slides.map((_, index) => index < home(0) || index >= home(COUNT)),
    );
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

  it("opens centred on the resting project's original without animating there", () => {
    const { scrollTo } = renderCarousel();

    expect(scrollTo).toHaveBeenCalledWith({
      left: centred(home(RESTING)),
      behavior: "instant",
    });
  });

  it("centres the next project", () => {
    const carousel = renderCarousel();
    carousel.restOn(home(RESTING));

    next();

    expect(carousel.lastScrollLeft()).toEqual({
      left: centred(home(RESTING + 1)),
    });
  });

  it("steps from the first project onto the copy of the last beside it, instead of rewinding", () => {
    const carousel = renderCarousel();
    carousel.restOn(home(0));

    previous();

    expect(carousel.lastScrollLeft()).toEqual({
      left: centred(home(0) - 1),
    });
  });

  it("steps from the last project onto the copy of the first beside it", () => {
    const carousel = renderCarousel();
    carousel.restOn(home(COUNT - 1));

    next();

    expect(carousel.lastScrollLeft()).toEqual({
      left: centred(home(COUNT)),
    });
  });

  it("jumps from a copy to its original, unseen, once scrolling settles", () => {
    const carousel = renderCarousel();
    carousel.restOn(home(COUNT));

    carousel.settle();

    expect(carousel.lastScrollLeft()).toEqual({
      left: centred(home(0)),
      behavior: "instant",
    });
    expect(screen.getByText(announcement(0))).toBeInTheDocument();
  });

  it("stays put once it settles on an original", () => {
    const carousel = renderCarousel();
    carousel.restOn(home(RESTING + 1));
    const calls = carousel.scrollTo.mock.calls.length;

    carousel.settle();

    expect(carousel.scrollTo).toHaveBeenCalledTimes(calls);
  });

  it("counts rapid clicks from the project already on its way", () => {
    const carousel = renderCarousel();
    carousel.restOn(home(RESTING));

    next();
    next();

    expect(carousel.lastScrollLeft()).toEqual({
      left: centred(home(RESTING + 2)),
    });
  });

  it("holds at the end of the track when clicks outrun the scroll", () => {
    const carousel = renderCarousel();
    carousel.restOn(home(RESTING));

    for (let click = 0; click < COPIES * COUNT; click++) next();

    expect(carousel.lastScrollLeft()).toEqual({ left: TRACK - VIEWPORT });
  });

  it("forgets the pending project once a scroll settles somewhere else", () => {
    const carousel = renderCarousel();
    carousel.restOn(home(RESTING));

    next();
    carousel.restOn(home(0));
    carousel.settle();
    next();

    expect(carousel.lastScrollLeft()).toEqual({ left: centred(home(1)) });
  });

  it("ignores a scrollend that lands before the requested scroll has moved", () => {
    const carousel = renderCarousel();
    carousel.restOn(home(RESTING));

    next();
    carousel.settle();
    next();

    expect(carousel.lastScrollLeft()).toEqual({
      left: centred(home(RESTING + 2)),
    });
  });

  it("ignores a scrollend that lands while the requested scroll is still moving", () => {
    const carousel = renderCarousel();
    carousel.restOn(home(COUNT - 1));
    const calls = carousel.scrollTo.mock.calls.length;

    next();
    carousel.passThrough(centred(home(COUNT - 1)) + SLIDE / 2);
    carousel.settle();

    expect(carousel.scrollTo).toHaveBeenCalledTimes(calls + 1);
    expect(screen.queryByText(/^Project \d of/)).not.toBeInTheDocument();
  });

  it("announces a project once scrolling settles on it, and nothing at load", () => {
    vi.useFakeTimers();
    const carousel = renderCarousel();
    carousel.restOn(home(RESTING));
    carousel.settle();

    expect(screen.queryByText(/^Project \d of/)).not.toBeInTheDocument();

    carousel.restOn(home(RESTING + 1));
    fireEvent.scroll(carousel.list);
    act(() => {
      vi.runAllTimers();
    });

    expect(screen.queryByText(/^Project \d of/)).not.toBeInTheDocument();

    carousel.settle();

    expect(screen.getByText(announcement(RESTING + 1))).toHaveAttribute(
      "aria-live",
      "polite",
    );
  });

  it("settles on a scroll pause where scrollend is missing", () => {
    hideScrollEnd();
    vi.useFakeTimers();
    const carousel = renderCarousel();

    carousel.restOn(home(RESTING + 1));
    fireEvent.scroll(carousel.list);
    vi.advanceTimersByTime(99);

    expect(screen.queryByText(/^Project \d of/)).not.toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(1);
    });

    expect(screen.getByText(announcement(RESTING + 1))).toBeInTheDocument();
  });
});
