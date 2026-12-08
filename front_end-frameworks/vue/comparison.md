# Framework analysis: React and Vue.js implementations

This document compares the two implementations of the Agentic AI landing page that were built during this curriculum. The React version lives in `front_end-frameworks/react/`, and the Vue.js version lives in `front_end-frameworks/vue/`. Both applications share the same sections, content, Tailwind CSS design, icons, interactions and deployment target. The comparison below is based on the actual source code of both projects rather than on documentation definitions alone.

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

The component is a plain function. React calls it on every render, and hooks such as `useState` or `useEffect` rely on a stable call order. Components are composed by importing them and rendering them as JSX elements, as `App.jsx` does with `Header`, `Hero`, `About`, `Features`, `Insights`, `Contact` and `Footer`.

Vue components in this project are Single File Components. Each `.vue` file contains a `<script setup>` block and a `<template>` block. The same card is implemented in `front_end-frameworks/vue/src/components/cards/FeatureCard.vue`:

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

The `<script setup>` block is compiled into a `setup()` function. It runs once when the component instance is created, unlike the React function which runs again on each state update. The template is compiled into a render function by the Vue compiler and benefits from compile-time optimizations such as static content hoisting and patch flags.

Similarities are significant. Both frameworks organize the interface as a tree of reusable components, both support one component per file, and both use the same composition model: a parent renders children and passes data downward. In both projects, the folder taxonomy is identical, with `components/ui`, `components/cards`, `components/layout` and `components/sections`. The migration could therefore preserve the architecture almost file for file.

Differences appear in how a component is expressed and executed. React components are JavaScript functions, so markup is written as JSX and logic lives in the same function body. Vue components separate the script and the template inside the same file. React uses hooks with rules about call order, while Vue exposes explicit APIs such as `defineProps`, `ref`, `computed`, `onMounted` and `onBeforeUnmount`. React relies on re-rendering the whole function component when state changes, while Vue tracks reactive dependencies at a finer level and updates only the effects that depend on changed values.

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

JSX has the advantage of being JavaScript. Conditions, loops and transformations can use the full language without leaving the markup. It also keeps markup and logic close together, which helps in small components. The disadvantage is that complex templates can become dense, and React-specific attribute names such as `className`, `htmlFor` and `autoComplete` differ from standard HTML. JSX also requires a build step to transform it into JavaScript.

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

Vue templates use standard HTML attribute names such as `class`, `for` and `autocomplete`. Directives provide dedicated syntax for common tasks: `v-if` for conditions, `v-for` for lists, `v-model` for two-way form binding, `:href` for attribute binding and `@submit` for events. The advantage is readability and a clear separation between the structure in the template and the logic in the script. The compiler can also analyze the template statically and optimize it. The disadvantage is that the template is not arbitrary JavaScript. Complex expressions must often be moved into computed properties, and developers must learn the directive and modifier syntax.

A concrete example of the difference is the dynamic class of `SectionTitle`. React computes a `classes` string in the function body and applies it with `className={classes}`. Vue keeps the three possible class strings in a `computed` property and binds it with `:class="classes"`. The result is the same, but React expresses the decision in JavaScript while Vue expresses the binding in the template and the decision in the script.

## Props

React props are function arguments. `Button.jsx` receives `children`, `href` and a defaulted `variant`:

```jsx
export default function Button({ children, href, variant = "primary" }) {
  const styles = { primary: "...", secondary: "...", header: "..." };
  const external = href.startsWith("https://") || href.startsWith("http://");
  return (
    <a className={styles[variant]} href={href} ...>
      {children}
    </a>
  );
}
```

Props are not declared at runtime unless the project adds `prop-types` or TypeScript. Their names and expected shapes are implicit in the function signature. React passes component types as regular props too: `FeatureCard` receives `icon: Icon` and renders `<Icon />`, while `SectionTitle` receives a `level` string and uses it as a tag through `const Tag = level`.

Vue props are declared explicitly with `defineProps`. In `Button.vue`, the declaration includes types, a required `href` and a default for `variant`:

```js
const props = defineProps({
  href: { type: String, required: true },
  variant: { type: String, default: "primary" },
});
```

Children are not a prop in Vue; they are provided through the default slot. The `Button.vue` template contains `<slot />`, and the parent writes the label between the opening and closing tags:

