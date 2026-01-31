import { CommandItem } from './CommandItem'
import type { Command } from '../../types/command-palette'

interface CommandListProps {
  commands: Command[]
  selectedIndex: number
  onSelectIndex: (i: number) => void
  onExecute: (cmd: Command) => void
  emptyMessage?: string
}

export function CommandList({
  commands,
  selectedIndex,
  onSelectIndex,
  onExecute,
  emptyMessage = 'No commands found. Try a different search or create a snippet with "Create Snippet".',
}: CommandListProps) {
  if (commands.length === 0) {
    return (
      <div className="py-12 px-4 text-center">
        <p className="text-sm text-gray-500 dark:text-gray-400">{emptyMessage}</p>
      </div>
    )
  }

  return (
    <ul
      className="overflow-y-auto max-h-[320px] py-2 px-2"
      role="listbox"
      aria-activedescendant={commands[selectedIndex]?.id}
    >
      {commands.map((cmd, i) => (
        <li key={cmd.id} role="option" aria-selected={i === selectedIndex}>
          <CommandItem
            command={cmd}
            isSelected={i === selectedIndex}
            onHover={() => onSelectIndex(i)}
            onExecute={() => onExecute(cmd)}
          />
        </li>
      ))}
    </ul>
  )
}
