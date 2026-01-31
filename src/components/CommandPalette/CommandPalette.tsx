import { useEffect, useRef, useCallback } from 'react'
import { usePalette } from '../../store/palette-store'
import { getExportCommands } from '../../data/initial-commands'
import { CommandInput } from './CommandInput'
import { CommandList } from './CommandList'
import { CreateSnippetForm } from './CreateSnippetForm'

export function CommandPalette() {
  const {
    state,
    filteredCommands,
    open,
    close,
    setQuery,
    setSelectedIndex,
    navigateBack,
    saveSnippet,
    executeCommand,
    dismissToast,
  } = usePalette()

  const containerRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLUListElement | null>(null)
  const currentView = state.viewStack[state.viewStack.length - 1] ?? 'main'

  const exportCommands = getExportCommands({
    onBack: navigateBack,
    onExportMp4: () => close(),
    onExportGif: () => close(),
  })

  const commandsToShow = currentView === 'export' ? exportCommands : filteredCommands

  const executeOrBack = useCallback(
    (cmd: (typeof commandsToShow)[number]) => {
      if (currentView === 'export' && cmd.id === 'export-back') navigateBack()
      else executeCommand(cmd)
    },
    [currentView, navigateBack, executeCommand]
  )
  const selectedIndex = Math.min(state.selectedIndex, Math.max(0, commandsToShow.length - 1))

  useEffect(() => {
    if (state.isOpen && (currentView === 'main' || currentView === 'export')) {
      const max = Math.max(0, commandsToShow.length - 1)
      setSelectedIndex(Math.min(state.selectedIndex, max))
    }
  }, [commandsToShow.length, state.isOpen, currentView])

  useEffect(() => {
    if (!state.isOpen) return
    const el = containerRef.current
    if (!el) return
    const focusables = el.querySelectorAll<HTMLElement>(
      'input, button, [href], textarea, [tabindex]:not([tabindex="-1"])'
    )
    const first = focusables[0]
    first?.focus()
  }, [state.isOpen, currentView])

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        if (currentView !== 'main') {
          navigateBack()
        } else {
          close()
        }
        return
      }

      if (currentView === 'create-snippet') return

      if (currentView === 'export' || currentView === 'main') {
        if (e.key === 'ArrowDown') {
          e.preventDefault()
          setSelectedIndex((selectedIndex + 1) % commandsToShow.length)
          return
        }
        if (e.key === 'ArrowUp') {
          e.preventDefault()
          setSelectedIndex((selectedIndex - 1 + commandsToShow.length) % commandsToShow.length)
          return
        }
        if (e.key === 'Enter' && commandsToShow[selectedIndex]) {
          e.preventDefault()
          executeOrBack(commandsToShow[selectedIndex])
          return
        }
      }
    },
    [currentView, selectedIndex, commandsToShow, navigateBack, close, setSelectedIndex, executeOrBack]
  )

  useEffect(() => {
    if (state.toast) {
      const t = setTimeout(dismissToast, 2500)
      return () => clearTimeout(t)
    }
  }, [state.toast, dismissToast])

  if (!state.isOpen) return null

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200"
        aria-hidden
        onClick={close}
      />
      <div
        ref={containerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        className="fixed left-1/2 top-[20%] z-50 w-full max-w-[560px] -translate-x-1/2 rounded-xl bg-white dark:bg-gray-900 shadow-xl border border-gray-200 dark:border-gray-700 animate-palette-in"
        onKeyDown={handleKeyDown}
      >
        {currentView === 'create-snippet' ? (
          <CreateSnippetForm
            onBack={navigateBack}
            onSave={saveSnippet}
          />
        ) : currentView === 'export' ? (
          <>
            <div className="px-3 py-2 border-b border-gray-200 dark:border-gray-700">
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Export Video</p>
            </div>
            <CommandList
              commands={exportCommands}
              selectedIndex={selectedIndex}
              onSelectIndex={setSelectedIndex}
              onExecute={executeOrBack}
              emptyMessage="No options."
            />
          </>
        ) : (
          <>
            <CommandInput
              value={state.query}
              onChange={setQuery}
              onKeyDown={handleKeyDown}
            />
            <CommandList
              commands={filteredCommands}
              selectedIndex={selectedIndex}
              onSelectIndex={setSelectedIndex}
              onExecute={executeCommand}
            />
          </>
        )}

        {state.toast && (
          <div
            className="absolute bottom-0 left-0 right-0 px-3 py-2 text-center text-sm text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-900/30 rounded-b-xl animate-toast-in"
            role="status"
          >
            {state.toast}
          </div>
        )}
      </div>
    </>
  )
}
