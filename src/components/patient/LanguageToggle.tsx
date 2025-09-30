import { Globe } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useTranslation, SUPPORTED_LANGUAGES, LANGUAGE_LABELS, type Language } from "@/hooks/useTranslation";

export const LanguageToggle = () => {
  const { language, switchLanguage } = useTranslation();

  return (
    <Select value={language} onValueChange={(value: Language) => switchLanguage(value)}>
      <SelectTrigger className="w-[120px] h-8 border-none shadow-none">
        <Globe className="w-4 h-4" />
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {SUPPORTED_LANGUAGES.map((lang) => (
          <SelectItem key={lang} value={lang}>
            {LANGUAGE_LABELS[lang]}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};
