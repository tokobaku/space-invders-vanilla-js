import Entity from "../entity.js";
import Vector from "../math/vector.js";

export default class ScoreCounter extends Entity
{
    init() {
        this._width = 50;
        this._height = 50;
        this._pos = new Vector(this.canvas.width / 2 - this._width / 2, this._height + 10);
        this._el.style.fontSize = '24px';
        this._el.style.color = 'white';
        this._el.style.fontWeight = 'bold';
        this._el.style.zIndex = '999';
    }

    /**
     * @param {Number} score
     */
    updateCounter(score) {
        this._el.innerText = score.toString();
    }
}
