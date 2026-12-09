import Entity from "../entity.js";
import Vector from "../math/vector.js";

export default class Star extends Entity {
    init() {
        const size = Math.max(Math.random() * Math.random() * 20, 2);
        this._width = size;
        this._height = size;

        this._pos = new Vector(
            this.canvas.width * Math.random(),
            this.canvas.height * Math.random() * 1.5 - this.canvas.height * 0.5,
        );

        Object.assign(this._el.style, {
            borderRadius: '50%',
            background: 'white',
        });
        this._width = Math.random() * Math.random() * 5;
        this._height = Math.random() * Math.random() * 5;
    }

    /**
     * @type {Entity['update']}
     */
    update(dt) {
        this._pos.y += 40 * this._width * dt;

        if (this._pos.y > this.canvas.height + this._height * 2) {
            this._pos.y = -2 * this._height - Math.random() * 50;
            this._pos.x = Math.random() * this.canvas.width;
        }
    }
}
