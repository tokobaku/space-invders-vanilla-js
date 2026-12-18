import AssetManager from "./asset-manager.js";
import Canvas from "./canvas.js";
import EnemyManager from "./entities/enemy-manager.js";
import Fps from "./entities/fps.js";
import PowerupManager from "./entities/powerup-manager.js";
import SpaceCraft from "./entities/spacecraft.js";
import Star from "./entities/star.js";
import EntityManager from "./entity-manager.js";
import Renderer from "./renderer.js";

export default class Game
{
    /**
     * @type {HTMLDivElement}
     */
    #root;

    /**
     * @type {Canvas}
     */
    #canvas;

    /**
     * @type {number}
     */
    #last_frame_ms = 0;

    /**
     * @type {EntityManager}
     */
    #entityManager;

    /**
     * @type {Renderer}
     */
    #renderer;

    /**
     * @type {boolean}
     */
    #isPaused = false;

    /**
     * @type {number}
     */
    #pausedAt = 0;

    /**
     * @param {HTMLDivElement} root div where the game will be rendered in
     */
    constructor(root) {
        this.#root = root;
        this.#canvas = new Canvas(this.#root);
        this.#renderer = new Renderer(this.#root);
        this.#entityManager = new EntityManager(
            this.#canvas,
            this.#root,
            this.#renderer,
            this.togglePause.bind(this),
        );
    }

    togglePause() {
        if (!this.#isPaused) {
            this.#pausedAt = Date.now();
        }
        this.#isPaused = !this.#isPaused;
    }

    executeLoop() {
        const now_ms = Date.now();
        const dt = now_ms - this.#last_frame_ms;
        this.#last_frame_ms = now_ms;
        if (!this.#isPaused) {
            this.#entityManager.executeGameLoop(dt);
        }

        requestAnimationFrame(() => this.executeLoop());
    }

    runGame()
    {
        this.#setup();
        this.#last_frame_ms = Date.now();

        this.executeLoop();
    }

    #setup()
    {
        // const name = prompt('player name: ');

        // if (localStorage.getItem(`${name}-high-score`)) {
        //     console.log(localStorage.getItem(`${name}-high-score`));
        // }

        AssetManager.loadAssets()
            .then(() => {
                if (!this.#root) {
                    throw new Error('Could not setup the game, root element does not exist');
                }

                this.#entityManager.spawn(this.#entityManager.createEntity(SpaceCraft));
                this.#entityManager.spawn(this.#entityManager.createEntity(EnemyManager));
                this.#entityManager.spawn(this.#entityManager.createEntity(Fps));
                this.#entityManager.spawn(this.#entityManager.createEntity(PowerupManager));

                for (let i = 0; i < 200; i++) {
                    this.#entityManager.spawn(this.#entityManager.createEntity(Star));
                }

                this.#root.style.overflow = 'hidden';
            });
    }
}
