import Canvas from "./canvas.js";
import Entity from "./entity.js";
import Renderer from "./renderer.js";

export default class EntityManager
{
    /**
     * @type {HTMLDivElement}
     */
    #root;

    /**
     * @type {Entity[]}
     */
    #entities = [];

    /**
     * @type {Canvas}
     */
    #canvas;

    /**
     * @type {Renderer}
     */
    _renderer;

    togglePause;

    /**
     * @returns {ReadonlyArray<Entity>}
     */
    get entities() {
        return this.#entities;
    }

    /**
     * @param {Canvas} canvas
     * @param {HTMLDivElement} root
     * @param {Renderer} renderer
     * @param {() => void} togglePause
     */
    constructor(canvas, root, renderer, togglePause) {
        this.#canvas = canvas;
        this.#root = root;
        this._renderer = renderer;
        this.togglePause = togglePause;
    }

    /**
     * @template {typeof Entity} T
     * @param {T} entityClass
     * @param {?string} id
     * @param {Parameters<InstanceType<T>['init']>} args
     * @returns {InstanceType<T>}
     */
    createEntity(entityClass, id = null, ...args) {
        /** @type {InstanceType<T>} */
        const e = /** @type {InstanceType<T>} */ (
            new entityClass(this.#canvas, this, '', id)
        );

        e.init(...args);

        return e;
    }

    /**
     * @param {Entity} entity
     */
    spawn(entity) {
        this.#entities.push(entity);
        this.#root.appendChild(entity._el);
    }

    /**
     * @param {string} id
     */
    findEntityById(id) {
        this.#entities.find(e => e.id === id);
    }

    /**
     * @param {number} dt
     */
    executeGameLoop(dt) {
        this.#entities = this.#entities.filter(e => !e.shouldDestroy);

        this.#entities.forEach(e => e.update(dt / 1000));

        this.#entities.forEach(e => e.render());
    }

    clearEntities() {
        this.entities.forEach(e => e._destroy());
        this.#entities = [];
    }
}
