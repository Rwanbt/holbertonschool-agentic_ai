# Framework analysis: React, Vue.js and Svelte implementations

This document compares the three implementations of the Agentic AI landing page built during this curriculum. The React version lives in `front_end-frameworks/react/`, the Vue.js version lives in `front_end-frameworks/vue/`, and the Svelte version lives in `front_end-frameworks/svelte/`. All three applications share the same sections, content, Tailwind CSS design, icons, interactions and deployment target. The comparison below is based on the actual source code of the projects rather than on documentation definitions alone.

## Components

React components in this project are JavaScript functions that return JSX. For example, `front_end-frameworks/react/src/components/cards/FeatureCard.jsx` declares a function with destructured props and returns a single article element:

```jsx
export default function FeatureCard({ icon: Icon, title, description }) {
  return (
    <article className="...">
      <Icon className="w-5 h-5" aria-hidden="true" />
      <h3 className="text-sm font-bold">{title}</h3>
      <p className="-mt-3 text-sm text-slate-500">{description}</p>
    </article>
  );
}
```

Vue components are Single File Components. Each `.vue` file contains a `<script setup>` block and a `<template>` block. The same card is implemented in `front_end-frameworks/vue/src/components/cards/FeatureCard.vue`:

```vue
<script setup>
defineProps({
  icon: { type: [Object, Function], required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
});
</script>

<template>
  <article class="...">
    <component :is="icon" class="w-5 h-5" aria-hidden="true" />
    <h3 class="text-sm font-bold">{{ title }}</h3>
    <p class="-mt-3 text-sm text-slate-500">{{ description }}</p>
  </article>
</template>
```

Svelte components are `.svelte` files that combine a `<script>` block and markup in a single file. The Svelte card is `front_end-frameworks/svelte/src/components/cards/FeatureCard.svelte`:

```svelte
<script>
  let { icon: Icon, title, description } = $props();
</script>

<article class="...">
  <Icon class="w-5 h-5" aria-hidden="true" />
  <h3 class="text-sm font-bold">{title}</h3>
  <p class="-mt-3 text-sm text-slate-500">{description}</p>
</article>
```

The similarities are significant. All three frameworks organize the interface as a tree of reusable components, support one component per file, and use one-way data flow from parent to child. The folder taxonomy is identical in all three projects, with `components/ui`, `components/cards`, `components/layout` and `components/sections`. The migration could therefore preserve the architecture almost file for file.

The differences are in how a component is expressed and executed. React components are plain JavaScript functions that run again on every render. Vue components separate script and template inside a Single File Component and use explicit APIs such as `defineProps`, `ref`, `computed` and `onMounted`. Svelte components are compiled at build time into efficient JavaScript that updates the DOM directly, without a virtual DOM. Svelte 5 makes reactivity explicit inside the component with runes such as `$props()`, `$state()` and `$derived()`. React favours immutable state and re-rendering, Vue tracks reactive dependencies through proxies, and Svelte relies on compiler-generated reactivity.

## Templates

The React project uses JSX. Markup is written inside JavaScript, attributes use camelCase names such as `className` and `htmlFor`, and dynamic values are inserted with curly braces. List rendering is expressed with `Array.prototype.map`, as in `Features.jsx`:

```jsx
{features.map((feature) => (
  <FeatureCard
    key={feature.title}
    icon={feature.icon}
    title={feature.title}
    description={feature.description}
  />
))}
```

The Vue project uses HTML-based templates with directives. The same list is written with `v-for` in `Features.vue`:

```vue
<FeatureCard
  v-for="feature in features"
  :key="feature.title"
  :icon="feature.icon"
  :title="feature.title"
  :description="feature.description"
/>
```

The Svelte project uses Svelte markup with block syntax. The same list is written with `{#each}` in `Features.svelte`:

```svelte
{#each features as feature (feature.title)}
  <FeatureCard
    icon={feature.icon}
    title={feature.title}
    description={feature.description}
  />
{/each}
```

