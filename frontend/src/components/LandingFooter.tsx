import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { exploreSearch, landingCopy } from "../pages/landingCopy";
import { paths } from "../routes";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function LandingFooter({ onHome, year }: { onHome: boolean; year: number }) {
  const { t, i18n } = useTranslation();
  const copy = landingCopy[i18n.resolvedLanguage === "en" ? "en" : "pt-BR"];

  function institutionalLink(id: string, label: string) {
    const hash = `#${id}`;
    return onHome ? <a href={hash}>{label}</a> : <Link to={`/${hash}`}>{label}</Link>;
  }

  return (
    <footer id="landing-footer" className="landing-dark landing-footer">
      <div className="landing-wrap">
        <div className="landing-footer-grid">
          <div className="landing-footer-brand">
            <Link to={paths.home}>
              <img src="/landing/wordmark-negativo-desktop.png" alt={t("app.name")} />
            </Link>
            <p>{copy.tagline}</p>
          </div>
          <div>
            <h2 className="landing-kicker">{copy.navigation}</h2>
            {institutionalLink("landing-hero", copy.backToTop)}
            <Link to={paths.explore}>{copy.all}</Link>
            {institutionalLink("como-funciona", copy.how)}
            {institutionalLink("impacto", copy.about)}
          </div>
          <div>
            <h2 className="landing-kicker">{copy.footerCauses}</h2>
            {copy.causes.map(([cause]) => (
              <Link
                key={cause}
                to={{
                  pathname: paths.explore,
                  search: exploreSearch(cause),
                  hash: onHome ? "" : "#explore-results-heading",
                }}
              >
                {cause}
              </Link>
            ))}
          </div>
          <div>
            <h2 className="landing-kicker">{copy.information}</h2>
            <a href="https://www.globalgiving.org/">GlobalGiving</a>
            {institutionalLink("transparencia", copy.transparency)}
          </div>
          <div>
            <h2 className="landing-kicker">{t("language.label")}</h2>
            <LanguageSwitcher footer />
          </div>
        </div>
        <div className="landing-legal">
          <p>{copy.transparencyBody}</p>
          <p>{t("footer.copyright", { year })}</p>
        </div>
      </div>
    </footer>
  );
}
