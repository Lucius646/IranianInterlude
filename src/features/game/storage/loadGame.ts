const SAVE_KEY = 'iranian-interlude-save'

export function loadGame<T>(): T | null {
  const raw = localStorage.getItem(SAVE_KEY)

  if (!raw) {
    return null
  }

  return JSON.parse(raw) as T
}
