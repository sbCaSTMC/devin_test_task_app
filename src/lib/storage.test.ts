import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getEntries, initializeEntries, resetData } from "./storage";

beforeEach(() => {
  const storage = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => storage.set(key, value),
    removeItem: (key: string) => storage.delete(key),
  });
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("initializeEntries", () => {
  it("seeds sample entries on the first launch and keeps them on later visits", () => {
    const entries = initializeEntries();

    expect(entries.length).toBeGreaterThan(0);
    expect(getEntries()).toEqual(entries);
    expect(initializeEntries()).toEqual(entries);
  });

  it("does not restore sample entries after a reset", () => {
    expect(initializeEntries().length).toBeGreaterThan(0);

    resetData();

    expect(getEntries()).toEqual([]);
    expect(initializeEntries()).toEqual([]);
  });
});
