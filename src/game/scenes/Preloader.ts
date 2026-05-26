import { Scene } from 'phaser';
import { ASSET, PATH, SCENE } from '@/config/constants';

const { game, preloader } = SCENE;

/**
 * @description Preloading scene
 * @author Luca Cattide
 * @date 24/05/2026
 * @export
 * @class Preloader
 * @extends {Scene}
 */
export class Preloader extends Scene {
    /**
     * Creates an instance of Preloader.
     * @author Luca Cattide
     * @date 24/05/2026
     * @memberof Preloader
     */
    constructor() {
        super(preloader.name);
    }

    /**
     * @description Scene initialization
     * @author Luca Cattide
     * @date 24/05/2026
     * @memberof Preloader
     */
    init() {
        // TODO: Refactor
        this.add.rectangle(512, 384, 468, 32).setStrokeStyle(1, 0xffffff);

        const bar = this.add.rectangle(512 - 230, 384, 4, 28, 0xffffff);

        this.load.on('progress', (progress: number) => {
            bar.width = 4 + 460 * progress;
        });
    }

    /**
     * @description Scene preload
     * @author Luca Cattide
     * @date 24/05/2026
     * @memberof Preloader
     */
    preload() {
        const { frame, name, path } = ASSET.spritesheet.player;

        this.load.setPath(PATH.assets);
        this.load.spritesheet(name, path, {
            frameHeight: frame,
            frameWidth: frame,
        });
    }

    /**
     * @description Scene creation
     * @author Luca Cattide
     * @date 24/05/2026
     * @memberof Preloader
     */
    create() {
        this.scene.start(game.name);
    }
}
