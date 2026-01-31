import { Search } from 'lucide-react'

interface CommandInputProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  autoFocus?: boolean
  onKeyDown?: (e: React.KeyboardEvent) => void
}

export function CommandInput({
  value,
  onChange,
  placeholder = 'Search commands…',
  autoFocus = true,
  onKeyDown,
}: CommandInputProps) {
  return (
    <div className="flex items-center gap-2 px-3 border-b border-gray-200 dark:border-gray-700">
      <Search className="w-4 h-4 text-gray-400 flex-shrink-0" strokeWidth={2} />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={onKeyDown}
        placeholder={placeholder}
        autoFocus={autoFocus}
        className="flex-1 py-3 bg-transparent border-0 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-0 text-sm"
        aria-label="Search commands"
      />
    </div>
  )
}
