import { useRef, useState, type MouseEvent, type ReactNode, type SubmitEvent } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { ExploreIcon } from "../components/ExploreIcon";
import { Arrow } from "../components/LandingMedia";
import { paths } from "../routes";
import { causeImages, exploreSearch, landingCopy } from "./landingCopy";

const causeIcons = ["book", "leaf", "health", "rights", "community", "animal"] as const;
const popularSearches = {
  "pt-BR": ["Reflorestamento", "Cooperativas", "Educação infantil", "Saúde comunitária"],
  en: ["Reforestation", "Cooperatives", "Early childhood education", "Community health"],
};

function SearchLink({
  term,
  onSearch,
  children,
  className,
  labelId,
}: {
  term: string;
  onSearch: (term: string) => void;
  children: ReactNode;
  className?: string;
  labelId?: string;
}) {
  function activate(event: MouseEvent<HTMLAnchorElement>) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;
    event.preventDefault();
    onSearch(term);
  }

  return (
    <Link
      className={className}
      aria-labelledby={labelId}
      to={{ pathname: paths.explore, search: exploreSearch(term) }}
      onClick={activate}
    >
      {children}
    </Link>
  );
}

interface DiscoveryProps {
  query: string;
  onSearch: (term: string) => void;
}

export function ExploreDiscovery({ query, onSearch }: DiscoveryProps) {
  const { t, i18n } = useTranslation();
  const language = i18n.resolvedLanguage === "en" ? "en" : "pt-BR";
  const causes = landingCopy[language].causes;
  const [draft, setDraft] = useState(query);
  const input = useRef<HTMLInputElement>(null);

  function search(term: string) {
    setDraft(term);
    onSearch(term);
  }

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    search(draft.trim().replace(/\s+/g, " "));
  }

  return (
    <>
      <section className="explore-wrap explore-intro" aria-labelledby="explore-heading">
        <p className="explore-kicker">{t("explore.kicker")}</p>
        <h1 id="explore-heading">{t("explore.heading")}</h1>
        <p className="explore-lead">{t("explore.lead")}</p>
        <form role="search" className="explore-search" onSubmit={submit}>
          <label className="explore-control explore-query">
            <ExploreIcon name="search" />
            <input
              ref={input}
              type="search"
              name="q"
              aria-label={t("explore.searchLabel")}
              placeholder={t("explore.placeholder")}
              maxLength={200}
              value={draft}
              onChange={(event) => setDraft(event.currentTarget.value)}
            />
          </label>
          <div className="explore-control explore-cause-select">
            <ExploreIcon name="filter" />
            <select
              aria-label={t("explore.cause")}
              title={t("explore.causeHint")}
              value={causes.some(([label]) => label === draft) ? draft : ""}
              onChange={(event) => setDraft(event.currentTarget.value)}
            >
              <option value="">{t("explore.allCauses")}</option>
              {causes.map(([label]) => (
                <option key={label}>{label}</option>
              ))}
            </select>
            <ExploreIcon name="chevron" />
          </div>
          <details className="explore-disclosure explore-location">
            <summary className="explore-control">
              <ExploreIcon name="pin" />
              {t("explore.anywhere")}
              <ExploreIcon name="chevron" />
            </summary>
            <div className="explore-popover">
              <p>{t("explore.locationHint")}</p>
              <button
                type="button"
                onClick={(event) => {
                  const disclosure = event.currentTarget.closest("details");
                  if (disclosure) disclosure.open = false;
                  input.current?.focus();
                }}
              >
                {t("explore.searchLocation")}
              </button>
            </div>
          </details>
          <button type="submit" className="button explore-submit">
            {t("explore.search")}
          </button>
        </form>
        <div className="explore-popular">
          <p>{t("explore.popular")}</p>
          <ul role="list">
            {popularSearches[language].map((term) => (
              <li key={term}>
                <SearchLink term={term} onSearch={search}>
                  <span>{term}</span>
                </SearchLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="explore-wrap explore-categories"
        aria-labelledby="explore-categories-heading"
      >
        <p className="explore-kicker">{t("explore.categoriesLabel")}</p>
        <h2 id="explore-categories-heading">{t("explore.categoriesHeading")}</h2>
        <ul className="explore-categories__grid" role="list">
          {causes.map(([label, description], index) => {
            const image = causeImages[index];

            return (
              <li key={image}>
                <SearchLink
                  className="explore-category"
                  term={label}
                  onSearch={search}
                  labelId={`explore-cause-${image}`}
                >
                  <picture>
                    <source media="(max-width: 760px)" srcSet={`/landing/${image}-mobile.png`} />
                    <img src={`/landing/${image}-desktop.png`} alt="" loading="lazy" />
                  </picture>
                  <div className="explore-category__body">
                    <ExploreIcon name={causeIcons[index]} />
                    <h3 id={`explore-cause-${image}`}>
                      {label}
                      <Arrow />
                    </h3>
                    <p>{description}</p>
                  </div>
                </SearchLink>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
