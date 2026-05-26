import { ANIMATION } from './constants';
import { Input } from 'phaser';
import { Player } from '@/game/gameobjects/player/Player';
import { Scene } from 'phaser';
import { STATE } from '@/config/constants';
import { State } from '@/game/gameobjects/state/State';
import { StateMachine } from '@/game/gameobjects/state/StateMachine';
import { checkMove, updateMove, updateJumps } from './utils';

/**
 * @description Player move state class
 * @author Luca Cattide
 * @date 24/05/2026
 * @export
 * @class Move
 * @extends {State}
 */
export class Move extends State {
    public stateMachine: StateMachine;

    constructor(stateMachine: StateMachine) {
        super();

        this.stateMachine = stateMachine;
    }

    /**
     * @description Move state entering method
     * @author Luca Cattide
     * @date 24/05/2026
     * @param {Scene} scene
     * @param {Player} player
     * @memberof Move
     */
    public enter(scene: Scene, player: Player): void {
        player.anims.play(ANIMATION.move, true);
    }

    /**
     * @description Move state executing method
     * @author Luca Cattide
     * @date 24/05/2026
     * @param {Scene} scene
     * @param {Player} player
     * @memberof Move
     */
    public execute(scene: Screen, player: Player): void {
        const { idle, jump } = STATE.player;

        if (Input.Keyboard.JustDown(player.cursors.up)) {
            if (checkMove(player)) {
                updateMove(player);
            } else {
                player.setVelocityX(0);
            }

            updateJumps(player);
            this.stateMachine.transition(jump);
        } else if (checkMove(player)) {
            updateMove(player);
        } else {
            player.setVelocityX(0);
            this.stateMachine.transition(idle);
        }
    }

    /**
     * @description Move state exiting method
     * // TODO: Check if needed otherwise remove
     * @author Luca Cattide
     * @date 24/05/2026
     * @param {Scene} scene
     * @param {Player} player
     * @memberof Move
     */
    public exit(scene: Scene, player: Player): void {}
}
