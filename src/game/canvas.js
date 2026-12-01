export default class Canvas
{
    /**
     * @type {HTMLElement}
     */
    #el;

    /**
     * @param {HTMLElement} el
     */
    constructor(el) {
        this.#el = el;
    }

    get width() {
        return this.#el.clientWidth;
    }

    get height() {
        return this.#el.clientHeight;
    }
}
