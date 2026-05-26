import { AUTO, Scale } from 'phaser';
import { Boot } from '@/game/scenes/Boot';
import { Game as MainGame } from '@/game/scenes/Game';
import { Preloader } from '@/game/scenes/Preloader';
import { CANVAS, COLOR, PHYSICS } from './constants';

const { height, parent, width } = CANVAS;
const { gravity, type } = PHYSICS;

export const config: Phaser.Types.Core.GameConfig = {
    backgroundColor: COLOR.background,
    // 320x180 - Retro style
    height,
    parent,
    // Disable anti-alias on texture
    pixelArt: true,
    physics: {
        arcade: {
            debug: true,
            fixedStep: true,
            fps: 60,
            gravity: { x: 0, y: gravity.world },
        },
        default: type,
    },
    // Stop sub-pixel blur
    roundPixels: true,
    scale: {
        autoCenter: Scale.CENTER_BOTH,
        mode: Scale.FIT,
    },
    scene: [Boot, Preloader, MainGame],
    type: AUTO,
    width,
};
