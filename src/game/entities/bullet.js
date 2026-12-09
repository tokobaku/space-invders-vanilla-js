import Entity from "../entity.js";
import Vector from "../math/vector.js";
import { aabb } from "../math/collisions.js";
import Enemy from "./enemy.js";

export default class Bullet extends Entity
{
    /**
     * @type {Vector}
     */
    #velocity = new Vector();

    /**
     * @param {Vector} velocity
     */
    init(velocity) {
        this.#velocity = velocity;
        this._el.style.background = 'yellow';
        this._width = 20;
        this._height = 20;
        this._el.style.zIndex = '1';
    }

    /**
     * @type {Entity['update']}
     */
    update(dt) {
        this._pos = this._pos.add(this.#velocity.times(dt));

        if (this._pos.y < 0) {
            this._destroy();
        }

        let destroyed = false;

        this.entityManager.entities.filter(/** @return {e is Enemy} */e => (
            e instanceof Enemy
            && e.isAlive
            && aabb(this._pos, this._width, this._height, e._pos, e._width, e._height)
        ))
            .forEach(e => {
                e.kill();
                destroyed = true;
            });

        if (destroyed) {
            this._destroy();
        }
    }
}
