"use client";

import { ArrowLeftIcon, ArrowRightIcon } from "@/components/icons";
import type { Project } from "@/data";
import { nearestIndex, wrapIndex } from "@/lib";
import { useEffect, useId, useRef, useState } from "react";

const SETTLE_DELAY = 100;
const COPIES = 3;
const HOME_COPY = 1;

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

type PendingScroll = {
  index: number;
  from: number;
};

function homeIndex(index: number, count: number) {
  return HOME_COPY * count + wrapIndex(index, count);
}

function slideCentres(list: HTMLElement) {
  return Array.from(
    list.querySelectorAll("li"),
    (slide) => slide.offsetLeft + slide.offsetWidth / 2,
  );
}

function scrollLeftFor(list: HTMLElement, index: number) {
  const centred = slideCentres(list)[index] - list.clientWidth / 2;
  return Math.min(Math.max(centred, 0), list.scrollWidth - list.clientWidth);
}

function centredIndex(list: HTMLElement) {
  return nearestIndex(
    slideCentres(list),
    list.scrollLeft + list.clientWidth / 2,
  );
}

function restsOnSlide(list: HTMLElement) {
  return (
    Math.abs(list.scrollLeft - scrollLeftFor(list, centredIndex(list))) < 1
  );
}

function isStillScrolling(list: HTMLElement, pending: PendingScroll | null) {
  if (!pending) return false;
  return list.scrollLeft === pending.from || !restsOnSlide(list);
}

export default function WorkCarousel({
  projects,
  initialIndex,
}: WorkCarouselProps) {
  const listId = useId();
  const listRef = useRef<HTMLUListElement>(null);
  const pendingRef = useRef<PendingScroll | null>(null);
  const shownRef = useRef(initialIndex);
  const settleTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [announcement, setAnnouncement] = useState("");
  const slideCount = COPIES * projects.length;

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    list.scrollTo({
      left: scrollLeftFor(list, homeIndex(initialIndex, projects.length)),
      behavior: "instant",
    });
  }, [initialIndex, projects.length]);

  function parkOnHomeCopy(list: HTMLElement, index: number) {
    const home = homeIndex(index, projects.length);
    if (home === index) return;
    list.scrollTo({
      left:
        list.scrollLeft +
        scrollLeftFor(list, home) -
        scrollLeftFor(list, index),
      behavior: "instant",
    });
  }

  function announce(project: number) {
    if (project === shownRef.current) return;
    shownRef.current = project;
    setAnnouncement(
      `Project ${project + 1} of ${projects.length}: ${projects[project].alt}`,
    );
  }

  function settle() {
    const list = listRef.current;
    if (!list || isStillScrolling(list, pendingRef.current)) return;
    pendingRef.current = null;
    const index = centredIndex(list);
    parkOnHomeCopy(list, index);
    announce(wrapIndex(index, projects.length));
  }

  function settleWithoutScrollEnd() {
    if ("onscrollend" in window) return;
    clearTimeout(settleTimer.current);
    settleTimer.current = setTimeout(settle, SETTLE_DELAY);
  }

  function go(direction: -1 | 1) {
    const list = listRef.current;
    if (!list) return;
    const to = (pendingRef.current?.index ?? centredIndex(list)) + direction;
    if (to < 0 || to >= slideCount) return;
    pendingRef.current = { index: to, from: list.scrollLeft };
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
        className="relative mt-8 flex touch-manipulation snap-x snap-mandatory scrollbar-none gap-3.75 overflow-x-auto overscroll-x-contain motion-safe:scroll-smooth md:mt-14 md:gap-7.5"
      >
        {Array.from({ length: COPIES }, (_, copy) =>
          projects.map(({ src, width, height, alt }) => (
            <li
              key={`${copy}-${src}`}
              aria-hidden={copy !== HOME_COPY || undefined}
              className="shrink-0 snap-center"
            >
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
          )),
        )}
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
