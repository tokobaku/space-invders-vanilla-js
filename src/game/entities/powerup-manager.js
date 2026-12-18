import Entity from "../entity.js";
import Powerup from "./powerup.js";

export default class PowerupManager extends Entity
{
    /**
     * @type {number}
     */
    #interval = 0;

    init() {
        this.#interval = setInterval(() => {
            this.entityManager.spawn(this.entityManager.createEntity(Powerup, null));
        }, 15 * 1000);
    }

    _destroy() {
        clearInterval(this.#interval);
    }

    render() {}
}
