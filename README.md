# Resume Forge

AI-powered, **JSON-driven** resume builder. One document object is the single
source of truth; the UI renders from it, AI edits mutate it, and exports read
from it. Built with a clean, layered architecture.

## Architecture

Strictly unidirectional data flow:

```
UI dispatches a Command  →  reducer makes a new immutable doc
(snapshotting the old one as a Memento)  →  Observer (React) re-renders
```

| Layer | Folder | Responsibility | Pattern |
|-------|--------|----------------|---------|
| Domain | `src/domain` | Schema, factories, validation, scoring — pure, no React/IO | — |
| Store | `src/store` | Reducer + action commands + history | Flux · Command · Memento |
| Services | `src/services` | AI calls, persistence — all IO isolated | Adapter / Repository |
| Strategies | `src/strategies` | Templates, exporters — pluggable registries | Strategy |
| State | `src/state` | Context provider + `useResume()` hook | Observer |
| UI | `src/ui` | Presentational components only | — |

The single source of truth is a **store**, deliberately *not* a Singleton:
the store gives one canonical document while keeping React re-renders, undo/redo,
testability, and mockable IO — none of which a Singleton provides.

## File map

```
src/
├── main.jsx                  React entry
├── App.jsx                   Composition root (Provider + Shell)
├── domain/
│   ├── sections.js           SECTION_META, SKILL_CATS, ACCENTS
│   ├── immutable.js          clone, setIn, has
│   ├── document.js           emptyDoc, normalize, blankItem
│   ├── validation.js         validate()
│   ├── scoring.js            scoreResume()  (ATS heuristic)
│   └── seed.js               initial document
├── store/
│   ├── actions.js            Action types (the Command vocabulary)
│   └── reducer.js            reducer + Memento history
├── services/
│   ├── aiService.js          LLM edit/parse → applies edit ops
│   └── storageRepository.js  localStorage persistence
├── strategies/
│   ├── templates.js          template registry
│   └── exporters.js          json / docx / pdf exporters
├── state/
│   └── ResumeContext.jsx     ResumeProvider + useResume()
├── ui/
│   ├── Editable.jsx          inline contentEditable cell
│   ├── sectionRenderers.jsx  sectionId → renderer registry
│   ├── Preview.jsx           the rendered resume
│   ├── ControlPanel.jsx      left sidebar container (builds the view-model)
│   ├── Shell.jsx             layout
│   └── panel/                AiTab, EditTab, DesignTab, ExportTab, JsonTab
└── styles/
    └── styles.js             global CSS (string; also embedded in PDF export)
```

## Getting started

```bash
npm install
npm run dev          # app at http://localhost:5173
```

### Enabling AI edits (the “Update resume” button)

The browser must NOT call Anthropic directly (that would expose your key and
hit CORS). A tiny proxy holds the key and forwards requests. In a second
terminal:

```bash
npm i express cors                       # one-time, dev deps for the proxy
cp .env.example .env                      # then put your key in .env
ANTHROPIC_API_KEY=sk-ant-... npm run proxy
```

Vite forwards `/api/*` to the proxy in dev (see `vite.config.js`). For
production, deploy `server/proxy.js` (or an equivalent serverless function) and
point `VITE_AI_ENDPOINT` at it. Everything else — editing, templates, scoring,
PDF/DOCX/JSON export, undo/redo — works without the proxy.

## Packages

- Runtime: `react`, `react-dom` (the app has no other runtime deps).
- Dev: `vite`, `@vitejs/plugin-react`.
- Proxy only: `express`, `cors`.

## Extending

- **New section type** → add to `domain/sections.js` and a renderer in
  `ui/sectionRenderers.jsx`.
- **New template** → add to `strategies/templates.js` (and handle the layout in
  `Preview.jsx` if it's a new layout kind).
- **New export format** → add an entry to `strategies/exporters.js`.
- **Swap state lib** → the store is plain reducer + Context; moving to Zustand
  or Redux Toolkit only touches `store/` and `state/`.
