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
     * @type {String}
     */
    #playerName = '';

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
        AssetManager.loadAssets()
            .then(() => {
                if (!this.#root) {
                    throw new Error('Could not setup the game, root element does not exist');
                }

                this.#setupPlayerNameScene();

                for (let i = 0; i < 200; i++) {
                    this.#entityManager.spawn(this.#entityManager.createEntity(Star));
                }

                this.#root.style.overflow = 'hidden';
            });
    }

    #setupPlayerNameScene() {
        const form = document.createElement('form');
        form.onsubmit = () => {
            form.remove();
            this.#setupMainScene();
        };

        const el = document.createElement('input');
        el.type = 'text';
        el.writingSuggestions = '';
        el.style.width = '300px';
        el.style.height = '40px';
        el.style.fontSize = '24px';
        el.style.position = 'absolute';
        el.style.left = `${this.#canvas.width / 2 - 150}px`;
        el.style.top = `${this.#canvas.height / 2 - 20}px`;
        el.placeholder = 'Enter player name...';

        el.addEventListener('change', (e) => {
            // @ts-ignore
            el.value = e.target.value.replace(/[^-a-z0-9]/ig,'');
            this.#playerName = el.value;
        });

        form.append(el);
        this.#root.append(form);
        el.focus();
    }

    #setupMainScene() {
        this.#entityManager.spawn(this.#entityManager.createEntity(SpaceCraft, null, (score) => this.#onGameOver(score)));
        this.#entityManager.spawn(this.#entityManager.createEntity(EnemyManager));
        this.#entityManager.spawn(this.#entityManager.createEntity(Fps));
        this.#entityManager.spawn(this.#entityManager.createEntity(PowerupManager));

        for (let i = 0; i < 200; i++) {
            this.#entityManager.spawn(this.#entityManager.createEntity(Star));
        }
    }

    #showGameOverScene() {
        this.#renderer.clear();

        const el = document.createElement('div');
        const playerScores = JSON.parse(localStorage.getItem(this.#playerName) ?? '{}');
        el.innerText = `Game Over ${this.#playerName}! Your score: ${playerScores.lastScore}. High score: ${playerScores.highScore ?? '0'}`;
        el.style.textAlign = 'center';
        el.style.marginTop = '500px';
        el.style.color = 'white';
        el.style.fontSize = '36px';

        this.#root.append(el);

        el.focus();
    }

    /**
     * @param {Number} score
     */
    #onGameOver(score) {
        this.#entityManager.clearEntities();
        const item = JSON.parse(localStorage.getItem(this.#playerName) ?? '{}');
        const highScore = Number(item?.highScore ?? 0);
        console.log([item, highScore]);
        localStorage.setItem(this.#playerName, JSON.stringify({
            lastScore: score,
            highScore: score > highScore ? score : highScore,
        }));

        this.#showGameOverScene();
    }
}
