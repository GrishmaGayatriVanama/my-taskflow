import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import App from "./App";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("TaskFlow", () => {
  it("shows the application heading and loads existing tasks", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
      ok: true,
      json: async () => [{ id: 1, title: "Learn Jenkins", completed: false }],
    }));

    render(<App />);

    expect(screen.getByRole("heading", { name: "TaskFlow" })).toBeInTheDocument();
    expect(await screen.findByText("Learn Jenkins")).toBeInTheDocument();
  });

  it("adds a task through the form", async () => {
    vi.stubGlobal("fetch", vi.fn()
      .mockResolvedValueOnce({ ok: true, json: async () => [] })
      .mockResolvedValueOnce({ ok: true, json: async () => ({ id: 2, title: "Write tests", completed: false }) }));

    render(<App />);
    const input = screen.getByRole("textbox", { name: "New task" });

    await waitFor(() => expect(input).toBeInTheDocument());
    fireEvent.change(input, { target: { value: "Write tests" } });
    fireEvent.click(screen.getByRole("button", { name: "Add task" }));

    expect(await screen.findByText("Write tests")).toBeInTheDocument();
  });
});