All three templates keep the same HTML structure and Tailwind class strings. The main difference is the syntax used to express logic. JSX embeds JavaScript expressions directly in the markup. Vue uses directives such as `v-if`, `v-for` and `v-model`. Svelte uses block constructs such as `{#if}`, `{:else}` and `{#each}`, plus event attributes such as `onsubmit` and `oninput`.

A concrete example is the dynamic class of `SectionTitle`. React computes a `classes` string in the function body and applies it with `className={classes}`. Vue keeps the three possible class strings in a `computed` property and binds it with `:class="classes"`. Svelte computes the value with `$derived()` and applies it with `class={classes}`. The output is the same, but the logic lives in different places depending on the framework's reactivity model.

## Props

React props are function arguments. `Button.jsx` receives `children`, `href` and a defaulted `variant`:

```jsx
export default function Button({ children, href, variant = "primary" }) {
  const styles = { primary: "...", secondary: "...", header: "..." };
  const external = href.startsWith("https://") || href.startsWith("http://");
  return (
    <a className={styles[variant]} href={href}>
      {children}
    </a>
  );
}
```

Vue props are declared explicitly with `defineProps`. Children are provided through the default slot:

```js
const props = defineProps({
  href: { type: String, required: true },
  variant: { type: String, default: "primary" },
});
```

```vue
<a :class="styles[variant]" :href="href">
  <slot />
</a>
```

Svelte props are declared with `$props()`. In Svelte 5, children are passed as a snippet and rendered with `{@render children()}`:

```svelte
<script>
  let { href, variant = "primary", children } = $props();
</script>

<a class={styles[variant]} href={href}>
  {@render children()}
</a>
```

The similarities are one-way data flow, parent ownership of data, default values, reusable interfaces and component composition. `StatCard` receives `value` and `label` in every version. `InsightCard` receives `category`, `title`, `description`, `image` and `index`. `SectionBadge` wraps arbitrary content.

The differences are mostly declaration and rendering. React props are plain arguments without built-in runtime validation. Vue props are declared contracts with type checks and required flags. Svelte props are destructured from `$props()` and can also declare defaults directly in the destructuring pattern. React uses `children` as a prop, Vue uses slots, and Svelte 5 uses snippets. React renders a component passed as a prop with a capitalized variable, Vue uses `<component :is>`, and Svelte renders the component directly as `<Icon />`. Svelte also uses `<svelte:element this={level}>` for dynamic HTML tags, which replaces React's `const Tag = level` and Vue's `<component :is="level">`.

## State management

React state in this application is local and hook-based. `Contact.jsx` uses `useState` for the form object, the sending flag and the feedback message, and `useRef` for the feedback timer:

```jsx
const [form, setForm] = useState(initialForm);
const [sending, setSending] = useState(false);
const [feedback, setFeedback] = useState(defaultFeedback);
const feedbackTimer = useRef(null);
```

Updates are immutable. `handleChange` copies the previous form object before changing one field:

```jsx
setForm((previous) => ({ ...previous, [name]: value }));
```

Vue state uses `reactive`, `ref` and `computed`. `Contact.vue` declares the form as a reactive object and the other values as refs:

```js
const form = reactive({ ...initialForm });
const sending = ref(false);
const feedback = ref(defaultFeedback);
const feedbackTimer = ref(null);

const nameValid = computed(() => form.name.trim().length >= 2);
const valid = computed(() => nameValid.value && emailValid.value && messageValid.value);
const disabled = computed(() => !valid.value || sending.value);
```

Svelte state uses runes. The form is a `$state` object, and derived values are declared with `$derived()`:

```js
let form = $state({ ...initialForm });
let sending = $state(false);
let feedback = $state(defaultFeedback);
let feedbackTimer = null;

let nameValid = $derived(form.name.trim().length >= 2);
let valid = $derived(nameValid && emailValid && messageValid);
let disabled = $derived(!valid || sending);
```

The similarities are that all three frameworks keep state local to the component, trigger UI updates automatically, and support derived values. In every project the contact form is the single source of truth for its inputs, and the insights list is populated after an asynchronous service call.

