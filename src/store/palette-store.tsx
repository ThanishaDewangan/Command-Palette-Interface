import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useReducer,
  type ReactNode,
} from 'react'
import type { Command, PaletteView, Snippet } from '../types/command-palette'
import { isSnippetCommand, isSubMenuCommand } from '../types/command-palette'
import { loadSnippets, saveSnippets, buildStaticCommands } from '../data/initial-commands'
import { FileText } from 'lucide-react'

export interface PaletteState {
  isOpen: boolean
  viewStack: PaletteView[]
  query: string
  selectedIndex: number
  commands: Command[]
  snippets: Snippet[]
  toast: string | null
  insertTarget: ((text: string) => void) | null
}

type PaletteAction =
  | { type: 'OPEN' }
  | { type: 'CLOSE' }
  | { type: 'SET_QUERY'; payload: string }
  | { type: 'SET_SELECTED_INDEX'; payload: number }
  | { type: 'NAVIGATE_BACK' }
  | { type: 'PUSH_VIEW'; payload: PaletteView }
  | { type: 'SAVE_SNIPPET'; payload: Omit<Snippet, 'id' | 'createdAt'> }
  | { type: 'DISMISS_TOAST' }
  | { type: 'SET_INSERT_TARGET'; payload: ((text: string) => void) | null }
  | { type: 'REBUILD_COMMANDS' }

function filterCommands(commands: Command[], query: string): Command[] {
  const q = query.trim().toLowerCase()
  if (!q) return commands
  return commands.filter((cmd) => {
    const name = cmd.name.toLowerCase()
    const desc = (cmd.description ?? '').toLowerCase()
    const content = isSnippetCommand(cmd) ? cmd.content.toLowerCase() : ''
    return name.includes(q) || desc.includes(q) || content.includes(q)
  })
}

function getFilteredCommands(commands: Command[], query: string): Command[] {
  return filterCommands(commands, query)
}

function buildCommandsFromSnippets(snippets: Snippet[]): Command[] {
  return snippets.map((s) => ({
    id: `snippet-${s.id}`,
    type: 'snippet' as const,
    name: s.title,
    description: 'Insert snippet',
    shortcut: s.shortcut,
    icon: FileText,
    snippetId: s.id,
    content: s.content,
  }))
}

function paletteReducer(state: PaletteState, action: PaletteAction): PaletteState {
  switch (action.type) {
    case 'OPEN':
      return {
        ...state,
        isOpen: true,
        viewStack: ['main'],
        query: '',
        selectedIndex: 0,
      }
    case 'CLOSE':
      return {
        ...state,
        isOpen: false,
        viewStack: ['main'],
        toast: null,
      }
    case 'SET_QUERY':
      return {
        ...state,
        query: action.payload,
        selectedIndex: 0,
      }
    case 'SET_SELECTED_INDEX':
      return { ...state, selectedIndex: action.payload }
    case 'NAVIGATE_BACK':
      if (state.viewStack.length <= 1) return state
      return {
        ...state,
        viewStack: state.viewStack.slice(0, -1),
        selectedIndex: 0,
      }
    case 'PUSH_VIEW':
      return {
        ...state,
        viewStack: [...state.viewStack, action.payload],
        selectedIndex: 0,
      }
    case 'SAVE_SNIPPET': {
      const newSnippet: Snippet = {
        ...action.payload,
        id: `snippet-${Date.now()}`,
        createdAt: Date.now(),
      }
      const nextSnippets = [...state.snippets, newSnippet]
      saveSnippets(nextSnippets)
      return {
        ...state,
        snippets: nextSnippets,
        viewStack: ['main'],
        toast: 'Snippet saved',
      }
    }
    case 'DISMISS_TOAST':
      return { ...state, toast: null }
    case 'SET_INSERT_TARGET':
      return { ...state, insertTarget: action.payload }
    case 'REBUILD_COMMANDS':
      return { ...state }
    default:
      return state
  }
}

