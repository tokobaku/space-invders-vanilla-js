import Entity from "../entity.js";
import { aabb } from "../math/collisions.js";
import Vector from "../math/vector.js";
import SpaceCraft from "./spacecraft.js";

export default class Powerup extends Entity
{
    init() {
        this._pos = new Vector(Math.random() * this.canvas.width, -40);
        this._el.style.background = 'green';
        this._width = 40;
        this._height = 40;
    }

    /**
     * @type {Entity['update']} dt
     */
    update(dt) {
        this._pos.y += 200 * dt;

        const spacecraft = this.entityManager.entities.find(e => e instanceof SpaceCraft);

        if (spacecraft) {
            console.log(spacecraft);
            if (aabb(spacecraft._pos, spacecraft._width, spacecraft._height, this._pos, this._width, this._height)) {
                this._destroy();
                spacecraft.powerup();
            }
        }
    }
}
