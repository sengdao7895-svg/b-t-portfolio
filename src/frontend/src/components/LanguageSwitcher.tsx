import {
  type Language,
  languageFlags,
  languageNames,
} from "@/data/translations";
import { ChevronDown, Globe } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const langs: Language[] = ["en", "lo", "th", "vi", "zh", "my"];

interface LanguageSwitcherProps {
  language: Language;
  onSetLanguage: (lang: Language) => void;
}

export function LanguageSwitcher({
  language,
  onSetLanguage,
}: LanguageSwitcherProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    if (open) document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        data-ocid="header.lang_switcher"
        onClick={() => setOpen((o) => !o)}
        aria-label="Change language"
        aria-expanded={open}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold
          bg-white/15 hover:bg-white/25 text-white border border-white/20
          backdrop-blur-sm transition-smooth select-none"
      >
        <Globe size={13} />
        <span>{languageFlags[language]}</span>
        <span className="uppercase tracking-wider">{language}</span>
        <ChevronDown
          size={11}
          className={`transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div
          data-ocid="header.lang_dropdown"
          className="absolute right-0 top-full mt-2 bg-card border border-border
            rounded-xl shadow-2xl overflow-hidden z-50 min-w-[160px] fade-in"
        >
          <div className="px-3 py-2 border-b border-border">
            <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              Select Language
            </p>
          </div>
          {langs.map((lang) => (
            <button
              type="button"
              key={lang}
              data-ocid={`header.lang.${lang}`}
              onClick={() => {
                onSetLanguage(lang);
                setOpen(false);
              }}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 text-sm text-left
                transition-smooth
                ${
                  lang === language
                    ? "bg-primary text-primary-foreground font-semibold"
                    : "text-foreground hover:bg-muted"
                }`}
            >
              <span className="text-base leading-none">
                {languageFlags[lang]}
              </span>
              <span>{languageNames[lang]}</span>
              {lang === language && (
                <span className="ml-auto text-xs opacity-70">✓</span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
