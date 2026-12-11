/**
 * Shortest-path circular angular interpolation between two angles in radians.
 * Ensures smooth wrap-around across the -PI / +PI boundary without snapping.
 */
export function lerpAngle(current: number, target: number, factor: number): number {
  let diff = target - current;
  while (diff > Math.PI) diff -= Math.PI * 2;
  while (diff < -Math.PI) diff += Math.PI * 2;
  return current + diff * factor;
}

/**
 * Shortest angular distance in radians between two angles in [-PI, PI].
 */
export function angleDistance(a: number, b: number): number {
  let diff = b - a;
  while (diff > Math.PI) diff -= Math.PI * 2;
  while (diff < -Math.PI) diff += Math.PI * 2;
  return Math.abs(diff);
}
