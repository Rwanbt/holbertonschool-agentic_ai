# Framework analysis: Svelte compared with React and Vue.js

This document analyzes the Svelte implementation of the Agentic AI landing page and compares it with the React and Vue.js versions built earlier in the curriculum. The React application lives in `front_end-frameworks/react/`, the Vue.js application lives in `front_end-frameworks/vue/`, and the Svelte application lives in `front_end-frameworks/svelte/`. The goal is not to repeat the complete React versus Vue.js analysis. The goal is to explain what the Svelte version adds to the understanding of component architecture, reactivity, templates, forms, lifecycle management and framework migration.

## Overall comparison

The three applications solve the same problem with the same visible result. They contain the same Header, Hero, About, Features, Insights, Contact and Footer sections. They use the same content, the same Tailwind CSS classes, the same Lucide and Bootstrap icons, the same responsive breakpoints and the same navigation anchors. The folder structure is also parallel, with `components/ui`, `components/cards`, `components/layout`, `components/sections`, `data` and `services`. This similarity was not accidental. It made the Svelte migration easier because each React and Vue.js file had a clear counterpart in the Svelte project.

The main difference is how each framework expresses components and reactivity. React uses JavaScript functions, JSX and hooks. Vue.js uses Single File Components with a `<script setup>` block, an HTML template and directives such as `v-if`, `v-for` and `v-model`. Svelte uses `.svelte` files with a `<script>` block and markup, plus Svelte 5 runes such as `$props()`, `$state()` and `$derived()`. React re-renders function components, Vue.js tracks dependencies through reactive proxies, and Svelte compiles components into code that updates the DOM directly without a virtual DOM.

Several concepts appear in all three frameworks: components, props, local state, derived values, conditional rendering, list rendering, lifecycle cleanup, event handling, form binding, one-way data flow and separation between UI, data and services. The vocabulary changes, but the architectural questions remain the same. A parent still owns data and passes it down, a child still renders that data, and a component still needs a way to react to user input and clean up side effects.

| Concept | React | Vue.js | Svelte |
| --- | --- | --- | --- |
| Component file | `.jsx` | `.vue` | `.svelte` |
| Props | Function arguments | `defineProps()` | `$props()` |
| Local state | `useState()` | `ref()` / `reactive()` | `$state()` |
| Derived value | Calculated during render | `computed()` | `$derived()` |
| Conditional rendering | JavaScript expressions | `v-if` | `{#if}` |
| List rendering | `array.map()` | `v-for` | `{#each}` |
| Form binding | `value` and `onChange` | `v-model` | `bind:value` |
| Lifecycle | `useEffect()` | `onMounted()` | `onMount()` |

## Svelte components

A Svelte component is a `.svelte` file that combines a `<script>` block with markup. The Svelte `FeatureCard.svelte` is a compact example:

```svelte
<script>
  let { icon: Icon, title, description } = $props();
</script>

<article class="p-8 flex flex-col justify-start items-start gap-4 text-start rounded-3xl border border-slate-800 bg-slate-950 shadow-xl shadow-slate-950/40">
  <div class="w-8 h-8 flex flex-row justify-center items-center rounded-lg bg-violet-500 shadow-lg shadow-violet-500/40">
    <Icon class="w-5 h-5" aria-hidden="true" />
  </div>
  <h3 class="text-sm font-bold">{title}</h3>
  <p class="-mt-3 text-sm text-slate-500">{description}</p>
</article>
```

The same component in React is a function that receives props and returns JSX. In Vue.js it is a Single File Component with a `<script setup>` block and a `<template>` block. The Svelte file feels simpler because there is no explicit return statement, no template wrapper and no separate `defineProps` call. The markup is written almost like standard HTML, and JavaScript expressions are inserted with braces.

What felt clearer was the one-file, one-component model and the direct connection between the script and the markup. What felt more surprising was that Svelte does not use a virtual DOM and that a component passed as a prop can be rendered directly with `<Icon />`. The Svelte 5 runes are also a visible change from older Svelte examples. They make props, state and derived values explicit instead of relying on implicit top-level reactivity.

The component organization remained identical to React and Vue.js. Reusable UI elements stay in `components/ui`, cards stay in `components/cards`, layout components stay in `components/layout`, and page sections stay in `components/sections`. This confirms that component boundaries are a project design decision, not a framework-specific feature.

## Templates and syntax

Svelte templates use HTML-like markup with block syntax for logic. Lists use `{#each}`, conditions use `{#if}`, and dynamic attributes use braces. The Svelte `Features.svelte` section renders the feature data like this:

```svelte
{#each features as feature (feature.title)}
  <FeatureCard
    icon={feature.icon}
    title={feature.title}
    description={feature.description}
  />
{/each}
```

