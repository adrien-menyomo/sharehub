# ShareHub repository guidance

## Project shape

- This is a single-page React 19 prototype built with Vite 8 and the React plugin.
- `src/main.jsx` mounts the app in `StrictMode` at `#root`.
- `src/App.jsx` contains the complete application: static resources, in-memory borrowing requests, filtering, resource details, request submission, and approval/rejection actions.
- There is no backend, router, API client, authentication implementation, or persistent storage. Demo data is module-local, and mutations live in `App` component state.
- `src/App.css` is the main application stylesheet. `src/index.css` contains the Vite template base styles and remains imported by `src/main.jsx`; avoid assuming it controls the ShareHub design because `src/App.css` supplies the visible component styles.
- `vite.config.js` enables the React plugin and Vite devtools only during `vite` development/serve mode.

## Commands

Run commands from the repository root:

- Install dependencies: `npm install`
- Start the Vite dev server with hot reload: `npm run dev`
- Create a production build: `npm run build`
- Preview the production build locally: `npm run preview`
- Run the configured Oxlint checks: `npm run lint`

There is currently no test framework or test script in `package.json`, and no test files are present. Do not invent a test command; adding tests requires selecting and installing a runner first.

## State and UI conventions

- Preserve the app's existing prototype architecture unless a change explicitly requires introducing a backend or routing layer.
- Keep static seed data in module-level arrays such as `resources` and `initialRequests`.
- Use React state and functional state updates for user-visible mutations:
  - Resource search and category filtering derive `filteredResources` from `searchTerm`, `selectedCategory`, and `resources`.
  - Borrowing requests are stored in `requests` and added with a `Date.now()` ID.
  - Request status changes go through `updateRequestStatus`.
- Navigation is currently hash-based (`#home`, `#resources`, `#about`) rather than a React router.
- `request.status` is the source of both display text and CSS state classes. Status values currently use title case (`Pending`, `Approved`, `Rejected`) and CSS classes are lowercase (`pending`, `approved`, `rejected`), so keep that mapping intact.
- Date inputs enforce end-date selection through the `min` attribute; keep submission validation and return-date behavior consistent with the selected start date.
- The UI is a responsive, dark, in-place application with duplicated empty-state handling in the resource section: changes to filtering or empty states should avoid adding another inconsistent state branch.
- Component markup and CSS class names are currently colocated in `src/App.jsx` and `src/App.css`; use existing class names and responsive breakpoints unless adding a clearly separate component or style section.
