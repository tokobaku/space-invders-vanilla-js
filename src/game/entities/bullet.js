import Entity from "../entity.js";
import Vector from "../math/vector.js";
import { aabb } from "../math/collisions.js";
import Enemy from "./enemy.js";
import AssetManager from "../asset-manager.js";

export default class Bullet extends Entity
{
    /**
     * @type {Vector}
     */
    #velocity = new Vector();

    /**
     * @type {null|(() => void)}
     */
    #onKill = null;

    /**
     * @param {Vector} velocity
     * @param {() => {}} onKill
     */
    init(velocity, onKill) {
        this.#velocity = velocity;
        this.#onKill = onKill;
        this._width = 20;
        this._height = 20;
        this._el.style.zIndex = '1';
        this._el.style.borderRadius = '50%';
        Object.assign(this._el.style, {
            background: 'yellow',
            borderRadius: '40%',
        });
    }

    /**
     * @type {Entity['update']}
     */
    update(dt) {
        // @ts-ignore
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
                (new Audio(AssetManager.laserHitSound)).play();
                console.log('test');
                e.kill();
                destroyed = true;

                if (this.#onKill) {
                    this.#onKill();
                }
            });

        if (destroyed) {
            this._destroy();
        }
    }

    _destroy() {
        Object.assign(this._el.style, {
            background: 'none',
            border: 'none',
            borderRadius: '0',
            boxShadow: 'none',
        });

        super._destroy();
    }
}
