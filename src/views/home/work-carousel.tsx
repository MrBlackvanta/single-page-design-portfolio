"use client";

import { ArrowLeftIcon, ArrowRightIcon } from "@/components/icons";
import type { Project } from "@/data";
import { nearestIndex, wrapIndex } from "@/lib";
import { useEffect, useId, useRef, useState } from "react";

const SETTLE_DELAY = 100;

const arrows = [
  {
    direction: -1,
    label: "Previous project",
    Icon: ArrowLeftIcon,
    nudge:
      "group-hover/arrow:-translate-x-1 group-focus-visible/arrow:-translate-x-1",
  },
  {
    direction: 1,
    label: "Next project",
    Icon: ArrowRightIcon,
    nudge:
      "group-hover/arrow:translate-x-1 group-focus-visible/arrow:translate-x-1",
  },
] as const;

type WorkCarouselProps = {
  projects: readonly Project[];
  initialIndex: number;
};

function slideCentres(list: HTMLElement) {
  return Array.from(
    list.querySelectorAll("li"),
    (slide) => slide.offsetLeft + slide.offsetWidth / 2,
  );
}

function scrollLeftFor(list: HTMLElement, index: number) {
  return slideCentres(list)[index] - list.clientWidth / 2;
}

function centredIndex(list: HTMLElement) {
  return nearestIndex(
    slideCentres(list),
    list.scrollLeft + list.clientWidth / 2,
  );
}

export default function WorkCarousel({
  projects,
  initialIndex,
}: WorkCarouselProps) {
  const listId = useId();
  const listRef = useRef<HTMLUListElement>(null);
  const targetRef = useRef<number | null>(null);
  const shownRef = useRef(initialIndex);
  const settleTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [announcement, setAnnouncement] = useState("");

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    list.scrollTo({
      left: scrollLeftFor(list, initialIndex),
      behavior: "instant",
    });
  }, [initialIndex]);

  function settle() {
    const list = listRef.current;
    if (!list) return;
    targetRef.current = null;
    const index = centredIndex(list);
    if (index === shownRef.current) return;
    shownRef.current = index;
    setAnnouncement(
      `Project ${index + 1} of ${projects.length}: ${projects[index].alt}`,
    );
  }

  function settleWithoutScrollEnd() {
    if ("onscrollend" in window) return;
    clearTimeout(settleTimer.current);
    settleTimer.current = setTimeout(settle, SETTLE_DELAY);
  }

  function go(direction: -1 | 1) {
    const list = listRef.current;
    if (!list) return;
    const from = targetRef.current ?? centredIndex(list);
    const to = wrapIndex(from + direction, projects.length);
    targetRef.current = to;
    list.scrollTo({ left: scrollLeftFor(list, to) });
  }

  return (
    <>
      <ul
        id={listId}
        ref={listRef}
        aria-label="Projects"
        tabIndex={0}
        onScroll={settleWithoutScrollEnd}
        onScrollEnd={settle}
        className="relative mt-8 flex touch-manipulation snap-x snap-mandatory scrollbar-none gap-3.75 overflow-x-auto overscroll-x-contain px-[calc(50%-8.4375rem)] motion-safe:scroll-smooth md:mt-14 md:gap-7.5 md:px-[calc(50%-16.875rem)]"
      >
        {projects.map(({ src, width, height, alt }) => (
          <li key={src} className="shrink-0 snap-center">
            <img
              src={src}
              width={width}
              height={height}
              alt={alt}
              loading="lazy"
              decoding="async"
              className="w-67.5 rounded-panel md:w-135"
            />
          </li>
        ))}
      </ul>
      <div className="mt-8 flex justify-center gap-4 md:mt-14">
        {arrows.map(({ direction, label, Icon, nudge }) => (
          <button
            key={direction}
            type="button"
            aria-label={label}
            aria-controls={listId}
            onClick={() => go(direction)}
            className="group/arrow grid size-16 touch-manipulation place-items-center rounded-full bg-ink text-white hover:bg-violet motion-safe:transition-[background-color] motion-safe:duration-200 motion-safe:ease-out"
          >
            <Icon
              className={`motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out ${nudge}`}
            />
          </button>
        ))}
      </div>
      <p aria-live="polite" className="sr-only">
        {announcement}
      </p>
    </>
  );
}