```vue
<Button href="https://www.holbertonschool.fr/rejoindre-lhippocamp">Enroll now</Button>
```

Component values are passed in the same way as other props, but Vue renders them through the dynamic component element: `<component :is="icon" />` in `FeatureCard.vue`. The `SectionTitle.vue` component uses the same mechanism for its heading level: `<component :is="level" :class="classes">`.

The similarities are one-way data flow, parent ownership of data, default values and reusable interfaces. In both projects, `StatCard` receives `value` and `label`, `InsightCard` receives `category`, `title`, `description`, `image` and `index`, and `SectionBadge` wraps arbitrary content. The differences are mostly about declaration and rendering. React props are plain arguments with no built-in runtime validation, while Vue props are declared contracts with type checks and required flags. React uses `children` for composition, while Vue uses slots. React passes a component as a normal value and renders it with a capitalized variable, while Vue uses the `<component :is>` built-in component. Vue also supports attribute fallthrough and named slots, which were not needed in this project but are part of the same prop system.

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

Derived values such as `nameValid`, `emailValid`, `messageValid`, `valid` and `disabled` are recomputed on every render from the current state. `Insights.jsx` follows the same model with `items` and `error` states. Changing a state value schedules a new render of the component.

Vue state in the migrated application uses `reactive`, `ref` and `computed`. `Contact.vue` declares the form as a reactive object and the other values as refs:

```js
const form = reactive({ ...initialForm });
const sending = ref(false);
const feedback = ref(defaultFeedback);
const feedbackTimer = ref(null);
```

The form is mutated directly by `v-model`, for example `form.name` is updated when the user types. Derived values are computed properties:

```js
const nameValid = computed(() => form.name.trim().length >= 2);
const valid = computed(() => nameValid.value && emailValid.value && messageValid.value);
const disabled = computed(() => !valid.value || sending.value);
```

Inside the script, refs are accessed through `.value`; inside the template they are automatically unwrapped, so the form binds to `form.name` and the button uses `:disabled="disabled"`. `Insights.vue` uses `ref([])` for the items and `ref("")` for the error.

The similarities are that both frameworks keep state local to the component, both trigger UI updates automatically and both support derived values and mutable references for values that should not trigger rendering. In both projects, the contact form is the single source of truth for its inputs, and the insights list is populated after an asynchronous service call.

The differences come from the underlying reactivity model. React state is treated as immutable snapshots, and updates are scheduled through setters. Vue state is a reactive proxy that tracks reads and writes, so direct mutation is the normal pattern. React re-renders the component function and recalculates derived values unless they are memoized, while Vue computed properties cache their result and only recalculate when a dependency changes. React uses `useRef` for a mutable value that does not render, while Vue can use a plain variable or a `ref` depending on whether template access is needed. The migration therefore changed the shape of the code: the React `handleChange` setter logic disappeared in Vue because `v-model` performs the mutation, and the React render-time validation became explicit `computed` properties.

## Lifecycle

React lifecycle logic in this project is expressed with `useEffect`. In `Insights.jsx`, the effect runs once after the first render because of the empty dependency array, starts the asynchronous load and returns a cleanup function:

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

`Contact.jsx` uses the same mechanism only for cleanup. Its effect has an empty dependency array and returns a function that clears the feedback timer when the component unmounts:

