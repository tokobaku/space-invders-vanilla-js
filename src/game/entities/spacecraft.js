import AssetManager from '../asset-manager.js';
import Entity from '../entity.js';
import { aabb, clamp } from '../math/collisions.js';
import Vector from '../math/vector.js';
import Bullet from './bullet.js';
import Enemy from './enemy.js';
import Live from './live.js';
import ScoreCounter from './score-counter.js';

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
     * @type {Number} - keeps track of how many lives a player has
     */
    #lives = 3;

    /**
     * @type {Live[]}
     */
    #liveEntities = [];

    /**
     * @type {ScoreCounter?}
     */
    #scoreCounter = null;

    /**
     * @type {?HTMLAudioElement}
     */
    #bulletAudio = null;

    /**
     * @type {number}
     */
    #score = 0;

    /**
     * @type {null|((score: Number) => void)}
     */
    #onGameOver = null;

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

    /**
     * @param {(score: Number) => void} onGameOver
     */
    init(onGameOver) {
        this.#onGameOver = onGameOver;
        this.#bulletAudio = new Audio(AssetManager.bulletSound ?? '');
        this._width = 100;
        this._height = 100;
        this._pos = new Vector(this.canvas.width / 2 - this._width / 2, this.canvas.height - this._height - 50);
        this._el.style.zIndex = '1';
        this._el.style.backgroundImage = `url(${AssetManager.spacecraftSprite})`;
        this._el.style.backgroundSize = 'contain';
        this._el.style.backgroundRepeat = 'no-repeat';
        this._el.style.backgroundPosition = 'center';

        for (let i = 0; i < this.#lives; i++) {
            const entity = this.entityManager.createEntity(Live, null, new Vector(10 + i * 20 + i * 8, 10));
            this.entityManager.spawn(entity);
            this.#liveEntities.push(entity);
        }

        this.#scoreCounter = this.entityManager.createEntity(ScoreCounter);
        this.entityManager.spawn(this.#scoreCounter);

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
        const velocity = new Vector();

        if (this.#pressedKeys.has('ArrowLeft')) {
            velocity.x -= 500 * dt;
        }

        if (this.#pressedKeys.has('ArrowRight')) {
            velocity.x += 500 * dt;
        }

        if (this.#pressedKeys.has('ArrowUp')) {
            velocity.y -= 500 * dt;
        }

        if (this.#pressedKeys.has('ArrowDown')) {
            velocity.y += 500 * dt;
        }

        this._pos = this._pos.add(velocity);
        this._el.style.transform = `skew(0, ${Math.sign(velocity.x) * 10}deg)`;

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
                this.#bulletAudio?.play();
                // @ts-ignore
                const b = this.entityManager.createEntity(Bullet,  null, new Vector(turretFov - (turretFov / 2 + bulletAngle * i), -1000), this.#increaseScore.bind(this));
                b._pos = this._pos.add(new Vector((this._width - b._width) / 2, -10));
                this.entityManager.spawn(b);
                this.#lastFireMs = ms_now;
            }
        }

        this.entityManager.entities.filter(e => e instanceof Enemy && e.isAlive).forEach(enemy => {
            if (aabb(this._pos, this._width, this._height, enemy._pos, enemy._width, enemy._height)) {
                // @ts-ignore
                enemy.kill();
                (new Audio(AssetManager.explosionSound ?? '')).play();
                this.deductLife();
            }
        });

        this.#poewrupsActivatedOnMs = this.#poewrupsActivatedOnMs.filter(ms => ms + 1000 * 30 > ms_now);
    }

    deductLife() {
        if (this.#lives === 1) {
            if (this.#onGameOver) {
                this.#onGameOver(this.#score);
            }
        }

        this.#lives--;

        let activatedCount = 0;
        this.#liveEntities.forEach((le) => {
            le.setActive(activatedCount <= this.#lives);
            activatedCount++;
        });
    }

    powerup() {
        this.#poewrupsActivatedOnMs.push(Date.now());
    }

    #increaseScore() {
        this.#score++;
        this.#scoreCounter?.updateCounter(this.#score);
    }
}
