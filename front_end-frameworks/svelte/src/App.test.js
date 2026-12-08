import { describe, expect, it } from "vitest";
import { render } from "@testing-library/svelte";

import App from "./App.svelte";

describe("App", () => {
  it("renders the temporary homepage title", () => {
    const { container } = render(App);
    const title = container.querySelector("h1");

    expect(title).not.toBeNull();
    expect(title.textContent).toContain("Agentic");
  });

  it("renders the subtitle and framework badge", () => {
    const { container } = render(App);

    expect(container.querySelector("h2").textContent).toContain("autonomous agents");
    expect(container.textContent).toContain("Svelte + Vite");
  });
});
