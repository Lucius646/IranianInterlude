import { create } from 'zustand'
import { iranianIntermezzoScenario } from '../../iranian-intermezzo/data'
import { createInitialState } from '../../struggle/engine/createInitialState'
import { advanceTurn } from '../turns/advanceTurn'
import type { GameActionSelection, RuntimeState } from '../types'

interface GameStore {
  state: RuntimeState
  advance: (playerChoices: GameActionSelection[]) => void
}

export const useGameStore = create<GameStore>((set) => ({
  state: createInitialState(iranianIntermezzoScenario),
  advance: (playerChoices) =>
    set((current) => ({
      state: advanceTurn(current.state, playerChoices),
    })),
}))
