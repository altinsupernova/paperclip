import { afterAll, describe, expect, it } from "vitest";
import { i18n, t } from ".";

describe("i18n runtime", () => {
  afterAll(async () => {
    await i18n.changeLanguage("en");
  });

  it("renders Turkish when the active language is tr", async () => {
    await i18n.changeLanguage("tr");
    expect(t("settings.language.title")).toBe("Dil");
  });

  it("falls back to English for locales without a translation", async () => {
    await i18n.changeLanguage("de");
    expect(t("settings.language.title")).toBe("Language");
  });

  it("resolves plural forms for the active language", async () => {
    await i18n.changeLanguage("tr");
    expect(t("workspaces.workspaceCount", { count: 1 })).toBe("1 çalışma alanı");
    expect(t("workspaces.workspaceCount", { count: 5 })).toBe("5 çalışma alanı");

    await i18n.changeLanguage("en");
    expect(t("workspaces.workspaceCount", { count: 1 })).toBe("1 workspace");
    expect(t("workspaces.workspaceCount", { count: 5 })).toBe("5 workspaces");
  });
});
