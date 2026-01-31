import type { LucideIcon } from 'lucide-react'

export type PaletteView = 'main' | 'create-snippet' | 'export'

export interface Snippet {
  id: string
  title: string
  content: string
  shortcut?: string
  createdAt: number
}

export interface BaseCommand {
  id: string
  name: string
  description?: string
  shortcut?: string
  icon: LucideIcon
}

export interface ActionCommand extends BaseCommand {
  type: 'action'
  action: () => void
}

export interface SubMenuCommand extends BaseCommand {
  type: 'submenu'
  view: PaletteView
}

export interface SnippetCommand extends BaseCommand {
  type: 'snippet'
  snippetId: string
  content: string
}

export type Command = ActionCommand | SubMenuCommand | SnippetCommand

export function isSnippetCommand(cmd: Command): cmd is SnippetCommand {
  return cmd.type === 'snippet'
}

export function isSubMenuCommand(cmd: Command): cmd is SubMenuCommand {
  return cmd.type === 'submenu'
}
