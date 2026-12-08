# Front-end Frameworks — Svelte

Svelte implementation of the **Agentic AI** landing page, built with Vite, JavaScript and Tailwind CSS.

This project is the Svelte counterpart of the React application located in [`../react`](../react) and the Vue.js application located in [`../vue`](../vue). It preserves the same structure, content, functionality and user experience, while using Svelte syntax and patterns.

> This first step only sets up the project foundation. `src/App.svelte` contains a temporary homepage whose only purpose is to verify that Vite, Tailwind CSS, Lucide Svelte and Bootstrap Icons are correctly configured. It will be replaced by the real Agentic AI interface in the next tasks.

## Tech stack

- [Svelte 5](https://svelte.dev/) — runes, components and reactive rendering
- [Vite](https://vite.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Lucide Svelte](https://lucide.dev/guide/packages/lucide-svelte) (`@lucide/svelte`)
- [Bootstrap Icons](https://icons.getbootstrap.com/)
- [ESLint](https://eslint.org/) with `eslint-plugin-svelte`
- [Vitest](https://vitest.dev/) and [Svelte Testing Library](https://testing-library.com/docs/svelte-testing-library/intro)
- [gh-pages](https://github.com/tschaub/gh-pages)

## Getting started

```bash
npm install
npm run dev
```

The development server runs on [http://localhost:3000](http://localhost:3000) and listens on `0.0.0.0`, so it is also reachable from other devices on the local network.

## Available scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server on port `3000`. |
| `npm run lint` | Run ESLint over the project. |
| `npm run fix` | Run ESLint and automatically fix what can be fixed. |
| `npm test` | Run the Vitest test suite once. |
| `npm run test:watch` | Run Vitest in watch mode. |
| `npm run build` | Build the application for production into `dist/`. |
| `npm run preview` | Preview the production build locally. |
| `npm run deploy` | Build the app and publish `dist/` to the `front_end-frameworks/svelte` subfolder of the `gh-pages` branch. |

## Project structure

```text
svelte/
├── src/
│   ├── App.svelte                 # Root component (temporary homepage)
│   ├── App.test.js                # Setup smoke test
│   ├── global.css                 # Tailwind CSS entry point
│   └── main.js                    # Application bootstrap
├── eslint.config.js               # Flat ESLint configuration
├── index.html                     # HTML entry point
├── jsconfig.json                  # Editor and type-checking configuration
├── package.json
├── svelte.config.js               # Svelte configuration
├── vite.config.js                 # Vite, Tailwind and dev server configuration
├── vitest.config.js               # Vitest and Svelte Testing Library configuration
└── README.md
```

## Configuration notes

- `vite.config.js` sets `base: "./"` so the build works from a GitHub Pages subfolder.
- The Vite dev server uses `host: "0.0.0.0"` and `port: 3000`.
- Tailwind CSS is enabled through the `@tailwindcss/vite` plugin and imported with `@import "tailwindcss";` in `src/global.css`.
- `src/global.css` and `bootstrap-icons/font/bootstrap-icons.css` are imported in `src/main.js`.
- Lucide icons are imported from `@lucide/svelte` directly inside Svelte components.
- Bootstrap Icons are used with `<i class="bi bi-...">` classes.
- No inline styles are used; all styling comes from Tailwind CSS utility classes.

## Deployment

The repository hosts several framework implementations side by side. To avoid overwriting the React and Vue.js applications, the deploy script publishes the Svelte build into a dedicated subfolder:

```bash
npm run deploy
```

The application is then available at:

```text
https://rwanbt.github.io/holbertonschool-agentic_ai/front_end-frameworks/svelte/
```

## React → Vue.js → Svelte quick comparison

| Concept | React | Vue.js | Svelte |
| --- | --- | --- | --- |
| Root component | `App.jsx` | `App.vue` | `App.svelte` |
| Bootstrap | `main.jsx` + `createRoot` | `main.js` + `createApp` | `main.js` + `mount` |
| Template syntax | JSX | `<template>` | Svelte markup |
| Props | `{ title }` | `defineProps()` | `$props()` |
| Local state | `useState` | `ref` / `reactive` | `$state()` |
| Lifecycle | `useEffect` | `onMounted` | `onMount` |
| Conditionals | `&&` / ternary | `v-if` | `{#if}` |
| Lists | `array.map()` | `v-for` | `{#each}` |
| Two-way binding | controlled inputs | `v-model` | `bind:value` |
| Events | `onClick` | `@click` | `onclick` |

## Requirements checklist

- [x] Svelte with Vite, JavaScript only
- [x] Svelte Single File Components (`.svelte`)
- [x] Tailwind CSS
- [x] Lucide Svelte (`@lucide/svelte`)
- [x] Bootstrap Icons
- [x] ESLint (`lint` and `fix` scripts)
- [x] Vitest test script
- [x] `src/global.css` imported in `src/main.js`
- [x] `bootstrap-icons/font/bootstrap-icons.css` imported in `src/main.js`
- [x] Development server on port `3000`, host `0.0.0.0`
- [x] Production build and GitHub Pages deployment
- [x] No inline styles, no external CSS framework besides Tailwind CSS
- [x] Temporary homepage with title, subtitle, Lucide icon and Tailwind styling
