import { Player } from '@/game/gameobjects/player/Player';
import { KEY, STATE } from '@/config/constants';
import { State } from '@/game/gameobjects/state/State';
import { StateMachine } from '@/game/gameobjects/state/StateMachine';
import { Scene } from 'phaser';

const { idle, jump, move } = STATE.player;

/**
 * @description Player idle state class
 * @author Luca Cattide
 * @date 24/05/2026
 * @export
 * @class Idle
 * @extends {State}
 */
export class Idle extends State {
    public stateMachine: StateMachine;

    /**
     * Creates an instance of Idle.
     * @author Luca Cattide
     * @date 24/05/2026
     * @param {StateMachine} stateMachine
     * @memberof Idle
     */
    constructor(stateMachine: StateMachine) {
        super();

        this.stateMachine = stateMachine;
    }

    /**
     * @description Idle state entering method
     * @author Luca Cattide
     * @date 24/05/2026
     * @param {Scene} scene
     * @param {Player} player
     * @memberof Idle
     */
    public enter(scene: Scene, player: Player): void {
        player.anims.play(idle, true);
    }

    /**
     * @description Idle state executing method
     * @author Luca Cattide
     * @date 24/05/2026
     * @param {Scene} scene
     * @param {Player} player
     * @memberof Idle
     */
    public execute(scene: Scene, player: Player): void {
        const { left, right, up } = KEY.arrow;
        const state = {
            [left]: move,
            [right]: move,
            [up]: jump,
        };
        let nextState = '';

        player.setVelocityX(0);
        Object.entries(player.cursors).find(([key, value]) => {
            if (value.isDown) {
                nextState = state[key];
            }
        });
        this.stateMachine.transition(nextState);
    }

    /**
     * @description Exit state executing method
     * TODO: Check if needed otherwise remove
     * @author Luca Cattide
     * @date 24/05/2026
     * @param {...TStateArgs} args
     * @memberof Idle
     */
    public exit(scene: Scene, player: Player): void {}
}
