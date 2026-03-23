const SAVE_KEY = 'iranian-interlude-save'

export function saveGame(state: unknown): void {
  localStorage.setItem(SAVE_KEY, JSON.stringify(state))
}
