import { ANIMATION } from './constants';
import { Input } from 'phaser';
import { Player } from '@/game/gameobjects/player/Player';
import { Scene } from 'phaser';
import { STATE } from '@/config/constants';
import { State } from '@/game/gameobjects/state/State';
import { StateMachine } from '@/game/gameobjects/state/StateMachine';
import { checkMove, updateJumps, updateMove } from './utils';

export class Jump extends State {
    public stateMachine: StateMachine;

    /**
     * Creates an instance of Jump.
     * @author Luca Cattide
     * @date 24/05/2026
     * @param {StateMachine} stateMachine
     * @memberof Jump
     */
    constructor(stateMachine: StateMachine) {
        super();

        this.stateMachine = stateMachine;
    }

    /**
     * @description Jump state entering method
     * @author Luca Cattide
     * @date 24/05/2026
     * @param {Scene} scene
     * @param {Player} player
     * @memberof Jump
     */
    public enter(scene: Scene, player: Player) {
        player.anims.play(ANIMATION.jump, true);
    }

    /**
     * @description Jump state execution method
     * @author Luca Cattide
     * @date 24/05/2026
     * @param {Scene} scene
     * @param {Player} player
     * @memberof Jump
     */
    public execute(scene: Scene, player: Player): void {
        const { idle, move } = STATE.player;

        if (
            Input.Keyboard.JustDown(player.cursors.up) &&
            player.jumps < player.jumpsTotal
        ) {
            updateJumps(player);

            if (checkMove(player)) {
                updateMove(player);
            }
        } else if (
            (player.body?.touching.down || player.body?.blocked.down) &&
            player.body?.velocity.y! >= 0
        ) {
            player.jumps = 0;

            if (player.body.velocity.x !== 0) {
                this.stateMachine.transition(move);
            } else {
                this.stateMachine.transition(idle);
            }
        }
    }

    /**
     * @description Jump state exiting method
     * TODO: Check if needed otherwise remove
     * @author Luca Cattide
     * @date 24/05/2026
     * @param {Scene} scene
     * @param {Player} player
     * @memberof Jump
     */
    public exit(scene: Scene, player: Player): void {}
}
