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
