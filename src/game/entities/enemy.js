import Canvas from "../canvas.js";
import EntityManager from "../entity-manager.js";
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

    /**
     * @param {Canvas} canvas
     * @param {EntityManager} entityManager
     * @package {string} tag
     * @param {?string} id
     */
    constructor(
        canvas,
        entityManager,
        tag = '',
        id = null,
    ) {
        super(canvas, entityManager, tag, id);

        this._el.style.background = 'red';

        this._width = 80;
        this._height = 80;
    }

    /**
     * @param {Vector} pos
     * @param {number} health
     */
    init(pos, health) {
        this._pos = pos;
        this.#health = health;
    }

    /**
     * @type {Entity['update']}
     */
    update(dt) {
        this._pos = this._pos.add((new Vector(0, this.#speed)).times(dt));

        if (this._pos.y > this._canvas.height) {
            this._destroy();
        }
    }
}
