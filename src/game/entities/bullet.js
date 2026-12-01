import Canvas from "../canvas.js";
import Entity from "../entity.js";
import EntityManager from "../entity-manager.js";
import Vector from "../math/vector.js";
import { aabb } from "../math/collisions.js";

export default class Bullet extends Entity
{
    /**
     * @type {Vector}
     */
    velocity = new Vector();

    /**
     * @param {Canvas} canvas
     * @param {EntityManager} entityManager
     * @param {?string} id
     */
    constructor(
        canvas,
        entityManager,
        tag = '',
        id = null,
    ) {
        super(canvas, entityManager, tag, id);
    }

    /**
     * @param {Vector} velocity
     */
    init(velocity) {
        this.velocity = velocity;
        this._el.style.background = 'yellow';
        this._width = 30;
        this._height = 30;
    }

    /**
     * @type {Entity['update']}
     */
    update(dt) {
        this._pos = this._pos.add(this.velocity.times(dt));

        if (this._pos.y < 0) {
            this._destroy();
        }

        this.entityManager.entities.filter(e => e.tag === 'enemy' && aabb(this._pos, this._width, this._height, e._pos, e._width, e._height))
            .forEach(e => e._destroy());
    }
}