The differences come from the underlying reactivity model. React state is treated as immutable snapshots and updates are scheduled through setters. Vue state is a reactive proxy where direct mutation is the normal pattern, with `.value` needed for refs inside scripts. Svelte's `$state()` creates deeply reactive state that can be mutated or reassigned directly, and `$derived()` recalculates values when their dependencies change. React recalculates derived values on every render unless they are memoized, Vue computed properties cache their results, and Svelte runes provide compiler-driven fine-grained reactivity. The migration therefore changed the shape of the code: React's `handleChange` setter logic disappeared in Vue because of `v-model`, and it disappeared in Svelte because of `bind:value`. The validation rules moved from render-time expressions to `computed` in Vue and to `$derived` in Svelte.

## Lifecycle

React lifecycle logic is expressed with `useEffect`. In `Insights.jsx`, the effect runs once after the first render because of the empty dependency array, starts the asynchronous load and returns a cleanup function:

```jsx
useEffect(() => {
  let active = true;

  async function loadInsights() {
    try {
      const data = await getinsights();
      if (active) setItems(data);
    } catch (loadError) {
      if (active) setError("Unable to load insights at the moment...");
      console.error(loadError);
    }
  }

  loadInsights();
  return () => { active = false; };
}, []);
```

Vue lifecycle logic uses explicit hooks. `Insights.vue` performs the same load in `onMounted` and invalidates the operation in `onBeforeUnmount`:

```js
onMounted(async () => {
  try {
    const data = await getinsights();
    if (active) items.value = data;
  } catch (loadError) {
    if (active) error.value = "Unable to load insights at the moment...";
    console.error(loadError);
  }
});

onBeforeUnmount(() => {
  active = false;
});
```

Svelte lifecycle logic uses `onMount` and `onDestroy`. The insights load is started in `onMount`, and the cleanup is returned directly from the callback:

```js
onMount(() => {
  async function loadInsights() {
    try {
      const data = await getinsights();
      if (active) items = data;
    } catch (loadError) {
      if (active) error = "Unable to load insights at the moment...";
      console.error(loadError);
    }
  }

  loadInsights();

  return () => {
    active = false;
  };
});
```

The contact sections follow the same pattern. React clears the feedback timer in the cleanup function returned by `useEffect`, Vue clears it in `onBeforeUnmount`, and Svelte clears it in `onDestroy`.

The similarities are that all three frameworks provide a way to run side effects after mounting and a way to release resources when the component is destroyed. Every implementation uses the same guard flag to avoid updating state after an unmounted asynchronous operation, and every implementation clears the feedback timer.

The differences are structural. React groups mount and cleanup logic in one effect function, and the dependency array controls when it runs. Vue separates lifecycle moments into named hooks such as `onMounted` and `onBeforeUnmount`. Svelte uses `onMount` for mount logic, and the function returned by `onMount` is the cleanup. Svelte also provides `onDestroy` for teardown that is not tied to an asynchronous operation, which is used by `Contact.svelte`. React's `StrictMode` intentionally runs effects twice in development, while the Vue and Svelte projects do not have that React-specific development behaviour.

## Conditional rendering

React conditional rendering uses JavaScript expressions inside JSX. `Insights.jsx` renders the error paragraph only when the error string is non-empty:

```jsx
{error && <p role="alert" className="text-sm text-slate-500 sm:col-span-2">{error}</p>}
```

Vue conditional rendering uses directives:

```vue
<p v-if="error" role="alert" class="text-sm text-slate-500 sm:col-span-2">{{ error }}</p>
```

Svelte conditional rendering uses blocks:

```svelte
{#if error}
  <p role="alert" class="text-sm text-slate-500 sm:col-span-2">{error}</p>
{/if}
```

Conditional classes and attributes are JavaScript expressions in all three frameworks. In `Contact`, the input border depends on validity, and the submit button depends on the combined disabled state:

```jsx
className={`... ${nameValid ? "focus:border-violet-500" : "focus:border-red-500"}`}
disabled={disabled}
```

```vue
:class="nameValid ? 'focus:border-violet-500' : 'focus:border-red-500'"
:disabled="disabled"
```

