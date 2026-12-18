import AssetManager from "../asset-manager.js";
import Entity from "../entity.js";
import Vector from "../math/vector.js";

export default class Live extends Entity
{
    /**
     * @param {Boolean} isActive
     */
    setActive(isActive) {
        this._el.style.opacity = isActive ? '1' : '0.5';
    }

    /**
     * @param {Vector} position
     */
    init(position) {
        this._width = 15;
        this._height = 15;
        this._pos = position;
        this._el.style.zIndex = '999';
        this._el.style.background = `url(${AssetManager.spacecraftSprite})`;
        this._el.style.backgroundSize = 'contain';
        this._el.style.backgroundRepeat = 'no-repeat';
        this._el.style.backgroundPosition = 'center';
    }
}
