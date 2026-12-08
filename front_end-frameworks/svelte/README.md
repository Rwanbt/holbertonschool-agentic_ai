# Front-end Frameworks — Svelte

Svelte implementation of the **Agentic AI** landing page, built with Vite, JavaScript and Tailwind CSS.

This project is the Svelte counterpart of the React application located in [`../react`](../react) and the Vue.js application located in [`../vue`](../vue). It preserves the same structure, content, functionality, responsive behaviour and user experience, while using Svelte syntax and patterns.

## Tech stack

- [Svelte 5](https://svelte.dev/) — runes, components and reactive rendering
- [Vite](https://vite.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Lucide Svelte](https://lucide.dev/guide/packages/lucide-svelte) (`@lucide/svelte`)
- [Bootstrap Icons](https://icons.getbootstrap.com/)
- [ESLint](https://eslint.org/) with `eslint-plugin-svelte`
- [Vitest](https://vitest.dev/) and [Svelte Testing Library](https://testing-library.com/docs/svelte-testing-library/intro)
- [gh-pages](https://github.com/tschaub/gh-pages)

## Application sections

- Header with navigation and enrollment call-to-action
- Hero with headline, CTAs and statistics
- About with a comparison between traditional and agentic AI, plus a 4-step process
- Features grid rendered from `src/data/features.js`
- Insights grid loaded asynchronously from `src/services/insightsService.js`
- Contact section with validated form and simulated submission
- Footer with navigation, external links and social icons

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
│   ├── components/
│   │   ├── cards/
│   │   │   ├── FeatureCard.svelte
│   │   │   ├── InsightCard.svelte
│   │   │   └── StatCard.svelte
│   │   ├── layout/
│   │   │   ├── Footer.svelte
│   │   │   └── Header.svelte
│   │   ├── sections/
│   │   │   ├── About.svelte
│   │   │   ├── Contact.svelte
│   │   │   ├── Features.svelte
│   │   │   ├── Hero.svelte
│   │   │   └── Insights.svelte
│   │   └── ui/
│   │       ├── Brand.svelte
│   │       ├── Button.svelte
│   │       ├── SectionBadge.svelte
│   │       ├── SectionTitle.svelte
│   │       └── SocialLink.svelte
│   ├── data/
│   │   ├── features.js
│   │   ├── insights.js
│   │   └── steps.js
│   ├── services/
│   │   └── insightsService.js
│   ├── App.svelte                  # Root component
│   ├── App.test.js                 # Landing page smoke tests
│   ├── global.css                  # Tailwind CSS entry point
│   └── main.js                     # Application bootstrap
├── eslint.config.js                # Flat ESLint configuration
├── index.html                      # HTML entry point
├── jsconfig.json                   # Editor and type-checking configuration
├── package.json
├── svelte.config.js                # Svelte configuration
├── vite.config.js                  # Vite, Tailwind and dev server configuration
├── vitest.config.js                # Vitest and Svelte Testing Library configuration
└── README.md
```

## Svelte implementation notes

- `App.svelte` replaces `App.jsx`.
- `main.js` mounts the application with Svelte's `mount()` function.
- Component props use `$props()`.
- Local state uses `$state()`, while derived validation values use `$derived()`.
- Lists use `{#each}` blocks and conditionals use `{#if}` blocks.
- Form inputs use `bind:value` and the form handles `onsubmit`.
- The Insights section loads its data in `onMount()` and cleans up with the returned function.
- Reusable UI, card, layout and section components remain separated, exactly like the React and Vue.js versions.
- Data and service files stay independent from the UI components.

## React → Vue.js → Svelte quick comparison

| Concept | React | Vue.js | Svelte |
| --- | --- | --- | --- |
| Root component | `App.jsx` | `App.vue` | `App.svelte` |
| Bootstrap | `main.jsx` + `createRoot` | `main.js` + `createApp` | `main.js` + `mount` |
| Template syntax | JSX | `<template>` | Svelte markup |
| Props | `{ title }` | `defineProps()` | `$props()` |
| Local state | `useState` | `ref` / `reactive` | `$state()` |
| Computed values | Derived in render body | `computed` | `$derived()` |
| Lifecycle | `useEffect` | `onMounted` | `onMount` |
| Conditionals | `&&` / ternary | `v-if` | `{#if}` |
| Lists | `array.map()` | `v-for` | `{#each}` |
| Two-way binding | controlled inputs | `v-model` | `bind:value` |
| Events | `onClick` / `onChange` | `@click` / `@input` | `onclick` / `oninput` |
| Component passed as prop | Component reference | `<component :is>` | `<Icon />` |

## Deployment

The repository hosts several framework implementations side by side. To avoid overwriting the React and Vue.js applications, `vite.config.js` sets `base: "./"` and the deploy script publishes the build into a dedicated subfolder:

```bash
npm run deploy
```

The application is then available at:

```text
https://rwanbt.github.io/holbertonschool-agentic_ai/front_end-frameworks/svelte/
```

## Requirements checklist

- [x] Svelte with Vite, JavaScript only
- [x] Svelte Single File Components (`.svelte`)
- [x] Tailwind CSS
- [x] Lucide Svelte (`@lucide/svelte`)
- [x] Bootstrap Icons
- [x] ESLint (`lint` and `fix` scripts)
- [x] Vitest test suite
- [x] `src/global.css` imported in `src/main.js`
- [x] `bootstrap-icons/font/bootstrap-icons.css` imported in `src/main.js`
- [x] Development server on port `3000`, host `0.0.0.0`
- [x] Production build and GitHub Pages deployment
- [x] No inline styles, no external CSS framework besides Tailwind CSS
- [x] Same content, sections, interactions and responsive behaviour as the React version
