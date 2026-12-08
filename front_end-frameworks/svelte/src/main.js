import { mount } from "svelte";

import App from "./App.svelte";

import "./global.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const app = mount(App, {
  target: document.getElementById("app")
});

export default app;