```jsx
useEffect(() => {
  return () => clearTimeout(feedbackTimer.current);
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

`Contact.vue` clears its timer in `onBeforeUnmount`:

```js
onBeforeUnmount(() => {
  clearTimeout(feedbackTimer.value);
});
```

The similarities are that both frameworks provide a way to run side effects after the component is mounted and a way to release resources when it is destroyed. Both implementations use the same guard flag to avoid updating state after an unmounted asynchronous operation. Both also clear the feedback timer to prevent a delayed state update.

The differences are structural. React groups mount and cleanup logic in a single effect function, and the dependency array controls when the effect runs. The cleanup is the function returned by the effect. Vue separates lifecycle moments into named hooks such as `onMounted`, `onBeforeUnmount` and `onUnmounted`. `onMounted` does not need a dependency array because it runs once for the component instance. Reactive side effects that need to react to state changes are handled by `watch` or `watchEffect`, which were not required here because the insights load happens only at mount. Another practical difference is development behaviour: the React project renders inside `StrictMode`, which intentionally runs effects twice in development, while the Vue project has no equivalent double invocation by default.

## Conditional rendering

React conditional rendering uses JavaScript expressions inside JSX. `Insights.jsx` renders the error paragraph only when the error string is non-empty:

```jsx
{error && <p role="alert" className="text-sm text-slate-500 sm:col-span-2">{error}</p>}
```

Conditional classes and attributes are also JavaScript expressions. In `Contact.jsx`, the input border depends on validity, and the submit button depends on the combined disabled state:

```jsx
className={`... ${nameValid ? "focus:border-violet-500" : "focus:border-red-500"}`}
disabled={disabled}
```

Vue conditional rendering uses directives. `Insights.vue` uses `v-if` for the same error message:

```vue
<p v-if="error" role="alert" class="text-sm text-slate-500 sm:col-span-2">{{ error }}</p>
```

Attribute bindings still use JavaScript expressions, but they are attached with `:`. In `Contact.vue`, the input condition and the button state become:

```vue
:class="nameValid ? 'focus:border-violet-500' : 'focus:border-red-500'"
:disabled="disabled"
```

The similarities are that conditions are declarative in both frameworks, the UI reacts automatically to state changes, and no manual DOM manipulation is needed. Both projects use the same validity rules, and both hide or disable elements under the same conditions.

The differences are mostly syntactic. React inserts conditions as expressions, which can be `&&`, a ternary or a function call. Vue provides dedicated directives: `v-if`, `v-else-if`, `v-else` and `v-show`. `v-if` removes or creates the element in the DOM, while `v-show` keeps it and toggles its display. In this project, `v-if` was the direct equivalent of the React `&&` pattern. For attribute-level conditions, both frameworks end up using ternaries, but Vue places them in a bound attribute while React places them inside a template literal or a prop expression.

## Dynamic rendering

React renders dynamic collections with `map` and requires a `key` for each element. `Features.jsx` maps the imported `features` array to `FeatureCard` components, and `Insights.jsx` maps the asynchronously loaded `items` with both the item and its index:

```jsx
{items.map((item, index) => (
  <InsightCard
    key={item.title}
    category={item.category}
    title={item.title}
    description={item.description}
    image={item.image}
    index={index}
  />
))}
```

React also supports dynamic component types and dynamic tags through capitalized variables. `FeatureCard` does this with the `icon` prop, and `SectionTitle` does it with `const Tag = level; return <Tag className={classes}>`.

Vue renders collections with `v-for` and binds the key with `:key`. `Features.vue` and `Insights.vue` use the same data and the same key values:

```vue
<InsightCard
  v-for="(item, index) in items"
  :key="item.title"
  :category="item.category"
  :title="item.title"
  :description="item.description"
  :image="item.image"
  :index="index"
/>
```

Vue handles dynamic types through the built-in `<component :is>` element. `FeatureCard.vue` renders `<component :is="icon" />`, and `SectionTitle.vue` renders `<component :is="level" :class="classes">`.

The similarities are that both frameworks render lists from arrays, both require stable keys to preserve identity, and both support indirection for component types and HTML tags. In both projects, the insights order, the first-card layout rule and the data source are identical.

The differences are that Vue uses a directive while React uses a JavaScript array method. Vue can place `v-for` on a wrapper `<template>` element to render multiple sibling nodes without adding a DOM element, while React uses fragments for the same purpose. Vue's `v-for` scope exposes the item and index directly in the template, while React passes them as callback arguments. Dynamic components are also expressed differently: React stores the component in a capitalized variable and renders it as a tag, while Vue always uses `<component :is>` with a value.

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

function handleChange(event) {
  const { name, value } = event.target;
  setForm((previous) => ({ ...previous, [name]: value }));
  clearTimeout(feedbackTimer.current);
  setFeedback(defaultFeedback);
}
```

Submission is handled by `handleSubmit`, which calls `event.preventDefault()`, checks the disabled state, simulates a 1.5 second request, resets the form, sets the success feedback and schedules a return to the default feedback after 9 seconds.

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