The React equivalent uses `features.map()` and passes the same props through JSX. The Vue.js equivalent uses `v-for` and `:key`. The Svelte version is closer to HTML than JSX because attributes keep their standard names. It uses `class` instead of `className` and `for` instead of `htmlFor`, so there is less translation between the template and the browser.

The Svelte syntax is concise, but it introduces its own block vocabulary. An `{#if}` block must be closed with `{/if}`, and an `{#each}` block must be closed with `{/each}`. Vue.js has a similar directive-based vocabulary, while React keeps logic inside JavaScript expressions. The advantage of Svelte is readability for designers and developers who know HTML. The limitation is that developers must learn Svelte's block syntax and understand when an expression is evaluated.

A useful example is `SectionTitle.svelte`. It receives a `level` prop and chooses between `h1` and `h2`. Svelte renders the dynamic tag with `<svelte:element this={level}>`. React uses a capitalized variable such as `const Tag = level`, and Vue.js uses `<component :is="level">`. All three approaches solve the same problem, but Svelte keeps the syntax close to a normal HTML element.

Svelte also handles dynamic classes with ordinary JavaScript template literals. In `Contact.svelte`, the input border depends on the validation state:

```svelte
class={`px-4 py-2 text-sm text-slate-50 placeholder:text-slate-500 rounded-md border border-slate-800 focus:outline-none bg-black shadow-xl shadow-slate-950/40 transition ${nameValid ? "focus:border-violet-500" : "focus:border-red-500"}`}
```

This is similar to React's `className` expression and Vue.js's `:class` binding. The Tailwind classes remain visible in the source code, which helped preserve the original design during the migration.

## Props and data flow

Svelte props are declared with `$props()`. The Svelte `Button.svelte` receives `href`, a default `variant` and a `children` snippet:

```svelte
<script>
  let { href, variant = "primary", children } = $props();
</script>

<a class={styles[variant]} href={href}>
  {@render children()}
</a>
```

The parent passes the label as content:

```svelte
<Button href="https://www.holbertonschool.fr/">Start learning with Holberton School</Button>
```

React receives the label through the `children` prop and renders it as `{children}`. Vue.js receives it through the default slot and renders `<slot />`. Svelte 5 uses a snippet and renders it with `{@render children()}`. The composition model is the same, but the syntax reflects the framework's compiled nature.

Other props follow the same one-way flow. `StatCard.svelte` receives `value` and `label`. `InsightCard.svelte` receives `category`, `title`, `description`, `image` and `index`. `FeatureCard.svelte` receives an icon component, a title and a description. The `Features.svelte` section passes data directly from `features.js`, while `Insights.svelte` passes data loaded from the service.

The conceptual similarity across the three frameworks is strong. Props are read-only inputs owned by the parent, defaults make components easier to reuse, and component composition allows small UI pieces to be assembled into larger sections. The difference is mostly declaration. React props are function arguments without runtime validation by default. Vue.js props are declared contracts with types and required flags. Svelte props are destructured from `$props()` and can define defaults directly in the destructuring pattern.

## State and reactivity

Svelte state is local to the component and is declared with `$state()`. The Svelte `Contact.svelte` form uses this approach:

```js
const initialForm = { name: "", email: "", message: "" };

let form = $state({ ...initialForm });
let sending = $state(false);
let feedback = $state(defaultFeedback);
let feedbackTimer = null;

let nameValid = $derived(form.name.trim().length >= 2);
let emailValid = $derived(form.email.includes("@") && form.email.includes("."));
let messageValid = $derived(form.message.trim().length >= 10);
let valid = $derived(nameValid && emailValid && messageValid);
let disabled = $derived(!valid || sending);
```

React uses `useState` and immutable updates. Vue.js uses `reactive()` or `ref()` and computed properties. Svelte uses `$state()` and `$derived()`. Svelte requires less ceremony than React because `bind:value` updates the state object directly, and less ceremony than Vue.js because refs do not need `.value` inside the script.

The amount of code is visibly smaller in Svelte. React needs a change handler that copies the previous form object and sets the new value. Vue.js removes that handler through `v-model`. Svelte removes it through `bind:value`. Svelte still needs a small input handler for the feedback reset, which shows that convenience does not remove every side effect.

The Insights section is another example. React uses `useState([])` and `useState("")`. Vue.js uses `ref([])` and `ref("")`. Svelte uses `$state([])` and `$state("")`. The assignment syntax is direct:

```js
let items = $state([]);
let error = $state("");
```

This project made the different reactivity models concrete. React treats state as immutable snapshots and schedules a new render. Vue.js mutates reactive proxies and tracks dependencies. Svelte uses compiler-driven reactivity and updates the DOM without a virtual DOM. The syntax changes, but the mental model remains recognizable: state drives the UI, and derived values must stay consistent with their dependencies.

