import { runInNewContext } from "node:vm";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import RootLayout from "./layout";

vi.mock("next/font/google", () => ({
  Geist: () => ({ variable: "" }),
  Geist_Mono: () => ({ variable: "" }),
}));
vi.mock("@/components/Header", () => ({ Header: () => null }));
vi.mock("@/components/ui/sonner", () => ({ Toaster: () => null }));

function getInitialClasses(getItem: (key: string) => string | null) {
  const markup = renderToStaticMarkup(<RootLayout>{null}</RootLayout>);
  const head = markup.match(/<head>(.*?)<\/head>/s)?.[1] ?? "";
  const classes = new Set<string>();

  for (const [, script] of head.matchAll(/<script>(.*?)<\/script>/gs)) {
    runInNewContext(script, {
      localStorage: { getItem },
      document: {
        documentElement: {
          classList: { add: (name: string) => classes.add(name) },
        },
      },
    });
  }

  return classes;
}

describe("initial theme", () => {
  it("applies saved dark mode from the document head", () => {
    const classes = getInitialClasses((key) => (key === "theme" ? "dark" : null));
    expect(classes.has("dark")).toBe(true);
  });

  it.each([null, "light", "unknown"])("leaves light mode for %s", (theme) => {
    expect(getInitialClasses(() => theme).has("dark")).toBe(false);
  });

  it("leaves light mode when storage is unavailable", () => {
    const classes = getInitialClasses(() => {
      throw new DOMException("Storage is blocked", "SecurityError");
    });
    expect(classes.has("dark")).toBe(false);
  });
});
