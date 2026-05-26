import { config } from '@/config/gameConfig';
import { Game } from 'phaser';

// Game starter
const StartGame = (parent: string) => {
    return new Game({ ...config, parent });
};

export default StartGame;
