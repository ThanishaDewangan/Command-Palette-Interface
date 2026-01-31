import { CommandPalette } from './components/CommandPalette/CommandPalette'
import { EditableSurface } from './components/EditableSurface'
import { useKeyboardShortcut } from './hooks/useKeyboardShortcut'
import { usePalette } from './store/palette-store'

export default function App() {
  const open = usePalette().open
  useKeyboardShortcut('k', 'meta', open)
  useKeyboardShortcut('k', 'ctrl', open)

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 font-sans">
      <main className="max-w-2xl mx-auto px-4 py-12">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
            Command Palette Demo
          </h1>
          <button
            type="button"
            onClick={open}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-sm font-medium hover:bg-gray-300 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <kbd className="px-1.5 py-0.5 rounded bg-gray-300 dark:bg-gray-600 text-xs font-mono">
              ⌘K
            </kbd>
            Open palette
          </button>
        </div>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
          Press <kbd className="px-1.5 py-0.5 rounded bg-gray-200 dark:bg-gray-700 font-mono text-xs">⌘K</kbd> (or <kbd className="px-1.5 py-0.5 rounded bg-gray-200 dark:bg-gray-700 font-mono text-xs">Ctrl+K</kbd>) to open the command palette. Search for &quot;Create Snippet&quot; to add snippets; they’ll appear as commands and insert into the area below.
        </p>
        <EditableSurface />
      </main>
      <CommandPalette />
    </div>
  )
}
