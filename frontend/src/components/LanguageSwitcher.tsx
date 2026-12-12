import { useRef } from "react";
import { useTranslation } from "react-i18next";
import brazilFlag from "../assets/flags/br.svg";
import unitedStatesFlag from "../assets/flags/us.svg";
import { ExploreIcon } from "./ExploreIcon";
import type { Language } from "../i18n";

const OPTIONS = [
  { language: "pt-BR", labelKey: "language.pt", flag: brazilFlag },
  { language: "en", labelKey: "language.en", flag: unitedStatesFlag },
] as const satisfies ReadonlyArray<{
  language: Language;
  labelKey: "language.pt" | "language.en";
  flag: string;
}>;

export function LanguageSwitcher({
  footer = false,
  disclosure = false,
}: { footer?: boolean; disclosure?: boolean } = {}) {
  const { t, i18n } = useTranslation();
  const current = i18n.resolvedLanguage;

  const details = useRef<HTMLDetailsElement>(null);
  const summary = useRef<HTMLElement>(null);
  const choices = (
    <div
      className={footer ? "language-switcher landing-footer-language" : "language-switcher"}
      role="group"
      aria-label={footer ? undefined : t("language.label")}
    >
      {OPTIONS.map(({ language, labelKey, flag }) => (
        <button
          key={language}
          type="button"
          className="language-switcher__button"
          aria-label={footer ? `${t("language.label")}: ${t(labelKey)}` : t(labelKey)}
          aria-pressed={current === language}
          onClick={() => {
            void i18n.changeLanguage(language);
            if (details.current) {
              details.current.open = false;
              summary.current?.focus();
            }
          }}
        >
          {footer || disclosure ? (
            t(labelKey)
          ) : (
            <>
              <img src={flag} alt="" width={28} height={21} />
              <span
                className={`landing-language-code landing-language-code--${language}`}
                aria-hidden="true"
              />
            </>
          )}
        </button>
      ))}
    </div>
  );

  if (!disclosure) return choices;

  return (
    <details
      ref={details}
      className="explore-language"
      onKeyDown={(event) => {
        if (event.key === "Escape" && details.current?.open) {
          details.current.open = false;
          summary.current?.focus();
        }
      }}
    >
      <summary ref={summary} aria-label={t("language.label")}>
        <span className={current === "en" ? "explore-language__inactive" : undefined}>PT</span>
        <span className="explore-language__separator" aria-hidden="true">
          {" "}
          /{" "}
        </span>
        <span className={current === "en" ? undefined : "explore-language__inactive"}>EN</span>
        <ExploreIcon name="chevron" />
      </summary>
      {choices}
    </details>
  );
}
