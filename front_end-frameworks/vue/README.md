# Front-end Frameworks - Vue.js

Vue.js implementation of the **Agentic AI** landing page, built with Vite, JavaScript and Tailwind CSS.

This project is the Vue.js counterpart of the React application located in [`../react`](../react). It preserves the same structure, content, functionality, responsive behaviour and user experience, while using Vue.js syntax and patterns.

## Tech stack

- [Vue.js 3](https://vuejs.org/) - Composition API and Single File Components
- [Vite](https://vite.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Lucide Vue](https://lucide.dev/guide/packages/lucide-vue-next) (`lucide-vue-next`)
- [Bootstrap Icons](https://icons.getbootstrap.com/)
- [ESLint](https://eslint.org/) with `eslint-plugin-vue`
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
| `npm run build` | Build the application for production into `dist/`. |
| `npm run preview` | Preview the production build locally. |
| `npm run deploy` | Build the app and publish `dist/` to the `front_end-frameworks/vue` subfolder of the `gh-pages` branch. |

## Project structure

```text
vue/
├── public/                       # Static assets served as-is
├── src/
│   ├── components/
│   │   ├── cards/
│   │   │   ├── FeatureCard.vue
│   │   │   ├── InsightCard.vue
│   │   │   └── StatCard.vue
│   │   ├── layout/
│   │   │   ├── Footer.vue
│   │   │   └── Header.vue
│   │   ├── sections/
│   │   │   ├── About.vue
│   │   │   ├── Contact.vue
│   │   │   ├── Features.vue
│   │   │   ├── Hero.vue
│   │   │   └── Insights.vue
│   │   └── ui/
│   │       ├── Brand.vue
│   │       ├── Button.vue
│   │       ├── SectionBadge.vue
│   │       ├── SectionTitle.vue
│   │       └── SocialLink.vue
│   ├── data/
│   │   ├── features.js
│   │   ├── insights.js
│   │   └── steps.js
│   ├── services/
│   │   └── insightsService.js
│   ├── App.vue                   # Root component
│   ├── global.css                # Tailwind CSS entry point
│   └── main.js                   # Application bootstrap
├── eslint.config.js              # Flat ESLint configuration
├── index.html                    # HTML entry point
├── package.json
└── vite.config.js                # Vite, Tailwind and dev server configuration
```

## React → Vue.js migration notes

| React | Vue.js |
| --- | --- |
| `App.jsx` / `main.jsx` | `App.vue` / `main.js` |
| JSX | `<template>` in Single File Components |
| `className` | `class` |
| `htmlFor` | `for` |
| Props (`{ title }`) | `defineProps({ title: String })` |
| `children` | `<slot />` |
| `useState` | `ref` / `reactive` |
| `useEffect` | `onMounted` / `onBeforeUnmount` |
| `array.map()` | `v-for` |
| `condition && <p>` | `v-if` / `v-else-if` / `v-else` |
| `onClick` / `onChange` | `@click` / `@input` |
| Controlled inputs (`value` + `onChange`) | `v-model` |
| `onSubmit` + `preventDefault()` | `@submit.prevent` |
| Component passed as a prop | `<component :is="icon" />` |
| Computed values in the render body | `computed` |

## Deployment

The repository hosts several framework implementations side by side. To avoid overwriting the React application, `vite.config.js` sets `base: "./"` and the deploy script publishes the build into a dedicated subfolder:

```bash
npm run deploy
```

The application is then available at:

```text
https://rwanbt.github.io/holbertonschool-agentic_ai/front_end-frameworks/vue/
```

## Requirements checklist

- [x] Vue.js with Vite, JavaScript only
- [x] Vue Single File Components (`.vue`)
- [x] Tailwind CSS
- [x] Lucide Vue (`lucide-vue-next`)
- [x] Bootstrap Icons
- [x] ESLint (`lint` and `fix` scripts)
- [x] `src/global.css` imported in `src/main.js`
- [x] `bootstrap-icons/font/bootstrap-icons.css` imported in `src/main.js`
- [x] Development server on port `3000`, host `0.0.0.0`
- [x] Production build and GitHub Pages deployment
- [x] No inline styles, no external CSS framework besides Tailwind CSS
- [x] Same content, sections and interactions as the React version
