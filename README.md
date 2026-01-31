# Command Palette (⌘K) — Clueso Design Engineer Take-Home

A modular command palette interface similar to those in modern AI and productivity tools. Open with **⌘K** (Mac) or **Ctrl+K** (Windows), search commands, create snippets in-palette, and insert snippet content into an editable surface.

Below: how to run, what’s included, **key UX decisions**, **tradeoffs**, and what I’d **ship later** (per the assignment README ask).

---

## How to run (submission)

```bash
npm install
npm run dev
```

Then open **http://localhost:5173** in your browser. Press **⌘K** (or **Ctrl+K**) to open the command palette.

*(No deployment required — runnable locally as per assignment.)*

---

## What’s included

- **Centered modal** above the page with search input and command list
- **Commands**: icon, name, optional description, optional shortcut; some open sub-views (Create Snippet form, Export sub-menu)
- **Search**: filters by name, description, and (for snippets) content; **clear empty state** when nothing matches
- **Selection**: **highlighted** row, **mouse** click and hover, **keyboard** ↑/↓ and Enter; Esc goes back or closes
- **Create Snippet**: ⌘K → search “Create Snippet” → **form inside the palette** (title, content, optional shortcut) → save → snippet is **immediately searchable**
- **Snippets as commands**: selecting a snippet **inserts its content into the “Script / Document” text area** (real editable surface)
- **Export sub-menu**: “Export Video” opens a sub-menu (Back, Export as MP4, Export as GIF) to show palette state change

---

## Key UX decisions

- **Single level of sub-view**: Only one step away from the main list (form or sub-menu). Esc or Back returns. Keeps the mental model simple and matches common ⌘K patterns.
- **Snippets in memory**: Stored in `localStorage` so they survive refresh. No backend; assignment allows mock/static data.
- **One editable surface**: A single text area represents “where the user is editing.” Insert appends at cursor. A real product would tie this to the actual editor.
- **Density**: One primary line per command with an optional description underneath — scannable but informative.

---

## Tradeoffs

- **Mock actions**: Commands like New Video, Record Screen, Help, Settings, and Export options don’t open real screens or APIs; they only close the palette (or go back). The focus is on the palette UX and the snippet flow; the assignment allows mock/static behavior.
- **No multi-level navigation**: Sub-menus are one level (e.g. Export). Deeper nesting could be added later with a view stack and breadcrumb.
- **Insert = append at cursor**: Snippet insertion doesn’t support “replace selection” or rich formatting; that would require editor integration.

---

## What I’d ship later

- Recent/frequent commands at the top  
- Grouped sections (e.g. “Actions”, “Snippets”) with optional headings  
- Snippet categories or tags  
- Real integration with Clueso’s video/doc editor and APIs  

---

## Stack

React 18, TypeScript, Vite, Tailwind CSS, Lucide React. State: React context + `useReducer`; no Redux.

---