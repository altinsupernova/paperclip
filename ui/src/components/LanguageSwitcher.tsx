import { Globe } from "lucide-react";

import { useTranslation } from "@/i18n";
import { useLocale } from "../context/LocaleContext";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "../lib/utils";

interface LanguageSwitcherProps {
  className?: string;
  /** Render the globe icon inside the trigger. Defaults to true. */
  showIcon?: boolean;
}

/**
 * Locale picker backed by {@link useLocale}. Every language is listed in its own
 * script so it is recognisable regardless of the currently active language.
 */
export function LanguageSwitcher({ className, showIcon = true }: LanguageSwitcherProps) {
  const { locale, setLocale, locales } = useLocale();
  const { t } = useTranslation();

  return (
    <Select value={locale} onValueChange={setLocale}>
      <SelectTrigger
        className={cn("w-full sm:w-64", className)}
        aria-label={t("settings.language.label", { defaultValue: "Language" })}
      >
        {showIcon ? <Globe className="size-4" /> : null}
        <SelectValue />
      </SelectTrigger>
      <SelectContent className="max-h-72">
        {locales.map((option) => (
          <SelectItem key={option.code} value={option.code}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
