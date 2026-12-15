export function wrapIndex(index: number, count: number) {
  return ((index % count) + count) % count;
}

export function nearestIndex(positions: readonly number[], point: number) {
  let nearest = -1;
  let shortest = Infinity;
  positions.forEach((position, index) => {
    const distance = Math.abs(position - point);
    if (distance < shortest) {
      nearest = index;
      shortest = distance;
    }
  });
  return nearest;
}
