import Entity from '../entity.js';
import { clamp } from '../math/collisions.js';
import Vector from '../math/vector.js';
import Bullet from './bullet.js';

export default class SpaceCraft extends Entity
{
    static #trackedKeys = ['ArrowLeft', 'ArrowRight', 'Space', 'ArrowUp', 'ArrowDown'];
    /**
     * keeps track of when the last bullet was fired in ms
     * @type {number}
     */
    #lastFireMs = 0;

    /**
     * time between bullet fires in ms
     * @type {number}
     */
    #cooldownMs = 100;

    /**
     * @type {Set<string>}
     */
    #pressedKeys = new Set();

    /**
     * @type {number[]} - keeps track of active poewerups
     */
    #poewrupsActivatedOnMs = [];

    /**
     * @param {KeyboardEvent} e
     */
    #onKeydown(e) {
        if (SpaceCraft.#trackedKeys.includes(e.code)) {
            this.#pressedKeys.add(e.code);
        }
    }

    /**
     * @param {KeyboardEvent} e
     */
    #onKeyup(e) {
        this.#pressedKeys.delete(e.code);

        if (e.code === 'Escape') {
            this.entityManager.togglePause();
        }
    }

    init() {
        this._el.style.background = 'red';

        this._width = 100;
        this._height = 100;
        this._pos = new Vector(this.canvas.width / 2 - this._width / 2, this.canvas.height - this._height - 50);
        this._el.style.zIndex = '1';

        window.addEventListener('keydown', this.#onKeydown.bind(this));
        window.addEventListener('keyup', this.#onKeyup.bind(this));
    }

    _destroy() {
        window.removeEventListener('keydown', this.#onKeydown);
        window.removeEventListener('keyup', this.#onKeyup);
        super._destroy();
    }

    /**
     * @inheritdoc
     * @type {Entity['update']}
     */
    update(dt) {
        if (this.#pressedKeys.has('ArrowLeft')) {
            this._pos.x -= 500 * dt;
        }

        if (this.#pressedKeys.has('ArrowRight')) {
            this._pos.x += 500 * dt;
        }

        if (this.#pressedKeys.has('ArrowUp')) {
            this._pos.y -= 500 * dt;
        }

        if (this.#pressedKeys.has('ArrowDown')) {
            this._pos.y += 500 * dt;
        }

        if (this._pos.x >= this.canvas.width - this._width) {
            this._pos.x = this.canvas.width - this._width;
        } else if (this._pos.x <= 0) {
            this._pos.x = 0;
        }

        this._pos.x = clamp(0, this.canvas.width - this._width, this._pos.x);
        this._pos.y = clamp(0, this.canvas.height - this._height, this._pos.y);

        const ms_now = Date.now();

        if (this.#pressedKeys.has('Space') && ms_now - this.#lastFireMs >= this.#cooldownMs) {
            const power = this.#poewrupsActivatedOnMs.length + 1;
            const turretFov = 500;

            const bulletAngle = turretFov / (power + 1);

            for (let i = 1; i <= power; i++) {
                const b = this.entityManager.createEntity(Bullet,  null, new Vector(turretFov - (turretFov / 2 + bulletAngle * i), -1000));
                b._pos = this._pos.add(new Vector((this._width - b._width) / 2, -10));
                this.entityManager.spawn(b);
                this.#lastFireMs = ms_now;
            }
        }

        this.#poewrupsActivatedOnMs = this.#poewrupsActivatedOnMs.filter(ms => ms + 1000 * 30 > ms_now);
    }

    powerup() {
        this.#poewrupsActivatedOnMs.push(Date.now());
    }
}
