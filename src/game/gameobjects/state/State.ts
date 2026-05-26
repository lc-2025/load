import { IState } from './types';
import { StateMachine } from './StateMachine';

/**
 * @description State class
 * @author Luca Cattide
 * @date 24/05/2026
 * @export
 * @abstract
 * @class State
 */
export abstract class State implements IState {
    public abstract stateMachine: StateMachine;

    /**
     * @description State entering method
     * @author Luca Cattide
     * @date 24/05/2026
     * @param {Array<unknown>} args
     * @abstract
     * @protected
     * @memberof State
     */
    public abstract enter(...args: Array<unknown>): void;

    /**
     * @description State executing method
     * @author Luca Cattide
     * @date 24/05/2026
     * @param {Array<unknown>} args
     * @abstract
     * @protected
     * @memberof State
     */
    public abstract execute(...args: Array<unknown>): void;

    /**
     * @description
     * @author Luca Cattide
     * @date 24/05/2026
     * @param {Array<unknown>} args
     * @abstract
     * @protected
     * @memberof State
     */
    public abstract exit(...args: Array<unknown>): void;
}
