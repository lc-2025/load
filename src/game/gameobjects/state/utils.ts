import { State } from '@/game/gameobjects/state/State';
import { TStatesPossible } from '@/game/gameobjects/state/types';

// Current state getter
export const getCurrentState = (
    state: string,
    statesPossible: TStatesPossible,
): State => statesPossible[state];
