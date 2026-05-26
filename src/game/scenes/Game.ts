import { Player } from '@/game/gameobjects/player/Player';
import { EVENT, SCENE } from '@/config/constants';
import { Scene } from 'phaser';

/**
 * @description Game scene
 * @author Luca Cattide
 * @date 24/05/2026
 * @export
 * @class Game
 * @extends {Scene}
 */
export class Game extends Scene {
    camera: Phaser.Cameras.Scene2D.Camera;
    player: Player;

    /**
     * Creates an instance of Game.
     * @author Luca Cattide
     * @date 24/05/2026
     * @memberof Game
     */
    constructor() {
        super(SCENE.game.name);
    }

    /**
     * @description Scene creation
     * @author Luca Cattide
     * @date 24/05/2026
     * @memberof Game
     */
    create() {
        this.player = new Player(this, 0, 0);

        (this.player.body as Phaser.Physics.Arcade.Body).setCollideWorldBounds(
            true,
        );
        // Helps to avoid camera glitches when reaching world bounds
        this.cameras.main.setRoundPixels(true);
    }
}