const initialState: PaletteState = {
  isOpen: false,
  viewStack: ['main'],
  query: '',
  selectedIndex: 0,
  commands: [],
  snippets: loadSnippets(),
  toast: null,
  insertTarget: null,
}

const PaletteContext = createContext<{
  state: PaletteState
  dispatch: React.Dispatch<PaletteAction>
  filteredCommands: Command[]
  open: () => void
  close: () => void
  setQuery: (q: string) => void
  setSelectedIndex: (i: number) => void
  navigateBack: () => void
  pushView: (view: PaletteView) => void
  saveSnippet: (snippet: Omit<Snippet, 'id' | 'createdAt'>) => void
  executeCommand: (cmd: Command) => void
  registerInsertTarget: (fn: (text: string) => void) => () => void
  dismissToast: () => void
} | null>(null)

export function PaletteProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(paletteReducer, initialState)

  const insertSnippet = useCallback((content: string) => {
    state.insertTarget?.(content)
  }, [state.insertTarget])

  const allCommands = useMemo(() => {
    const staticCommands = buildStaticCommands({
      onNewVideo: () => {},
      onNewDoc: () => {},
      onRecord: () => {},
      onHelp: () => {},
      onShortcuts: () => {},
      onSettings: () => {},
    })
    const snippetCommands = buildCommandsFromSnippets(state.snippets)
    return [...staticCommands, ...snippetCommands]
  }, [state.snippets])

  const filteredCommands = useMemo(
    () => getFilteredCommands(allCommands, state.query),
    [allCommands, state.query]
  )

  const open = useCallback(() => dispatch({ type: 'OPEN' }), [])
  const close = useCallback(() => dispatch({ type: 'CLOSE' }), [])
  const setQuery = useCallback((q: string) => dispatch({ type: 'SET_QUERY', payload: q }), [])
  const setSelectedIndex = useCallback((i: number) => dispatch({ type: 'SET_SELECTED_INDEX', payload: i }), [])
  const navigateBack = useCallback(() => dispatch({ type: 'NAVIGATE_BACK' }), [])
  const pushView = useCallback((view: PaletteView) => dispatch({ type: 'PUSH_VIEW', payload: view }), [])
  const saveSnippet = useCallback((snippet: Omit<Snippet, 'id' | 'createdAt'>) => {
    dispatch({ type: 'SAVE_SNIPPET', payload: snippet })
  }, [])

  const executeCommand = useCallback(
    (cmd: Command) => {
      if (isSubMenuCommand(cmd)) {
        dispatch({ type: 'PUSH_VIEW', payload: cmd.view })
        return
      }
      if (isSnippetCommand(cmd)) {
        insertSnippet(cmd.content)
        dispatch({ type: 'CLOSE' })
        return
      }
      if (cmd.type === 'action' && cmd.action) {
        cmd.action()
        dispatch({ type: 'CLOSE' })
      }
    },
    [insertSnippet]
  )

  const registerInsertTarget = useCallback((fn: (text: string) => void) => {
    dispatch({ type: 'SET_INSERT_TARGET', payload: fn })
    return () => dispatch({ type: 'SET_INSERT_TARGET', payload: null })
  }, [])

  const dismissToast = useCallback(() => dispatch({ type: 'DISMISS_TOAST' }), [])

  const value = useMemo(
    () => ({
      state,
      dispatch,
      filteredCommands,
      open,
      close,
      setQuery,
      setSelectedIndex,
      navigateBack,
      pushView,
      saveSnippet,
      executeCommand,
      registerInsertTarget,
      dismissToast,
    }),
    [
      state,
      filteredCommands,
      open,
      close,
      setQuery,
      setSelectedIndex,
      navigateBack,
      pushView,
      saveSnippet,
      executeCommand,
      registerInsertTarget,
      dismissToast,
    ]
  )

  return <PaletteContext.Provider value={value}>{children}</PaletteContext.Provider>
}

export function usePalette() {
  const ctx = useContext(PaletteContext)
  if (!ctx) throw new Error('usePalette must be used within PaletteProvider')
  return ctx
}