```svelte
class={`... ${nameValid ? "focus:border-violet-500" : "focus:border-red-500"}`}
disabled={disabled}
```

The similarities are that conditions are declarative in all three frameworks, the UI reacts automatically to state changes, and no manual DOM manipulation is needed. All projects use the same validity rules and disable or hide elements under the same conditions.

The differences are mostly syntactic. React inserts conditions as expressions, which can be `&&`, a ternary or a function call. Vue provides directives such as `v-if`, `v-else-if`, `v-else` and `v-show`. Svelte provides `{#if}`, `{:else if}` and `{:else}` blocks. For attribute-level conditions, all three frameworks end up using ternaries inside class strings or bound attributes.

## Dynamic rendering

React renders dynamic collections with `map` and requires a `key` for each element. Vue renders collections with `v-for` and binds the key with `:key`. Svelte renders collections with `{#each}` and provides the key as the third part of the block:

```svelte
{#each items as item, index (item.title)}
  <InsightCard
    category={item.category}
    title={item.title}
    description={item.description}
    image={item.image}
    {index}
  />
{/each}
```

All three projects render the same data in the same order. The first insight card spans two columns because `InsightCard` receives `index` and derives a layout class from it. React computes `index === 0 ? "sm:col-span-2" : ""` in the component body, Vue computes it with `computed`, and Svelte computes it with `$derived`.

Dynamic component types are also supported in all three frameworks. React stores the component in a capitalized variable and renders `<Icon />`. Vue uses `<component :is="icon" />`. Svelte also renders `<Icon />` when the variable is capitalized, and uses `<svelte:element this={level}>` when the dynamic value is an HTML tag.

The similarities are that all frameworks render lists from arrays, require stable keys to preserve identity, and support indirection for component types and HTML tags. The insights order, the first-card layout rule and the data source are identical.

The differences are that Vue uses a directive while React uses a JavaScript array method and Svelte uses a block. Svelte's `{#each}` exposes the item and index directly in the block scope. Vue's `v-for` scope exposes them in the template. React passes them as callback arguments.

## Forms

React manages the contact form with controlled inputs. Each input receives `value` and `onChange`, and `handleChange` updates the form state and resets the feedback:

```jsx
<input
  id="name"
  name="name"
  type="text"
  value={form.name}
  onChange={handleChange}
  disabled={sending}
  aria-invalid={form.name.length > 0 && !nameValid}
/>
```

Vue manages the same form with `v-model`. The inputs bind directly to the reactive form, and `@input` is used only for the feedback reset:

```vue
<input
  id="name"
  v-model="form.name"
  name="name"
  type="text"
  :disabled="sending"
  :aria-invalid="form.name.length > 0 && !nameValid"
  @input="handleInput"
/>
```

Svelte manages the same form with `bind:value`. The inputs bind directly to the `$state` object, and `oninput` is used only for the feedback reset:

```svelte
<input
  id="name"
  name="name"
  type="text"
  bind:value={form.name}
  oninput={handleInput}
  disabled={sending}
  aria-invalid={form.name.length > 0 && !nameValid}
/>
```

Submission is handled the same way in all three projects: the handler prevents the default browser behaviour, checks the disabled state, simulates a 1.5 second request, resets the form, shows a success message and schedules a return to the default feedback after 9 seconds.

The similarities are that all forms are fully controlled by component state, use the same validation rules and the same disabled logic, simulate an asynchronous submission with the same feedback messages and timing, and keep `aria-invalid` in sync with validity.

The differences are in the binding mechanism. React requires an explicit `value` prop and `onChange` handler for every field, and the handler merges the new value into an immutable state object. Vue's `v-model` is syntactic sugar for a value binding plus an input listener. Svelte's `bind:value` is a two-way binding handled by the compiler. Because the React handler also reset the feedback, both Vue and Svelte still need a small input handler for that side effect. React calls `preventDefault()` inside the submit handler, Vue uses the `.prevent` modifier, and Svelte calls `event.preventDefault()` inside the `onsubmit` handler.

## Events