## Rendering logic

Svelte conditional rendering uses `{#if}` blocks. The `Insights.svelte` section displays an error only when one exists:

```svelte
{#if error}
  <p role="alert" class="text-sm text-slate-500 sm:col-span-2">{error}</p>
{/if}
```

React uses an expression such as `{error && <p role="alert" className="text-sm text-slate-500 sm:col-span-2">{error}</p>}`. Vue.js uses `v-if="error"`. Svelte's block is more explicit than the React expression, especially when an `{:else}` branch is added. It removes the possibility of accidentally rendering a false value in the markup.

Dynamic list rendering uses `{#each}`. The Svelte `Insights.svelte` section renders the service data with both the item and its index:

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

React maps the items with `items.map()` and passes a `key` prop. Vue.js uses `v-for="(item, index) in items"` with `:key="item.title"`. Svelte uses the third part of the `{#each}` block as the key. The result is the same: stable identity, the same order and the same first-card layout rule.

The first insight card spans two columns because `InsightCard.svelte` receives `index` and derives a layout class:

```js
let layout = $derived(index === 0 ? "sm:col-span-2" : "");
```

React computes the same value during render, and Vue.js computes it with `computed()`. This small example shows that rendering logic can remain conceptually identical even when the syntax is different.

## Lifecycle and side effects

Svelte lifecycle logic uses `onMount` and `onDestroy`. The `Insights.svelte` section loads the insights when the component mounts and returns a cleanup function:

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

React performs the same work in `useEffect` with an empty dependency array, and the effect returns the cleanup function. Vue.js uses `onMounted` for the load and `onBeforeUnmount` for the cleanup. Svelte keeps the load and cleanup together when the cleanup belongs to `onMount`, which feels close to React but uses a Svelte-specific API.

The contact form uses a separate teardown hook because the timer is not created during mount:

```js
onDestroy(() => clearTimeout(feedbackTimer));
```

React clears the timer in a `useEffect` cleanup, and Vue.js clears it in `onBeforeUnmount`. The resource management concern is identical. The syntax and the hook names are different.

The `active` flag also remained necessary in all three projects. It prevents an asynchronous operation from updating state after the component has been destroyed. This is a good example of a concept that does not disappear when the framework changes. The framework provides the lifecycle hook, but the developer still has to reason about stale asynchronous work.

## Forms and events

Svelte forms use `bind:value` for input state and `oninput` for additional side effects. The Svelte `Contact.svelte` input is written like this:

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

React controls the same input with `value={form.name}` and `onChange={handleChange}`. Vue.js uses `v-model="form.name"` and `@input="handleInput"`. Svelte uses `bind:value={form.name}` and `oninput={handleInput}`. All three versions need the extra input handler because typing must reset the feedback message after a successful submission.

Form submission is handled with an `onsubmit` event:

```svelte
<form id="contact-form" novalidate onsubmit={handleSubmit}>
```

The Svelte handler calls `event.preventDefault()` and then follows the same logic as React and Vue.js. It checks the disabled state, shows the sending feedback, waits 1.5 seconds, resets the form, displays the success message and schedules a return to the default feedback after 9 seconds.

The similarities are strong. Every version keeps the form state in the component, uses the same validation rules, disables the submit button under the same conditions and updates `aria-invalid`. The difference is the amount of binding code. React requires an explicit value and change handler for each field. Vue.js and Svelte provide two-way binding, although Svelte's binding is compiler-driven rather than directive-driven.

Svelte event attributes also differ from older Svelte examples. This project uses Svelte 5 event properties such as `onsubmit` and `oninput` rather than the older `on:submit` and `on:input` directives. The native event object is passed to the handler, so `event.preventDefault()` is called explicitly. Vue.js can use the `.prevent` modifier, while React uses a synthetic event with the same `preventDefault()` method. The behaviour is equivalent, but the syntax reflects each framework's event model.

## Project organization

The Svelte project follows the same responsibility-based organization as the React and Vue.js projects:

```text
svelte/
  src/
    components/
      cards/
        FeatureCard.svelte
        InsightCard.svelte
        StatCard.svelte
      layout/
        Footer.svelte
        Header.svelte
      sections/
        About.svelte
        Contact.svelte
        Contact.test.js
        Features.svelte
        Hero.svelte
        Insights.svelte
      ui/
        Brand.svelte
        Button.svelte
        SectionBadge.svelte
        SectionTitle.svelte
        SocialLink.svelte
    data/
      features.js
      insights.js
      steps.js
    services/
      insightsService.js
    App.svelte
    App.test.js
    global.css
    main.js
  comparison.md
  eslint.config.js
  index.html
  jsconfig.json
  package.json
  svelte.config.js
  vite.config.js
  vitest.config.js
```

