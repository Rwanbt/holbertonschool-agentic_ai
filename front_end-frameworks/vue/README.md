# Front-end Frameworks — Vue.js

Vue.js implementation of the **Agentic AI** landing page, built with Vite, JavaScript and Tailwind CSS.

This project is the Vue.js counterpart of the React application located in [`../react`](../react). It follows the same structure, functionality and user experience, while exploring how Vue.js solves the same problems with its own syntax and patterns.

## Tech stack

- [Vue.js 3](https://vuejs.org/) (Composition API, Single File Components)
- [Vite](https://vite.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Lucide Vue](https://lucide.dev/guide/packages/lucide-vue-next) (`lucide-vue-next`)
- [Bootstrap Icons](https://icons.getbootstrap.com/)
- [ESLint](https://eslint.org/) with `eslint-plugin-vue`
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
| `npm run build` | Build the application for production into `dist/`. |
| `npm run preview` | Preview the production build locally. |
| `npm run deploy` | Build the app and publish `dist/` to the `front_end-frameworks/vue` subfolder of the `gh-pages` branch. |

## Project structure

```text
vue/
├── public/             # Static assets served as-is
├── src/
│   ├── global.css      # Tailwind CSS entry point
│   ├── App.vue         # Root (temporary homepage) component
│   └── main.js         # Application bootstrap
├── eslint.config.js    # Flat ESLint configuration
├── index.html          # HTML entry point
├── package.json
└── vite.config.js      # Vite, Tailwind and dev server configuration
```

## Deployment

The repository hosts several framework implementations side by side. To avoid overwriting the React application, `vite.config.js` sets `base: "./"` and the deploy script publishes the build into a dedicated subfolder:

```bash
npm run deploy
```

The application is then available under `front_end-frameworks/vue` on the `gh-pages` branch.

## Requirements checklist

- [x] Vue.js with Vite, JavaScript only
- [x] Tailwind CSS
- [x] Lucide Vue (`lucide-vue-next`)
- [x] Bootstrap Icons
- [x] ESLint (`lint` and `fix` scripts)
- [x] `src/global.css` imported in `src/main.js`
- [x] `bootstrap-icons/font/bootstrap-icons.css` imported in `src/main.js`
- [x] Development server on port `3000`, host `0.0.0.0`
- [x] Production build and GitHub Pages deployment
- [x] No inline styles, no external CSS framework besides Tailwind CSS
