export default class Vector
{
    /**
     * @type {number}
     */
    x = 0;

    /**
     * @type {number}
     */
    y = 0;

    /**
     * @param {number} x
     * @param {number} y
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

    /**
     * @returns {number}
     */
    length() {
        return Math.sqrt(this.x * this.x + this.y * this.y);
    }

    normalized() {
        const len = this.length();
        return new Vector(this.x / len, this.y / len);
    }
}