The data files and the insights service are almost unchanged from the React and Vue.js versions. The only feature data change is the icon import, which moves from `lucide-react` to `lucide-vue-next` and then to `@lucide/svelte`. This shows that data and service layers can be framework-agnostic when they are separated from rendering concerns.

The entry point changed because of Svelte conventions. React uses `main.jsx` with `createRoot` and a root element with `id="root"`. Vue.js uses `main.js` with `createApp` and an element with `id="app"`. Svelte uses `main.js` with `mount(App, { target: document.getElementById("app") })` and the same `id="app"`. All three projects import `global.css` and `bootstrap-icons/font/bootstrap-icons.css` from the entry point.

The Vite and Tailwind configuration is also parallel. All three projects use `@tailwindcss/vite`, set `base: "./"`, expose the development server on `0.0.0.0:3000` and publish into a dedicated `gh-pages` subfolder. The Svelte project adds `vitest.config.js` and uses `eslint-plugin-svelte`. These are tooling differences, not design differences.

## AI-assisted migration

The migration was performed with OpenCode, an agentic coding assistant running a DeepSeek V4.1 Flash model with terminal access to the repository. The assistant read the React and Vue.js source files, created the Svelte components, ran ESLint, Vitest and Vite, started development servers and used a headless Chromium browser through Playwright to inspect and compare the rendered applications. No other generative assistant was used for this migration.

The previous React and Vue.js versions were essential references. Because the three projects share the same architecture, the assistant could map each file to a Svelte counterpart: `App.jsx` and `App.vue` became `App.svelte`, each UI component became a `.svelte` file, and the data and service files were reused with only the icon import changed. The clean separation between UI, data and services made the migration predictable. The assistant could reproduce the same component boundaries instead of inventing a new architecture.

What worked well was the mechanical translation. Attribute names, Tailwind class strings, conditional structures and list rendering were converted reliably. The conversion from `className` to `class`, `htmlFor` to `for`, `map` to `{#each}`, `&&` to `{#if}` and `children` to `{@render children()}` was direct. The data and service layers required almost no conceptual work.

Several parts required manual review. React `useState` and Vue.js `ref` do not map one-to-one to Svelte runes. The form needed `$state`, `$derived` and `bind:value`, plus a separate `oninput` handler for the feedback reset. The timer moved from a React `useRef` cleanup and a Vue.js `onBeforeUnmount` hook to Svelte's `onDestroy`. The insights loader needed `onMount` with a returned cleanup function. Svelte 5 event names such as `onsubmit` and `oninput` also had to be checked instead of copying React or older Svelte syntax.

Validation showed why generated code must be reviewed. A successful build does not prove that the form works, that lifecycle cleanup happens or that the visual result matches the original. The final Svelte project passes ESLint, the production build and four automated tests. The tests verify that all sections render, that the six feature cards and five insight cards appear, that the contact form starts disabled, that it enables when valid, and that it resets after the simulated submission. Full-page screenshots at 1440 pixels and 390 pixels wide were compared with the React version, and the pixel comparison reported no differences at either viewport.

Project structure had a direct effect on migration quality. The clear separation between reusable UI, cards, layout, sections, data and services made each commit small and reviewable. A tangled React project would have made the Svelte conversion less reliable, because the assistant would have had to infer responsibilities before translating syntax.

The document itself was reviewed against the source files after the migration. The examples were checked against the actual Svelte, React and Vue.js components, and the claims about tests, builds and visual comparisons were limited to the checks that were actually run.

## Professional perspective

This project showed that adapting to a new framework is primarily a matter of transferring concepts, not memorizing syntax. Components, props, state, derived values, conditional rendering, list rendering, lifecycle cleanup and form handling exist in React, Vue.js and Svelte. A developer who understands those concepts can read a new framework with reasonable confidence, even when the file format and reactivity APIs are unfamiliar.

Component architecture matters more than syntax because architecture survives migration. The Svelte version did not need a new design or a new folder structure. It needed the same responsibilities expressed with different primitives. When the component boundaries are clear, a framework migration becomes a sequence of small translations rather than a rewrite.

AI can reduce the barrier between frontend ecosystems. It can read a codebase, propose equivalents, generate repetitive files and run the toolchain. It cannot decide whether a generated lifecycle hook is correct, whether a form still behaves properly or whether the visual result is equivalent. Those decisions require reading the code, running tests, debugging failures and validating the output in a browser.

The most valuable professional lesson is therefore a balanced one. AI accelerates the mechanical work, and a clean project structure makes that acceleration safer. The developer remains responsible for understanding the generated code, checking the framework-specific details and proving that the migrated application works. Svelte added a third perspective on the same architectural problems, and that perspective made the shared principles of modern frontend development clearer than any single framework could.
