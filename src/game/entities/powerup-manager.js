import Entity from "../entity.js";
import Powerup from "./powerup.js";
import SpaceCraft from "./spacecraft.js";

export default class PowerupManager extends Entity
{
    /**
     * @type {number}
     */
    #interval = 0;

    init() {
        setInterval(() => {
            this.entityManager.spawn(this.entityManager.createEntity(Powerup, null));
        }, 15 * 1000);
    }

    _destroy() {
        clearInterval(this.#interval);
    }

    render() {}
}
