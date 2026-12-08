import { describe, expect, it } from "vitest";
import { render, waitFor } from "@testing-library/svelte";

import App from "./App.svelte";

describe("App", () => {
  it("renders every section of the landing page", () => {
    const { container } = render(App);

    expect(container.querySelector("h1").textContent).toContain("Build smarter workflows");
    expect(container.querySelector("#about-section")).not.toBeNull();
    expect(container.querySelector("#features-section")).not.toBeNull();
    expect(container.querySelector("#insights-section")).not.toBeNull();
    expect(container.querySelector("#contact-section")).not.toBeNull();
    expect(container.querySelectorAll("#features-section article")).toHaveLength(6);
  });

  it("loads the insight cards from the service", async () => {
    const { container } = render(App);

    await waitFor(() => {
      expect(container.querySelectorAll("#insights-grid article")).toHaveLength(5);
    });
  });
});