React event handling uses camelCase props such as `onSubmit` and `onChange`. The handler receives a React synthetic event, and the project uses methods such as `event.preventDefault()` and `event.target`:

```jsx
<form onSubmit={handleSubmit} noValidate>
```

Vue event handling uses `@` bindings and optional modifiers:

```vue
<form id="contact-form" novalidate @submit.prevent="handleSubmit">
```

Svelte event handling uses event attributes in Svelte 5:

```svelte
<form id="contact-form" novalidate onsubmit={handleSubmit}>
```

```js
async function handleSubmit(event) {
  event.preventDefault();
  ...
}
```

The similarities are that all three frameworks use declarative event bindings, give the handler access to the native event when needed, and can prevent the default browser behaviour. In all projects the same user actions produce the same results: typing updates the form, clicking submit sends the simulated request, and invalid input keeps the button disabled.

The differences are naming, binding syntax and event abstraction. React uses props such as `onClick` or `onSubmit` and a synthetic event system. Vue uses `@click` or `@submit` with modifiers such as `.prevent`, `.stop` and `.once`. Svelte 5 uses `onclick` and `onsubmit` attributes, with `event.preventDefault()` called inside the handler when needed. For child-to-parent communication, React typically passes callback props, Vue emits custom events with `defineEmits`, and Svelte uses callback props or bindable props. This project did not need custom events because the interactive state is local to `Contact`.

## Project organization

The React project is organized by responsibility:

```text
react/
  src/
    components/
      cards/
      layout/
      sections/
      ui/
    data/
    services/
    App.jsx
    global.css
    main.jsx
  eslint.config.js
  index.html
  package.json
  vite.config.js
```

The Vue project follows the same taxonomy and replaces `.jsx` files with `.vue` Single File Components:

```text
vue/
  src/
    components/
      cards/
      layout/
      sections/
      ui/
    data/
    services/
    App.vue
    global.css
    main.js
  comparison.md
  eslint.config.js
  index.html
  package.json
  vite.config.js
```

The Svelte project also follows the same taxonomy and uses `.svelte` component files:

```text
svelte/
  src/
    components/
      cards/
      layout/
      sections/
      ui/
    data/
    services/
    App.svelte
    global.css
    main.js
  comparison.md
  eslint.config.js
  index.html
  package.json
  vite.config.js
  vitest.config.js
```

The entry points differ slightly. React uses `main.jsx` with `createRoot(document.getElementById("root")).render(...)` and wraps the application in `StrictMode`. Vue uses `main.js` with `createApp(App).mount("#app")`. Svelte uses `main.js` with `mount(App, { target: document.getElementById("app") })`. The HTML entry point therefore uses `id="root"` in React and `id="app"` in Vue and Svelte. All three projects import `global.css` and `bootstrap-icons/font/bootstrap-icons.css` from the entry point.

The build configuration is also parallel. All three use Vite and Tailwind CSS 4 through `@tailwindcss/vite`, all set `base: "./"`, and all run the development server on `0.0.0.0:3000`. The React configuration loads `@vitejs/plugin-react`, the Vue configuration loads `@vitejs/plugin-vue`, and the Svelte configuration loads `@sveltejs/vite-plugin-svelte`. ESLint uses different plugins and presets, but all projects enforce double quotes, semicolons and the same general code style.

The similarities are the separation between reusable UI, cards, layout, sections, data and services; the shared Tailwind design; the same Vite workflow; and the same deployment strategy into the `front_end-frameworks/react`, `front_end-frameworks/vue` and `front_end-frameworks/svelte` subfolders of the `gh-pages` branch. The data files and the insights service are almost unchanged between the projects; the only functional change in `features.js` is the icon import, which moves from `lucide-react` to `lucide-vue-next` and then to `@lucide/svelte`.

The differences are file extensions, the entry point and root element, the framework-specific Vite plugin, and the ESLint configuration. React keeps the component in a `.jsx` file and imports its CSS globally. Vue and Svelte combine markup and logic in a single file. This project did not use scoped styles because the visual design is entirely expressed with Tailwind classes, so all three applications share the same global CSS entry point. The Svelte project additionally uses Vitest and Svelte Testing Library for component tests.

