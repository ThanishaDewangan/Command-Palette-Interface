import {
  Video,
  FileText,
  PlusSquare,
  Download,
  Monitor,
  HelpCircle,
  Keyboard,
  Settings,
  ArrowLeft,
  Image,
} from 'lucide-react'
import type { Command, Snippet } from '../types/command-palette'

const SNIPPETS_KEY = 'clueso-command-palette-snippets'

export function loadSnippets(): Snippet[] {
  try {
    const raw = localStorage.getItem(SNIPPETS_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as Snippet[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function saveSnippets(snippets: Snippet[]): void {
  localStorage.setItem(SNIPPETS_KEY, JSON.stringify(snippets))
}

export function buildStaticCommands(handlers: {
  onNewVideo: () => void
  onNewDoc: () => void
  onRecord: () => void
  onHelp: () => void
  onShortcuts: () => void
  onSettings: () => void
}): Command[] {
  return [
    {
      id: 'new-video',
      type: 'action',
      name: 'New Video',
      description: 'Start a new product video',
      shortcut: '⌘N',
      icon: Video,
      action: handlers.onNewVideo,
    },
    {
      id: 'new-doc',
      type: 'action',
      name: 'New Documentation',
      description: 'Start a new documentation article',
      shortcut: '⌘⇧N',
      icon: FileText,
      action: handlers.onNewDoc,
    },
    {
      id: 'create-snippet',
      type: 'submenu',
      name: 'Create Snippet',
      description: 'Save a reusable text snippet',
      shortcut: '⌘⇧S',
      icon: PlusSquare,
      view: 'create-snippet',
    },
    {
      id: 'export-video',
      type: 'submenu',
      name: 'Export Video',
      description: 'Export your video',
      shortcut: '⌘E',
      icon: Download,
      view: 'export',
    },
    {
      id: 'record-screen',
      type: 'action',
      name: 'Record Screen',
      description: 'Start screen recording',
      shortcut: '⌘R',
      icon: Monitor,
      action: handlers.onRecord,
    },
    {
      id: 'help',
      type: 'action',
      name: 'Open Help Center',
      description: 'Browse help articles and tutorials',
      icon: HelpCircle,
      action: handlers.onHelp,
    },
    {
      id: 'shortcuts',
      type: 'action',
      name: 'Keyboard Shortcuts',
      description: 'View all shortcuts',
      shortcut: '?',
      icon: Keyboard,
      action: handlers.onShortcuts,
    },
    {
      id: 'settings',
      type: 'action',
      name: 'Settings',
      description: 'Open settings',
      shortcut: '⌘,',
      icon: Settings,
      action: handlers.onSettings,
    },
  ]
}

export function getExportCommands(handlers: {
  onBack: () => void
  onExportMp4: () => void
  onExportGif: () => void
}): Command[] {
  return [
    {
      id: 'export-back',
      type: 'action',
      name: 'Back',
      description: 'Return to commands',
      icon: ArrowLeft,
      action: handlers.onBack,
    },
    {
      id: 'export-mp4',
      type: 'action',
      name: 'Export as MP4',
      description: 'Download video as MP4',
      icon: Download,
      action: handlers.onExportMp4,
    },
    {
      id: 'export-gif',
      type: 'action',
      name: 'Export as GIF',
      description: 'Export as animated GIF',
      icon: Image,
      action: handlers.onExportGif,
    },
  ]
}
