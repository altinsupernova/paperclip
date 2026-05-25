import { supportedLocales } from "./locales";
import { localeDirection } from "./locale-metadata";

export const LOCALE_STORAGE_KEY = "paperclip.locale";

/**
 * The default UI language for a fresh user with no saved preference. Turkish is
 * the product default; English remains the i18next `fallbackLng` so any
 * untranslated string still renders in English rather than a raw key.
 */
export const DEFAULT_UI_LOCALE = "tr";

/**
 * Map an arbitrary BCP-47 tag (e.g. "tr", "tr-TR", "pt", "pt-PT") onto one of the
 * locales we actually ship messages for. Returns null when nothing matches.
 */
export function matchSupportedLocale(
  candidate: string | null | undefined,
  supported: readonly string[] = supportedLocales,
): string | null {
  if (!candidate) return null;
  const normalized = candidate.trim().toLowerCase();
  if (!normalized) return null;

  // Exact tag match ("pt-BR" -> "pt-BR").
  const exact = supported.find((locale) => locale.toLowerCase() === normalized);
  if (exact) return exact;

  // Region-stripped tag matches a bare language ("tr-TR" -> "tr").
  const base = normalized.split("-")[0];
  const baseMatch = supported.find((locale) => locale.toLowerCase() === base);
  if (baseMatch) return baseMatch;

  // Bare language matches the first regional variant we have ("pt" -> "pt-BR").
  const variantMatch = supported.find((locale) => locale.toLowerCase().split("-")[0] === base);
  if (variantMatch) return variantMatch;

  return null;
}

function readStoredLocale(): string | null {
  try {
    return matchSupportedLocale(localStorage.getItem(LOCALE_STORAGE_KEY));
  } catch {
    return null;
  }
}

/** First of the browser's languages that maps to a supported locale, or null. */
export function detectBrowserLocale(): string | null {
  if (typeof navigator === "undefined") return null;
  const candidates = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const candidate of candidates) {
    const matched = matchSupportedLocale(candidate);
    if (matched) return matched;
  }
  return null;
}

/**
 * Resolve the initial locale: an explicit stored preference wins; otherwise the
 * app opens in its default UI language ({@link DEFAULT_UI_LOCALE}, Turkish).
 */
export function detectLocale(): string {
  return readStoredLocale() ?? DEFAULT_UI_LOCALE;
}

export function persistLocale(locale: string) {
  try {
    localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // Ignore storage write failures in restricted environments.
  }
}

/** Reflect the active locale on <html lang/dir> so the document matches the UI. */
export function applyDocumentLocale(locale: string) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.lang = locale;
  root.dir = localeDirection(locale);
}
