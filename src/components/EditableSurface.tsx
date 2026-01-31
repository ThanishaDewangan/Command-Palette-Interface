import { useRef, useEffect } from 'react'
import { usePalette } from '../store/palette-store'

export function EditableSurface() {
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const registerInsertTarget = usePalette().registerInsertTarget

  useEffect(() => {
    return registerInsertTarget((text: string) => {
      const el = textareaRef.current
      if (!el) return
      const start = el.selectionStart
      const end = el.selectionEnd
      const value = el.value
      const before = value.slice(0, start)
      const after = value.slice(end)
      const insert = text + (value.length > 0 && start === value.length ? '' : '\n')
      el.value = before + insert + after
      el.selectionStart = el.selectionEnd = before.length + insert.length
      el.focus()
    })
  }, [registerInsertTarget])

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor="editable-surface" className="text-sm font-medium text-gray-700 dark:text-gray-300">
        Script / Document
      </label>
      <textarea
        ref={textareaRef}
        id="editable-surface"
        placeholder="Select a snippet from the command palette (⌘K) to insert content here…"
        rows={8}
        className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-y text-sm"
      />
    </div>
  )
}
