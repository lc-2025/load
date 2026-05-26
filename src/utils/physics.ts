import { GRID, JUMP, MOVE } from './constants';
import { PHYSICS } from '@/config/constants';

const { distance, height } = JUMP;
const { speed } = MOVE;
const { body, world } = PHYSICS.gravity;

export const getAcceleration = (): number => world;

// Jump height apex getter
export const getApex = (): number => distance.base / speed.base / 2;

export const getDrag = (): number => body;

// Calculates gravity based on actual size/grid/mechanics
export const getGravity = (): number => Math.round(getGravityTotal() * 0.66);

export const getGravityBody = (): number =>
    Math.round(getGravityTotal() * 0.34);

// Calculates total gravity (world + body) based on actual size/grid/mechanics
export const getGravityTotal = (): number =>
    (2 * getJumpHeight()) / Math.pow(getApex(), 2);

// Converts tiles to absolute internal pixels - 32px
export const getJumpHeight = (): number => height.base * GRID;

// Calculates horizontal velocity based on actual size/grid/mechanics
export const getVelocityX = (): number => speed.base * GRID;

// Calculates vertical velocity based on actual size/grid/mechanics
export const getVelocityY = (): number => (-2 * getJumpHeight()) / getApex();
