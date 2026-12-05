import Canvas from './canvas.js';
import EntityManager from './entity-manager.js';
import Vector from './math/vector.js';
import { RendererElement } from './renderer.js';

export default class Entity
{
    /**
     * @type {string}
     */
    tag = '';

    /**
     * @type {Vector}
     */
    _pos = new Vector();

    /**
     * @type {number}
     */
    _width = 0;

    /**
     * @type {number}
     */
    _height = 0;

    /**
     * @type {Canvas}
     */
    #canvas;

    /**
     * @type {boolean}
     */
    #shouldDestroy = false;

    /**
     * @type {HTMLDivElement}
     */
    _el;

    /**
     * @type {EntityManager}
     */
    #entityManager;

    /**
     * @type {RendererElement}
     */
    #rendererElement;

    /**
     * @type string
     */
    #id;

    get shouldDestroy() {
        return this.#shouldDestroy;
    }

    get id() {
        return this.#id;
    }

    get entityManager() {
        return this.#entityManager;
    }

    /**
     * @returns {Canvas}
     */
    get canvas() {
        return this.#canvas;
    }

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
        this.#canvas = canvas;
        this.#entityManager = entityManager;
        this.#id = id ?? Math.random().toString() + Math.random().toString();
        this.tag = tag;
        // todo: drop _el in favor of renderer element?
        this.#rendererElement = this.#entityManager._renderer.requestElement();
        this._el = this.#rendererElement.htmlElement;
        this._el.style.position = 'absolute';
    }

    /**
     * @param  {...any} args
     */
    init(...args) {}

    /**
     * @returns {?HTMLElement}
     */
    getElement() {
        return this._el;
    }

    /**
     * @param {number} dt time since last frame
     */
    update(dt) {}

    render() {
        if (this._el) {
            this._el.style.width = `${this._width}px`;
            this._el.style.height = `${this._height}px`;
            this._el.style.top = `${this._pos.y}px`;
            this._el.style.left = `${this._pos.x}px`;
        }
    }

    _destroy() {
        this.#entityManager._renderer.freeElement(this.#rendererElement.id);
        this.#shouldDestroy = true;
    }
}