## AI-assisted migration

The migration was performed with AI assistance, which was explicitly allowed by the project. The main tool was OpenCode, an agentic coding assistant running a DeepSeek V4.1 Flash model with terminal access to the repository. The assistant could read the React and Vue.js source files, create Svelte files, run ESLint, Vitest and Vite, start development servers, and use a headless Chromium browser through Playwright to inspect the rendered application. No other generative assistant was used for the migration. The generated code was reviewed, adapted and validated before being committed.

What worked well was the mechanical part of the migration. The assistant first read the entire React codebase, including the data files, the service and every component, and then reproduced the same folder structure with Svelte components. Direct equivalents such as `className` to `class`, `htmlFor` to `for`, `map` to `{#each}`, `&&` to `{#if}`, `children` to `{@render children()}`, `useState` to `$state()` and `useEffect` to `onMount` were converted reliably. Keeping the Tailwind class strings unchanged was especially valuable, because it preserved spacing, colors, borders, responsive breakpoints and hover states without a visual redesign. The data and service layers were also easy to port because they contain no framework-specific rendering logic. The assistant produced the components in dependency order, which made the history easier to review, and each logical migration unit became a separate conventional commit.

Several points required manual correction or a deliberate decision. Svelte 5 runes are not interchangeable with their React or Vue counterparts in every case. `$props()` destructuring replaced React props and Vue `defineProps`. `$state()` replaced `useState` and `ref`/`reactive`, and `$derived()` replaced render-time expressions and `computed`. `onMount` replaced `useEffect`, but the cleanup function is returned from `onMount` instead of being registered in a separate effect. `onDestroy` was needed for the contact form timer. Svelte's event attributes in Svelte 5 use `onsubmit` and `oninput`, not React's `onSubmit` or Vue's `@submit`, and `preventDefault()` is called explicitly because Svelte does not use Vue's event modifiers.

The form migration needed careful attention. React's `handleChange` performed two jobs: it updated the form state and reset the feedback. With `bind:value` handling the value update, the Svelte version needed a separate `oninput={handleInput}` handler for the feedback reset, otherwise the old success message would remain visible while the user typed. The timer also had to move from a React `useRef` cleanup in `useEffect` to a plain variable cleared in `onDestroy`. The asynchronous insights load followed the same pattern: the React `active` flag from the effect cleanup became a variable invalidated by the function returned from `onMount`.

Validation was essential because a successful build does not prove functional or visual equivalence. ESLint, Vitest and the production build were run after the migration. Full-page screenshots were captured at 1440 pixels and 390 pixels wide and compared with the React version. The pixel comparison reported no differing pixels at either viewport size, confirming that the Svelte version preserves the React layout exactly. Two automated test files cover the application: the landing page test verifies that every section, the six feature cards and the five insight cards render, and the contact test verifies that the submit button starts disabled, becomes enabled when the form is valid, shows the sending state, resets the fields after the simulated request and displays the success message.

The most important lessons from the migration are that React, Vue and Svelte share more concepts than their syntax suggests. Components, props, local state, derived values, lifecycle cleanup, list rendering and declarative events exist in all three frameworks. The mental models differ: React favours immutable state and re-rendering, Vue favours mutable reactive state with dependency tracking, and Svelte uses compiler-driven reactivity with runes. AI can accelerate the translation of a known architecture, but it cannot replace review. Understanding the generated code was necessary to catch the form handler side effect, to choose the correct lifecycle APIs, to verify the runes-based state model and to interpret the browser comparison results.

## Conclusion

The three implementations solve the same problem with the same architecture and the same user experience. React expresses the interface through JavaScript functions, JSX and hooks. Vue expresses it through Single File Components, HTML templates and explicit reactivity APIs. Svelte expresses it through `.svelte` components, block templates and runes. The migration confirmed that the concepts transfer cleanly even when the syntax does not. A careful comparison of the source files, combined with linting, production builds, automated tests and pixel-level screenshot comparison, provided stronger evidence of equivalence than any visual impression or generated code review alone.
