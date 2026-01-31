import { useEffect } from 'react'

export function useKeyboardShortcut(
  key: string,
  modifier: 'meta' | 'ctrl',
  handler: () => void,
  enabled = true
) {
  useEffect(() => {
    if (!enabled) return
    const onKeyDown = (e: KeyboardEvent) => {
      const mod = modifier === 'meta' ? e.metaKey : e.ctrlKey
      if (mod && e.key.toLowerCase() === key.toLowerCase()) {
        e.preventDefault()
        handler()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [key, modifier, handler, enabled])
}
