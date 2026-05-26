import { StateMachine } from './StateMachine';
import { State } from './State';
import { Scene } from 'phaser';

export interface IState {
    stateMachine: StateMachine;
    enter(...args: Array<unknown>): void;
    execute(...args: Array<unknown>): void;
    exit(...args: Array<unknown>): void;
}

export interface IStateMachine {
    step(): void;
    transition(newState: string, ...enterArgs: Array<unknown>): void;
}

export type TStateArgs = Array<Scene | Phaser.Physics.Arcade.Sprite>;

export type TStatesPossible = Record<string, State>;
