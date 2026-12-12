/** Derive reachable page stops from real, measured card positions. */
export function sliderStops(offsets: readonly number[], pageSize: number, maxScroll: number): number[] {
  const max = Math.max(0, maxScroll);
  const step = Math.max(1, Math.floor(pageSize));
  const stops = [0];
  for (let i = step; i < offsets.length; i += step) {
    const offset = Math.min(max, Math.max(0, offsets[i] ?? 0));
    if (offset - (stops.at(-1) ?? 0) > 1) stops.push(offset);
  }
  if (max - (stops.at(-1) ?? 0) > 1) stops.push(max);
  return stops;
}

export function closestStop(stops: readonly number[], position: number): number {
  return stops.reduce((best, offset, i) => Math.abs(offset - position) < Math.abs((stops[best] ?? 0) - position) ? i : best, 0);
}

/** Native swipes may land between page stops; arrows still advance from that position. */
export function adjacentStop(stops: readonly number[], position: number, direction: -1 | 1): number | undefined {
  if (direction === 1) {
    const index = stops.findIndex(stop => stop > position + 2);
    return index < 0 ? undefined : index;
  }
  for (let i = stops.length - 1; i >= 0; i--) {
    if ((stops[i] ?? 0) < position - 2) return i;
  }
  return undefined;
}
