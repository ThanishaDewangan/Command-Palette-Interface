import { useState } from 'react'
import { ArrowLeft } from 'lucide-react'

interface CreateSnippetFormProps {
  onBack: () => void
  onSave: (snippet: { title: string; content: string; shortcut?: string }) => void
}

export function CreateSnippetForm({ onBack, onSave }: CreateSnippetFormProps) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [shortcut, setShortcut] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return
    onSave({
      title: title.trim(),
      content: content.trim(),
      shortcut: shortcut.trim() || undefined,
    })
    setTitle('')
    setContent('')
    setShortcut('')
  }

  return (
    <div className="p-3">
      <button
        type="button"
        onClick={onBack}
        className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 mb-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/50 rounded px-1 py-0.5"
      >
        <ArrowLeft className="w-4 h-4" strokeWidth={2} />
        Back
      </button>
      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label htmlFor="snippet-title" className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
            Title
          </label>
          <input
            id="snippet-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Intro script"
            className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            required
          />
        </div>
        <div>
          <label htmlFor="snippet-content" className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
            Content
          </label>
          <textarea
            id="snippet-content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Paste or type the snippet content…"
            rows={4}
            className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
          />
        </div>
        <div>
          <label htmlFor="snippet-shortcut" className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
            Shortcut (optional)
          </label>
          <input
            id="snippet-shortcut"
            type="text"
            value={shortcut}
            onChange={(e) => setShortcut(e.target.value)}
            placeholder="e.g. ⌘1"
            className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
        </div>
        <div className="flex gap-2 pt-1">
          <button
            type="button"
            onClick={onBack}
            className="flex-1 px-3 py-2 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={!title.trim()}
            className="flex-1 px-3 py-2 rounded-lg text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            Save snippet
          </button>
        </div>
      </form>
    </div>
  )
}
