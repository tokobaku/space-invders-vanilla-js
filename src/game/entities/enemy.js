import Entity from "../entity.js";
import Vector from "../math/vector.js";

export default class Enemy extends Entity
{
    tag = 'enemy';

    /**
     * @type {number}
     */
    #health = 100;

    #speed = 100;

    #direction = new Vector(0, -1);

    /**
     * @param {Vector} pos
     * @param {number} health
     */
    init(pos, health) {
        this._pos = pos;
        this.#health = health;
        this.#direction = new Vector(Math.random() * 2 - 1, 1) .normalized();
        this.#speed = Math.random() * 200 + 100;

        this._el.style.background = 'red';
        this._width = 80;
        this._height = 80;
    }

    /**
     * @type {Entity['update']}
     */
    update(dt) {
        this._pos = this._pos.add(this.#direction.times(this.#speed * dt));

        if (this._pos.y > this.canvas.height - this._height - 30) {
            this.#direction = new Vector(this.#direction.x, -1);
        } else if (this._pos.y < 30) {
            this.#direction = new Vector(this.#direction.x, 1);
        }

        if (this._pos.x < 30) {
            this.#direction = new Vector(Math.random(), this.#direction.y) .normalized();
        } else if (this._pos.x > this.canvas.width - this._width - 30) {
            this.#direction = new Vector(-Math.random(), this.#direction.y) .normalized();
        }
    }
}
