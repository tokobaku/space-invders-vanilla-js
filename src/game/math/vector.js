export default class Vector
{
    /**
     * @type {Number}
     */
    x = 0;

    /**
     * @type {Number}
     */
    y = 0;

    /**
     * @param {Number} x
     * @param {Number} y
     */
    constructor(x = 0, y = 0) {
        this.x = x;
        this.y = y;
    }

    /**
     * @param {Vector} other
     * @returns {Vector}
     */
    add(other) {
        return new Vector(this.x + other.x, this.y + other.y);
    }

    /**
     * @param {number} scalar
     * @returns {Vector}
     */
    times(scalar) {
        return new Vector(this.x * scalar, this.y * scalar);
    }
}