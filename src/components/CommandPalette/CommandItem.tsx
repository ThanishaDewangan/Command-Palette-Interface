import type { Command } from '../../types/command-palette'

interface CommandItemProps {
  command: Command
  isSelected: boolean
  onHover: () => void
  onExecute: () => void
}

export function CommandItem({ command, isSelected, onHover, onExecute }: CommandItemProps) {
  const Icon = command.icon
  return (
    <button
      type="button"
      onClick={onExecute}
      onMouseEnter={onHover}
      className={`
        w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-colors
        focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/50 focus-visible:ring-offset-1
        ${isSelected
          ? 'bg-indigo-500/15 text-indigo-700 dark:bg-indigo-400/15 dark:text-indigo-300'
          : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'}
      `}
    >
      <span
        className={`
          flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-md
          ${isSelected ? 'bg-indigo-500/20' : 'bg-gray-100 dark:bg-gray-800'}
        `}
      >
        <Icon className="w-4 h-4" strokeWidth={2} />
      </span>
      <span className="flex-1 min-w-0">
        <span className="font-medium block truncate">{command.name}</span>
        {command.description && (
          <span className="text-xs text-gray-500 dark:text-gray-400 block truncate mt-0.5">
            {command.description}
          </span>
        )}
      </span>
      {command.shortcut && (
        <kbd className="flex-shrink-0 hidden sm:inline-flex items-center gap-0.5 px-2 py-0.5 rounded text-xs font-mono bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400">
          {command.shortcut}
        </kbd>
      )}
    </button>
  )
}
