// Native display names (endonyms) and writing direction for every locale that
// ships a messages file under ./locales. Used by the language switcher so each
// language is labelled in its own script, and to flip the document direction
// for right-to-left languages.

export interface LocaleMetadata {
  /** The language name written in its own language/script. */
  nativeName: string;
  /** Writing direction. Defaults to "ltr" when omitted. */
  dir?: "ltr" | "rtl";
}

const RTL = "rtl" as const;

export const localeMetadata: Record<string, LocaleMetadata> = {
  ar: { nativeName: "العربية", dir: RTL },
  bn: { nativeName: "বাংলা" },
  cs: { nativeName: "Čeština" },
  da: { nativeName: "Dansk" },
  de: { nativeName: "Deutsch" },
  el: { nativeName: "Ελληνικά" },
  en: { nativeName: "English" },
  es: { nativeName: "Español" },
  fa: { nativeName: "فارسی", dir: RTL },
  fi: { nativeName: "Suomi" },
  fil: { nativeName: "Filipino" },
  fr: { nativeName: "Français" },
  he: { nativeName: "עברית", dir: RTL },
  hi: { nativeName: "हिन्दी" },
  hu: { nativeName: "Magyar" },
  id: { nativeName: "Bahasa Indonesia" },
  it: { nativeName: "Italiano" },
  ja: { nativeName: "日本語" },
  ko: { nativeName: "한국어" },
  mr: { nativeName: "मराठी" },
  ms: { nativeName: "Bahasa Melayu" },
  nb: { nativeName: "Norsk bokmål" },
  nl: { nativeName: "Nederlands" },
  pa: { nativeName: "ਪੰਜਾਬੀ" },
  pl: { nativeName: "Polski" },
  "pt-BR": { nativeName: "Português (Brasil)" },
  "pt-PT": { nativeName: "Português (Portugal)" },
  ro: { nativeName: "Română" },
  ru: { nativeName: "Русский" },
  sv: { nativeName: "Svenska" },
  sw: { nativeName: "Kiswahili" },
  ta: { nativeName: "தமிழ்" },
  te: { nativeName: "తెలుగు" },
  th: { nativeName: "ไทย" },
  tr: { nativeName: "Türkçe" },
  uk: { nativeName: "Українська" },
  ur: { nativeName: "اردو", dir: RTL },
  vi: { nativeName: "Tiếng Việt" },
  "zh-CN": { nativeName: "简体中文" },
  "zh-TW": { nativeName: "繁體中文" },
};

/** The language label for a locale, falling back to the raw code when unknown. */
export function localeDisplayName(locale: string): string {
  return localeMetadata[locale]?.nativeName ?? locale;
}

/** Writing direction for a locale, defaulting to left-to-right. */
export function localeDirection(locale: string): "ltr" | "rtl" {
  return localeMetadata[locale]?.dir ?? "ltr";
}
