import { IStateMachine, TStateArgs } from './types';
import { TStatesPossible } from './types';
import { getCurrentState } from '@/game/gameobjects/state/utils';

/**
 * @description State Machine class
 * @author Luca Cattide
 * @date 24/05/2026
 * @export
 * @class StateMachine
 * @implements {IStateMachine}
 */
export class StateMachine implements IStateMachine {
    private _state: string | null;
    private readonly _stateArgs: TStateArgs = [];
    private readonly _stateInitial: string;
    private readonly _statesPossible: TStatesPossible;

    /**
     * Creates an instance of StateMachine.
     * @author Luca Cattide
     * @date 24/05/2026
     * @param {TStateArgs} [_stateArgs=[]]
     * @param {string} _stateInitial
     * @param {TStatesPossible} _statesPossible
     * @memberof StateMachine
     */
    constructor(
        _stateArgs: TStateArgs = [],
        _stateInitial: string,
        _statesPossible: TStatesPossible,
    ) {
        this._state = null;
        this._stateArgs = _stateArgs;
        this._stateInitial = _stateInitial;
        this._statesPossible = _statesPossible;

        // State contexts initialization
        for (const key of Object.keys(this._statesPossible)) {
            this._statesPossible[key].stateMachine = this;
        }
    }

    /**
     * @description State step method
     * @author Luca Cattide
     * @date 24/05/2026
     * @memberof StateMachine
     */
    public step(): void {
        if (!this._state) {
            this._state = this._stateInitial;

            getCurrentState(this._state, this._statesPossible).enter(
                ...this._stateArgs,
            );
        }

        getCurrentState(this._state, this._statesPossible).execute(
            ...this._stateArgs,
        );
    }

    /**
     * @description State transition method
     * @author Luca Cattide
     * @date 24/05/2026
     * @param {string} newState
     * @param {...Array<unknown>} enterArgs
     * @memberof StateMachine
     */
    public transition(newState: string, ...enterArgs: Array<unknown>): void {
        const stateCurrent = getCurrentState(
            this._state!,
            this._statesPossible,
        );

        stateCurrent.exit(...this._stateArgs);

        this._state = newState;

        stateCurrent.enter(...this._stateArgs, ...enterArgs);
    }
}