function handleInput() {
  clearTimeout(feedbackTimer.value);
  feedback.value = defaultFeedback;
}
```

Submission uses the `.prevent` modifier and the same asynchronous flow:

```vue
<form id="contact-form" novalidate @submit.prevent="handleSubmit">
```

The similarities are that both forms are fully controlled by component state, both use the same validation rules and the same disabled logic, and both simulate an asynchronous submission with the same feedback messages and timing. Both also keep `aria-invalid` in sync with validity.

The differences are in the binding mechanism and update style. React requires an explicit `value` prop and an `onChange` handler for every field, and the handler must merge the new value into an immutable state object. Vue's `v-model` is syntactic sugar for a value binding plus an input listener, so the form fields are updated without a dedicated change handler. Because the React handler also reset the feedback, the Vue version still needs a small `@input` handler for that side effect. React calls `preventDefault()` inside the submit handler, while Vue uses the `.prevent` event modifier. Vue also offers form modifiers such as `.trim` and `.number`, which were not necessary here because the existing validation already trims values where needed. The textarea follows the same contrast: React passes `value` and `onChange`, while Vue uses `v-model`.

## Events

React event handling uses camelCase props such as `onSubmit` and `onChange`. The handler receives a React synthetic event, and the project uses methods such as `event.preventDefault()` and `event.target`:

```jsx
<form onSubmit={handleSubmit} noValidate>
```

```jsx
function handleChange(event) {
  const { name, value } = event.target;
  ...
}

