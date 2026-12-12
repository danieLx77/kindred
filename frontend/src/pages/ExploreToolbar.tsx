import { useTranslation } from "react-i18next";
import { ExploreIcon } from "../components/ExploreIcon";

export function ExploreToolbar({ query, onClear }: { query: string; onClear: () => void }) {
  const { t } = useTranslation();

  const filters = (
    <div className="explore-filter-options" aria-label={t("explore.filters")} role="group">
      <button type="button" onClick={onClear} aria-pressed={!query}>
        {t("explore.all")}
      </button>
      <button type="button" disabled>
        {t("explore.recent")}
      </button>
      <button type="button" disabled>
        {t("explore.featured")}
      </button>
      <button type="button" disabled>
        {t("explore.urgent")}
      </button>
    </div>
  );

  const chip = query && (
    <button
      type="button"
      className="explore-filter-chip"
      onClick={onClear}
      aria-label={t("explore.clear")}
    >
      <span>{query}</span>
      <span aria-hidden="true">×</span>
    </button>
  );

  return (
    <div className="explore-toolbar">
      <div className="explore-toolbar__desktop">
        {filters}
        {chip}
      </div>
      <details className="explore-disclosure explore-toolbar__mobile">
        <summary className="explore-control">
          <ExploreIcon name="filter" />
          {t("explore.filters")} {query && <span className="explore-filter-count">(1)</span>}
        </summary>
        <div className="explore-popover">
          {filters}
          {chip}
          <p>{t("explore.filterHint")}</p>
        </div>
      </details>
      <details className="explore-disclosure explore-sort">
        <summary className="explore-control">
          {t("explore.sort")}
          <span className="explore-sort__order"> · {t("explore.catalogOrder")}</span>
          <ExploreIcon name="chevron" />
        </summary>
        <div className="explore-popover">
          <p>{t("explore.sortHint")}</p>
        </div>
      </details>
    </div>
  );
}
