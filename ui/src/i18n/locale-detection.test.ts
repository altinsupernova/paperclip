import { afterEach, describe, expect, it } from "vitest";
import { detectLocale, matchSupportedLocale, persistLocale } from "./locale-detection";

describe("matchSupportedLocale", () => {
  it("matches exact tags", () => {
    expect(matchSupportedLocale("tr")).toBe("tr");
    expect(matchSupportedLocale("pt-BR")).toBe("pt-BR");
  });

  it("strips a region down to a bare supported language", () => {
    expect(matchSupportedLocale("tr-TR")).toBe("tr");
    expect(matchSupportedLocale("TR")).toBe("tr");
  });

  it("maps a bare language to its first regional variant", () => {
    expect(matchSupportedLocale("pt")).toBe("pt-BR");
  });

  it("returns null for unknown or empty input", () => {
    expect(matchSupportedLocale("xx")).toBeNull();
    expect(matchSupportedLocale("")).toBeNull();
    expect(matchSupportedLocale(null)).toBeNull();
  });
});

describe("detectLocale", () => {
  afterEach(() => {
    localStorage.clear();
  });

  it("defaults to Turkish when nothing is stored", () => {
    localStorage.clear();
    expect(detectLocale()).toBe("tr");
  });

  it("prefers an explicit stored preference", () => {
    persistLocale("en");
    expect(detectLocale()).toBe("en");
  });

  it("ignores an unsupported stored value and falls back to the default", () => {
    localStorage.setItem("paperclip.locale", "xx");
    expect(detectLocale()).toBe("tr");
  });
});
