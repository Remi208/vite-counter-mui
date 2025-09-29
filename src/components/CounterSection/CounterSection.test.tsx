vi.mock("../../helpers", async () => {
  const actual =
    await vi.importActual<typeof import("../../helpers")>("../../helpers");
  return {
    ...actual,
    recordActionToHistory: vi.fn(),
  };
});

vi.mock("../../constants", () => ({
  COUNTER_LOCAL_STORAGE_KEY: "counter",
  COUNTER_STEP_LOCAL_STORAGE_KEY: "step",
  MAXIMUM_ALLOWED_VALUE: 1000,
}));

vi.mock("framer-motion", () => ({
  motion: (Comp: any) => Comp,
}));

import { ThemeProvider } from "@mui/material/styles";
import { render, screen, fireEvent } from "@testing-library/react";
import React from "react";
import { describe, it, beforeEach, expect, vi } from "vitest";

import { recordActionToHistory } from "../../helpers";
import { buildTheme } from "../../theme";

import { CounterSection } from "./CounterSection";

function setMatchMedia(desktop: boolean) {
  (window as any).matchMedia = vi.fn().mockImplementation((query: string) => {
    return {
      matches: desktop,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    };
  });
}

function renderWithTheme(
  ui: React.ReactElement,
  mode: "light" | "dark" = "light",
) {
  const theme = buildTheme(mode);
  return render(<ThemeProvider theme={theme}>{ui}</ThemeProvider>);
}

beforeEach(() => {
  localStorage.clear();
  vi.clearAllMocks();
  setMatchMedia(true);
});

describe("CounterSection", () => {
  it("renders initial values from localStorage", () => {
    localStorage.setItem("counter", "5");
    localStorage.setItem("step", "2");

    renderWithTheme(<CounterSection />);

    expect(screen.getByText("5")).toBeInTheDocument();

    const stepInput = screen.getByRole("spinbutton");

    expect(stepInput).toHaveDisplayValue("2");
  });

  it("increments by step and updates localStorage & history", () => {
    localStorage.setItem("counter", "5");
    localStorage.setItem("step", "2");

    renderWithTheme(<CounterSection />);

    const buttons = screen.getAllByRole("button");
    const outlinedButtons = buttons.filter((b) =>
      b.getAttribute("class")?.includes("MuiButton-outlined"),
    );
    expect(outlinedButtons.length).toBeGreaterThanOrEqual(2);

    const incBtn = screen.getByRole("button", { name: /increase/i });
    fireEvent.click(incBtn);

    expect(screen.getByText("7")).toBeInTheDocument();
    expect(localStorage.getItem("counter")).toBe("7");

    expect(recordActionToHistory).toHaveBeenCalledWith("increment by 2");
  });

  it("decrements by 1 when step is empty", () => {
    localStorage.setItem("counter", "7");
    localStorage.setItem("step", "");

    renderWithTheme(<CounterSection />);

    const decButtons = screen
      .getAllByRole("button")
      .filter((b) => b.getAttribute("class")?.includes("MuiButton-outlined"));
    expect(decButtons.length).toBeGreaterThanOrEqual(1);

    const decBtn = screen.getByRole("button", { name: /decrease/i });
    fireEvent.click(decBtn);

    expect(screen.getByText("6")).toBeInTheDocument();
    expect(localStorage.getItem("counter")).toBe("6");
    expect(recordActionToHistory).toHaveBeenCalledWith("decrement by 1");
  });

  it("reset sets counter to 0 and clears step", () => {
    localStorage.setItem("counter", "10");
    localStorage.setItem("step", "3");

    renderWithTheme(<CounterSection />);

    const resetBtn = screen
      .getAllByRole("button")
      .find((b) => /reset/i.test(b.textContent || ""));
    expect(resetBtn).toBeDefined();

    fireEvent.click(resetBtn!);

    expect(screen.getByText("0")).toBeInTheDocument();
    expect(localStorage.getItem("counter")).toBe("0");

    const stepInput = screen.getByRole("spinbutton");
    expect(stepInput).toHaveDisplayValue("");

    expect(recordActionToHistory).toHaveBeenCalledWith("reset");
  });

  it("changing step input affects increment", () => {
    localStorage.setItem("counter", "1");
    localStorage.setItem("step", "");

    renderWithTheme(<CounterSection />);

    const stepInput = screen.getByRole("spinbutton");
    fireEvent.change(stepInput, { target: { value: "4" } });

    const incBtn = screen.getByRole("button", { name: /increase/i });
    fireEvent.click(incBtn);

    expect(screen.getByText("5")).toBeInTheDocument();
    expect(localStorage.getItem("counter")).toBe("5");
    expect(recordActionToHistory).toHaveBeenCalledWith("increment by 4");
  });

  it("step input blocks illegal keys (e, E, +, -, , , .)", () => {
    renderWithTheme(<CounterSection />);

    const stepInput = screen.getByRole("spinbutton");

    for (const key of ["e", "E", "+", "-", ",", "."]) {
      const cancelled = fireEvent.keyDown(stepInput, { key });
      expect(cancelled).toBe(false);
    }

    const ok = fireEvent.keyDown(stepInput, { key: "5" });
    expect(ok).toBe(true);
  });

  it("mobile layout also works (buttons not beside the number)", () => {
    setMatchMedia(false);

    localStorage.setItem("counter", "2");
    localStorage.setItem("step", "3");

    renderWithTheme(<CounterSection />);

    const incBtn = screen.getByRole("button", { name: /increase/i });
    fireEvent.click(incBtn);

    expect(screen.getByText("5")).toBeInTheDocument();
  });
});
