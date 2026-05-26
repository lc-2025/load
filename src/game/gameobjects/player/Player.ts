import { ANIMATION } from './state/constants';
import { Idle } from './state/Idle';
import { Move } from './state/Move';
import { Physics, Scene } from 'phaser';
import { ASSET, EVENT, PHYSICS, STATE } from '@/config/constants';
import { StateMachine } from '@/game/gameobjects/state/StateMachine';
import { setAnimation } from '@/game/gameobjects/animations';
import { Jump } from './state/Jump';
import { getDrag, getVelocityX } from '@/utils/physics';

/**
 * @description Player class
 * @author Luca Cattide
 * @date 24/05/2026
 * @export
 * @class Player
 * @extends {Physics.Arcade.Sprite}
 */
export class Player extends Physics.Arcade.Sprite {
    public readonly cursors: Phaser.Types.Input.Keyboard.CursorKeys;
    public jumps: number;
    public jumpsTotal: number;
    public readonly stateMachine: StateMachine;

    /**
     * Creates an instance of Player.
     * @author Luca Cattide
     * @date 24/05/2026
     * @param {Scene} scene
     * @param {number} x
     * @param {number} y
     * @memberof Player
     */
    constructor(scene: Scene, x: number, y: number) {
        super(scene, x, y, ASSET.spritesheet.player.name, 0);

        const { destroy, keyDown, keyUp, update } = EVENT;
        const events = [keyDown, keyUp];

        // Sprite
        scene.add.existing(this);
        // Physics
        scene.physics.add.existing(this);
        (this.body as Phaser.Physics.Arcade.Body)
            .setGravityY(PHYSICS.gravity.body)
            .setDragX(getDrag())
            .setMaxVelocity(getVelocityX(), 9999);

        this.jumps = 0;
        this.jumpsTotal = 1;
        // Update event binding
        scene.events.on(update, this.update, this);

        // Input
        this.cursors = scene.input.keyboard!.createCursorKeys();
        // FSM
        this.stateMachine = new StateMachine([scene, this], STATE.player.idle, {
            idle: new Idle(this.stateMachine),
            jump: new Jump(this.stateMachine),
            move: new Move(this.stateMachine),
        });

        // Existing animation check
        if (
            Object.values(ANIMATION).some(({ key }) => !scene.anims.exists(key))
        ) {
            Object.values(ANIMATION)
                .filter(({ key }) => !scene.anims.exists(key))
                .forEach(({ key }) => {
                    scene.anims.create(
                        setAnimation(key, this, ASSET.spritesheet.player.name),
                    );
                });
        }

        // Events
        events.forEach((event) => {
            scene.input.keyboard?.on(event, () => {
                this.stateMachine.step();
            });
        });
        this.on(destroy, () => {
            scene.events.off(update, this.update, this);
            events.forEach((event) => {
                scene.input.keyboard?.off(event);
            });
        });
    }

    /**
     * @description Player update method
     * @author Luca Cattide
     * @date 24/05/2026
     * @memberof Player
     */
    public update(): void {
        this.stateMachine.step();
    }
}
