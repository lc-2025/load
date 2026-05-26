import { getVelocityX, getVelocityY } from '@/utils/physics';
import { Player } from '@/game/gameobjects/player/Player';

export const checkMove = (player: Player): boolean =>
    player.cursors.left.isDown || player.cursors.right.isDown;

// Player jumps update helper
export const updateJumps = (player: Player): void => {
    player.jumps++;
    player.setVelocityY(getVelocityY());
};

// Player move update helper
export const updateMove = (player: Player): void => {
    const velocity = getVelocityX();
    const speed = player.cursors.left.isDown ? -velocity : velocity;

    player.setVelocityX(speed);
    // TODO: Re-introduce with official sprite
    //setFlipX(speed < 0);
};
