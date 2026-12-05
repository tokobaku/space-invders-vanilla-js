import Entity from "../entity.js";
import Vector from "../math/vector.js";
import Enemy from "./enemy.js";

export default class EnemyManager extends Entity
{
    /**
     * @type {number}
     */
    #enemySpawnIntervalMs = 1000;

    /**
     * @type {number}
     */
    #lastSpawnMs = 0;

    /**
     * @type {Entity['update']}
     */
    update(dt) {
        const now_ms = Date.now();

        if (now_ms - this.#lastSpawnMs > this.#enemySpawnIntervalMs) {
            this.#lastSpawnMs = now_ms;
            const enemyCount = this.entityManager.entities.reduce((l, r) => l + Number(r.tag === Enemy.TAG), 0);

            if (enemyCount < 30) {
                const numberOfEnemies = Math.ceil(Math.random() * 10);

                for (let i = 0; i < numberOfEnemies; i++) {
                    const e = this.entityManager.createEntity(
                        Enemy,
                        null,
                        new Vector(Math.random() * this.canvas.width - 80, Math.random() * -50),
                        100,
                    );
                    this.entityManager.spawn(e);
                }
            }
        }
    }

    /**
     * @type {Entity['render']}
     */
    render() {}
}
