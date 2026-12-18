export class RendererElement
{
    /**
     * @type {string}
     */
    id;

    /**
     * @type {HTMLDivElement}
     */
    htmlElement;

    /**
     * @type {boolean}
     */
    isFree;

    /**
     * @param {string} id
     * @param {HTMLDivElement} htmlElement
     * @param {boolean} isFree
     */
    constructor(id, htmlElement, isFree) {
        this.id = id;
        this.htmlElement = htmlElement;
        this.isFree = isFree;
    }
}

export default class Renderer
{
    /**
     * @type {Array<RendererElement>}
     */
    #elements = [];

    /**
     * @type {HTMLDivElement}
     */
    #rootEl;

    /**
     * @param {HTMLDivElement} rootEl
     */
    constructor(rootEl) {
        this.#rootEl = rootEl;
    }

    requestElement() {
        const el = this.#elements.find(e => e.isFree);

        if (el) {
            el.isFree = false;
            el.htmlElement.style.display = 'block';
            return el;
        }

        const new_el = this.#createElement();

        new_el.isFree = false;
        this.#elements.push(new_el);

        return new_el;
    }

    /**
     * @returns {RendererElement}
     */
    #createElement() {
        const el = document.createElement('div');
        this.#rootEl.appendChild(el);

        return new RendererElement(Math.random().toString() + Math.random().toString(), el, true);
    }

    /**
     * @param {string} id
     */
    freeElement(id) {
        const el = this.#elements.find(e => id === e.id);

        if (!el) return;

        el.isFree = true;
        el.htmlElement.style.display = 'none';
    }

    clear() {
        this.#rootEl.innerHTML = '';
        this.#elements = [];
    }
}
