import Entity from "../entity.js";

export default class Fps extends Entity {
    #timeSinceLastCheckedMs = 0;
    #framesCounter = 0;

    init() {
        this._height = 30;
        this._el.style.zIndex = '999';
        this._el.style.zIndex = '1';
    }

    /**
     * @type {Entity['update']}
     */
    update(dt) {
        this.#framesCounter++;
        const now_ms = Date.now();

        if (now_ms - this.#timeSinceLastCheckedMs > 1000) {
            // @ts-ignore
            this._pos.x = this.canvas.width - this._width;
            this._pos.y = 0;
            this._el.innerText = `fps: ${this.#framesCounter.toString()}` + '\n' + `entities: ${this.entityManager.entities.length}`;
            this._el.style.background = '#FFF7';
            if (this.#framesCounter > 100) {
                this._el.style.color = 'rgb(15, 189, 15)';
            } else if (this.#framesCounter > 60) {
                this._el.style.color = 'rgb(0, 255, 0)';
            } else if (this.#framesCounter > 30) {
                this._el.style.color = '#f9fd07';
            } else {
                this._el.style.color = 'red';
            }

            this.#framesCounter = 0;
            this.#timeSinceLastCheckedMs = now_ms;
        }

        this._width = this._el.innerText.length * 6;
    }
}
