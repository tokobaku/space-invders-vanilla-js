import Canvas from "./canvas.js";
import Entity from "./entity.js";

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
     * @returns {ReadonlyArray<Entity>}
     */
    get entities() {
        return this.#entities;
    }

    /**
     * @param {Canvas} canvas
     * @param {HTMLDivElement} root
     */
    constructor(canvas, root) {
        this.#canvas = canvas;
        this.#root = root;
    }

    /**
     * @template {Entity} T
     * @param {new (canvas: Canvas, entityManager: EntityManager, id: ?string) => T} entityClass
     * @param {?string} id
     * @param {Parameters<T['init']>} args
     * @returns {T}
     */
    createEntity(entityClass, id = null, ...args) {
        const e = new entityClass(
            this.#canvas,
            this,
            id,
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
}