async function handleSubmit(event) {
  event.preventDefault();
  ...
}
```

Vue event handling uses `@` bindings and optional modifiers. The contact form uses `@submit.prevent`, and the inputs use `@input` for the feedback reset:

```vue
<form id="contact-form" novalidate @submit.prevent="handleSubmit">
```

```vue
<input v-model="form.name" @input="handleInput" />
```

The similarities are that both frameworks use declarative event bindings, both give the handler access to the native event when needed, and both can prevent the default browser behaviour. In both projects, the same user actions produce the same results: typing updates the form, clicking submit sends the simulated request, and invalid input keeps the button disabled.

The differences are naming, binding syntax and event abstraction. React uses props such as `onClick` or `onSubmit` and a synthetic event system that normalizes browser behaviour. Vue uses `@click` or `@submit` and passes the native event, with modifiers such as `.prevent`, `.stop` and `.once` replacing common imperative calls. For child-to-parent communication, React typically passes callback props, while Vue emits custom events with `defineEmits`. This project did not need custom events because the interactive state is local to `Contact`, but the difference is important for larger component trees.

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

The entry points differ slightly. React uses `main.jsx` with `createRoot(document.getElementById("root")).render(...)` and wraps the application in `StrictMode`. Vue uses `main.js` with `createApp(App).mount("#app")`. The HTML entry point therefore uses `id="root"` in React and `id="app"` in Vue. Both projects import `global.css` and `bootstrap-icons/font/bootstrap-icons.css` from the entry point.

The build configuration is also parallel. Both use Vite and Tailwind CSS 4 through `@tailwindcss/vite`, both set `base: "./"` and both run the development server on `0.0.0.0:3000`. The React configuration loads `@vitejs/plugin-react`, while the Vue configuration loads `@vitejs/plugin-vue`. ESLint uses different plugins and presets, but both projects enforce double quotes, semicolons and the same general code style.

The similarities are the separation between reusable UI, cards, layout, sections, data and services; the shared Tailwind design; the same Vite workflow; and the same deployment strategy into the `front_end-frameworks/react` and `front_end-frameworks/vue` subfolders of the `gh-pages` branch. The data files and the insights service are almost unchanged between the two projects; the only functional change in `features.js` is the icon import, which moves from `lucide-react` to `lucide-vue-next`.

The differences are file extensions, the entry point and root element, the framework-specific Vite plugin, and the ESLint configuration. Vue also allows a component's script and template to live in one file, while React keeps the component in a `.jsx` file and imports its CSS globally. This project did not use scoped styles because the visual design is entirely expressed with Tailwind classes, so both applications share the same global CSS entry point.

## AI-assisted migration

The migration was performed with AI assistance, which was explicitly allowed by the project. The main tool was OpenCode, an agentic coding assistant running a DeepSeek V4.1 Flash model with terminal access to the repository. The assistant could read the React source files, create Vue files, run ESLint and Vite, start development servers, and use a headless Chromium browser through Playwright to inspect the rendered application. No other generative assistant was used for the migration. The generated code was reviewed, adapted and validated before being committed.

What worked well was the mechanical part of the migration. The assistant first read the entire React codebase, including the data files, the service and every component, and then reproduced the same folder structure with Single File Components. Direct equivalents such as `className` to `class`, `htmlFor` to `for`, `map` to `v-for`, `&&` to `v-if`, `children` to `<slot />` and component props to `<component :is>` were converted reliably. Keeping the Tailwind class strings unchanged was especially valuable, because it preserved spacing, colors, borders, responsive breakpoints and hover states without a visual redesign. The data and service layers were also easy to port because they contain no framework-specific rendering logic. The assistant produced the components in dependency order, which made the history easier to review, and each logical migration unit became a separate conventional commit.

Several points required manual correction or a deliberate decision. ESLint's `vue/multi-word-component-names` rule flagged the Vue components whose names intentionally mirror the React files, such as `Brand`, `Button`, `Header`, `Hero`, `About` and `Contact`. Renaming them would have weakened the one-to-one comparison, so the rule was disabled in `eslint.config.js` with a comment explaining the choice. The first generated templates also triggered formatting rules such as `vue/max-attributes-per-line` and `vue/singleline-html-element-content-newline`; most were fixed automatically with `eslint --fix`, and the remaining markup was adjusted manually. Void elements such as `input` and `img` were rewritten without the self-closing slash to satisfy the Vue template style rules. The textarea kept a self-closing form, which the Vue Single File Component compiler supports.

The form migration needed careful attention. React's `handleChange` performed two jobs: it updated the form state and reset the feedback. With `v-model` handling the value update, the Vue version needed a separate `@input="handleInput"` handler for the feedback reset, otherwise the old success message would remain visible while the user typed. The timer also had to move from a React `useRef` cleanup in `useEffect` to a Vue ref cleared in `onBeforeUnmount`. The asynchronous insights load followed the same pattern: the React `active` flag from the effect cleanup became a variable invalidated in `onBeforeUnmount`. These changes were not simple syntax substitutions; they required understanding how state, events and lifecycle differ between the frameworks.

Validation was essential because a successful build does not prove functional or visual equivalence. ESLint and the production build were run after the migration. The rendered DOM was dumped from both development servers and compared: the visible text sequence contained 116 nodes in both applications and was identical, and the counts of sections, articles, links, inputs, buttons and icons matched. Full-page screenshots were captured at 1440 pixels and 390 pixels wide, and both versions produced exactly the same document dimensions. The pixel comparison found only 167 differing pixels out of roughly 7.3 million on desktop and 171 on mobile, which is about 0.002 percent and is explained by minor anti-aliasing differences around icons. A Playwright script also verified that the six hash links resolve to existing elements, that the six feature cards and five insight cards render, that the first insight spans two columns, and that the form starts disabled, enables when valid, shows the sending state, clears after submission and resets its feedback after nine seconds.

The most important lessons from the migration are that React and Vue share more concepts than their syntax suggests. Components, props, local state, derived values, lifecycle cleanup, list rendering and declarative events exist in both frameworks. The mental models differ: React favors immutable state and re-rendering, while Vue favors mutable reactive state and fine-grained dependency tracking. AI can accelerate the translation of a known architecture, but it cannot replace review. Understanding the generated code was necessary to catch the form handler side effect, to choose the correct lifecycle hook, to decide how to handle single-word component names and to interpret the browser validation results. The safest migration strategy was to preserve the existing structure and styles, change one framework concern at a time, and verify the result in the browser rather than trusting the build alone.

## Conclusion

The two implementations solve the same problem with the same architecture and the same user experience. React expresses the interface through JavaScript functions, JSX and hooks, while Vue expresses it through Single File Components, HTML templates and explicit reactivity APIs. The migration confirmed that the concepts transfer cleanly even when the syntax does not. A careful comparison of the source files, combined with linting, production builds, DOM inspection, screenshot comparison and interaction tests, provided stronger evidence of equivalence than any visual impression or generated code review alone.
