import Entity from "../entity.js";
import Vector from "../math/vector.js";

export default class Enemy extends Entity
{
    static TAG = 'enemy';

    tag = Enemy.TAG;

    /**
     * @type {number}
     */
    #health = 100;

    #speed = 100;

    #direction = new Vector(0, -1);

    #timeSinceDirectionChangeMs = 0;

    #isAlive = true;

    #killedAtMs = 0;

    /**
     * @returns {boolean}
     */
    get isAlive() {
        return this.#isAlive;
    }

    /**
     * @param {Vector} pos
     * @param {number} health
     */
    init(pos, health) {
        this._pos = pos;
        this.#health = health;
        this.#direction = new Vector(Math.random() * 2 - 1, 1) .normalized();
        this.#speed = Math.random() * 200 + 100;

        this._width = 150;
        this._height = 86;
        this._el.style.transform = '';
        this._el.style.zIndex = '1';
        this._el.style.background = '#fff0';
        this._el.style.background = 'url(/assets/enemy.png)';
        this._el.style.backgroundSize = 'contain';
        this._el.style.backgroundRepeat = 'no-repeat';
        this._el.style.backgroundPosition = 'center';
    }

    /**
     * @type {Entity['update']}
     */
    update(dt) {
        this._pos = this._pos.add(this.#direction.times(this.#speed * dt));
        const now_ms = Date.now();

        if (this.#isAlive) {
            if (this._pos.y > this.canvas.height - this._height - 40) {
                this.#direction = new Vector(this.#direction.x, -1);
            } else if (this._pos.y < 30) {
                this.#direction = new Vector(this.#direction.x, 1);
            }

            if (this._pos.x < 30) {
                this.#direction = new Vector(Math.random(), this.#direction.y) .normalized();
            } else if (this._pos.x > this.canvas.width - this._width - 30) {
                this.#direction = new Vector(-Math.random(), this.#direction.y) .normalized();
            }

            if (now_ms - this.#timeSinceDirectionChangeMs > 3000) {
                this.#direction = new Vector(Math.random() * 2 - 1, Math.random() * 2 - 1) .normalized();
                this.#timeSinceDirectionChangeMs = now_ms;
                this.#speed = Math.random() * 200 + 100;
            }
        } else {
            this._width -= 20 * dt;
            this._height -= 20 * dt;
            this._el.style.transform = `rotate(${(Date.now() - this.#killedAtMs) * 0.6 * Math.sign(this.#direction.x)}deg)`;

            if (now_ms - this.#killedAtMs > 1000) {
                this._el.style.transform = '';
                this._destroy();
            }
        }
    }

    kill() {
        this.#isAlive = false;

        const xSign = this._pos.x > this.canvas.width / 2 ? 1 : -1;

        this.#direction = new Vector(xSign * (0.5 + Math.random() / 2), -Math.random()) .normalized();

        this.#killedAtMs = Date.now();

        this._width -= 10;
        this._height -= 10;

        this.#speed = 800;
    }
}
