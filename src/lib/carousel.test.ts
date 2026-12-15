import { describe, expect, it } from "vite-plus/test";
import { nearestIndex, wrapIndex } from "./carousel";

describe("wrapIndex", () => {
  it.each([
    { index: 0, count: 5, wrapped: 0 },
    { index: 4, count: 5, wrapped: 4 },
    { index: 5, count: 5, wrapped: 0 },
    { index: -1, count: 5, wrapped: 4 },
    { index: -6, count: 5, wrapped: 4 },
    { index: 12, count: 5, wrapped: 2 },
    { index: -1, count: 1, wrapped: 0 },
  ])(
    "wraps $index into $count slots as $wrapped",
    ({ index, count, wrapped }) => {
      expect(wrapIndex(index, count)).toBe(wrapped);
    },
  );
});

describe("nearestIndex", () => {
  const centres = [100, 300, 500];

  it.each([
    { point: 300, nearest: 1 },
    { point: 380, nearest: 1 },
    { point: 420, nearest: 2 },
    { point: 200, nearest: 0 },
    { point: -50, nearest: 0 },
    { point: 9000, nearest: 2 },
  ])("finds $nearest nearest to $point", ({ point, nearest }) => {
    expect(nearestIndex(centres, point)).toBe(nearest);
  });

  it("returns -1 when there is nothing to choose", () => {
    expect(nearestIndex([], 0)).toBe(-1);
  });
});
