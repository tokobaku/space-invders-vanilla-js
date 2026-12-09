import Vector from "./vector.js";

/**
 * Checks whether two axis-aligned bounding boxes intersect.
 *
 * @param {Vector} pos1
 * @param {number} w1
 * @param {number} h1
 * @param {Vector} pos2
 * @param {number} w2
 * @param {number} h2
 * @returns {boolean}
 */
export function aabb(pos1, w1, h1, pos2, w2, h2) {
    return (
        pos1.x < pos2.x + w2 &&
        pos1.x + w1 > pos2.x &&
        pos1.y < pos2.y + h2 &&
        pos1.y + h1 > pos2.y
    );
}

/**
 * @param {number} min
 * @param {number} max
 * @param {number} value
 */
export function clamp(min, max, value) {
    return Math.min(max, Math.max(min, value));
}
