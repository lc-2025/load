export const PATH = {
    assets: 'assets',
    spritesheets: 'spritesheets',
};

export const ASSET = {
    spritesheet: {
        player: {
            frame: 16,
            name: 'player',
            path: `${PATH.spritesheets}/dummy.png`,
        },
    },
};

export const CANVAS = {
    height: 180,
    parent: 'game-container',
    width: 320,
};

export const COLOR = {
    background: '#000',
};

export const EVENT = {
    destroy: 'destroy',
    keyDown: 'keydown',
    keyUp: 'keyup',
    update: 'update',
};

export const KEY = {
    arrow: {
        left: 'left',
        right: 'right',
        up: 'up',
    },
};

export const PHYSICS = {
    gravity: {
        body: 300,
        world: 600,
    },
    type: 'arcade',
};

export const SCENE = {
    boot: {
        name: 'Boot',
    },
    game: {
        name: 'Game',
    },
    preloader: {
        name: 'Preload',
    },
};

export const STATE = {
    player: {
        idle: 'idle',
        jump: 'jump',
        move: 'move',
    },
};
