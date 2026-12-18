export default class AssetManager
{
    /**
     * @type {string}
     */
    static bulletSound = '';

    /**
     * @type {string}
     */
    static enemySprite = '';

    /**
     * @type {string}
     */
    static spacecraftSprite = '';

    /**
     * @type {string}
     */
    static explosionSound = '';

    /**
     * @type {string}
     */
    static laserHitSound = '';

    /**
     * @returns {Promise<void>}
     */
    static async loadAssets() {
        return Promise.all([
            fetch('/assets/enemy.png')
                .then(d => d.blob())
                .then(AssetManager.blobToBase64),
            fetch('/assets/spacecraft.png')
                .then(d => d.blob())
                .then(AssetManager.blobToBase64),
            fetch('/assets/bullet.flac')
                .then(d => d.blob())
                .then(b => URL.createObjectURL(b)),
            fetch('/assets/explosion.wav')
                .then(d => d.blob())
                .then(b => URL.createObjectURL(b)),
            fetch('/assets/laser.wav')
                .then(d => d.blob())
                .then(b => URL.createObjectURL(b)),
        ])
            .then(([enemySprite, spacecraftSprite, bulletSound, explosionSound, laserHitSound]) => {
                AssetManager.enemySprite = enemySprite;
                AssetManager.spacecraftSprite = spacecraftSprite;
                AssetManager.bulletSound = bulletSound;
                AssetManager.explosionSound = explosionSound;
                AssetManager.laserHitSound = laserHitSound;
            });
    }

    /**
     * @param {Blob} blob
     * @returns {Promise<string>}
     */
    static async blobToBase64(blob) {
        const buffer = await blob.arrayBuffer();
        const bytes = new Uint8Array(buffer);

        let binary = "";
        for (const byte of bytes) {
            binary += String.fromCharCode(byte);
        }

        return `data:${blob.type};base64,${btoa(binary)}`;
    }
}
