import { ANIMATION } from '@/game/gameobjects/player/state/constants';
import { Player } from '@/game/gameobjects/player/Player';
import { Types } from 'phaser';

// Spritesheet animation setter
export const setAnimation = (
    animation: string,
    actor: Player,
    sprite: string,
): Types.Animations.Animation => {
    const { frames, frameRate } =
        ANIMATION[animation as keyof typeof ANIMATION];

    return {
        frames: actor.anims.generateFrameNumbers(sprite, frames),
        frameRate,
        key: animation,
        repeat: -1,
    };
};
