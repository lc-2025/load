import { SCENE } from '@/config/constants';
import { Scene } from 'phaser';

const { boot, preloader } = SCENE;

/**
 * @description Boot scene
 * @author Luca Cattide
 * @date 24/05/2026
 * @export
 * @class Boot
 * @extends {Scene}
 */
export class Boot extends Scene {
    /**
     * Creates an instance of Boot.
     * @author Luca Cattide
     * @date 24/05/2026
     * @memberof Boot
     */
    constructor() {
        super(boot.name);
    }

    /**
     * @description Scene preload
     * @author Luca Cattide
     * @date 24/05/2026
     * @memberof Boot
     */
    preload() {}

    /**
     * @description Scene creation
     * @author Luca Cattide
     * @date 24/05/2026
     * @memberof Boot
     */
    create() {
        this.scene.start(preloader.name);
    }
}
