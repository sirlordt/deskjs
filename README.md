# DeskJS

Vanilla SPA with TypeScript and Vite. No frameworks.

## Requirements

- Node.js >= 18
- npm >= 9

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Open `http://localhost:5173` in the browser.

## Production build

```bash
npm run build
```

Generated files are placed in `dist/`.

## Build preview

```bash
npm run preview
```

## SDD (Spec Driven Development)

The project follows an SDD workflow where specs are the source of truth.

### Structure

```
specs/
├── _template/           <- templates for new features
├── router/              <- feature: SPA router
│   ├── 01_requirement.md   <- WHAT (narrative, acceptance criteria)
│   ├── 02_design.md        <- HOW (technical decisions, interfaces)
│   ├── 03_implementation.md<- WHERE (files, status, notes)
│   └── 04_test.md          <- VALIDATION (cases, results)
└── pages/
    ├── home/
    └── about/
```

### Workflow for a new feature

1. Copy `specs/_template/` to `specs/<feature>/`
2. Write `requirement.md` -- define what is needed
3. Write `design.md` -- define how it will be solved
4. Implement the code in `src/`
5. Update `implementation.md` with affected files and status
6. Write tests in `tests/` based on `test.md`
7. Check off status checkboxes in `requirement.md`

## Debug with Chrome DevTools MCP

1. Start the dev server: `npm run dev`
2. From Claude Code, use the Chrome DevTools MCP:

```
mcp__chrome-devtools__navigate_page  ->  url: "http://localhost:5173"
mcp__chrome-devtools__take_screenshot  ->  capture of current state
mcp__chrome-devtools__evaluate_script  ->  run JS in the console
mcp__chrome-devtools__list_console_messages  ->  view logs
```

Source maps are enabled, so TypeScript can be debugged directly in the Sources panel.
