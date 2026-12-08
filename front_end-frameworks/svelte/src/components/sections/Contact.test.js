import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render } from "@testing-library/svelte";
import { tick } from "svelte";

import Contact from "./Contact.svelte";

async function fillValidForm(container) {
  await fireEvent.input(container.querySelector("#name"), {
    target: { value: "Ada Lovelace" }
  });
  await fireEvent.input(container.querySelector("#email"), {
    target: { value: "ada@example.com" }
  });
  await fireEvent.input(container.querySelector("#message"), {
    target: { value: "I would like to learn more about agentic AI." }
  });
}

describe("Contact", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("disables the submit button until every field is valid", async () => {
    const { container } = render(Contact);
    const submit = container.querySelector("#contact-submit");

    expect(submit.disabled).toBe(true);

    await fillValidForm(container);

    expect(submit.disabled).toBe(false);
  });

  it("submits the form, then resets the fields and shows a success message", async () => {
    const { container } = render(Contact);

    await fillValidForm(container);
    await fireEvent.submit(container.querySelector("#contact-form"));

    expect(container.querySelector("#contact-feedback").textContent).toContain(
      "Sending message..."
    );

    await vi.advanceTimersByTimeAsync(1500);
    await tick();

    expect(container.querySelector("#contact-feedback").textContent).toContain(
      "sent successfully"
    );
    expect(container.querySelector("#name").value).toBe("");
    expect(container.querySelector("#email").value).toBe("");
    expect(container.querySelector("#message").value).toBe("");
  });
});
