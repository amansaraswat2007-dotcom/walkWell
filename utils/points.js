// utils/points.js

/**
 * Calculates user points based on their step count.
 * @param {number} steps - The number of steps walked.
 * @returns {number} - Points earned (1 point per 100 steps).
 */
export function calculatePoints(steps) {
  // Protect against invalid input
  if (typeof steps !== 'number' || steps < 0) return 0;
  return Math.floor(steps / 100); // 1 point per 100 steps
}
