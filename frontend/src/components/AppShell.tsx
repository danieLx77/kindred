import { useEffect, useRef, useState, type MouseEvent } from "react";
import { useTranslation } from "react-i18next";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { paths } from "../routes";
import { BrandMark } from "./BrandMark";
import { LanguageSwitcher } from "./LanguageSwitcher";

import { exploreSearch, landingCopy } from "../pages/landingCopy";

const MAIN_ID = "main-content";
const CURRENT_YEAR = new Date().getFullYear();

export function AppShell() {
  const { t, i18n } = useTranslation();
  const { pathname } = useLocation();
  const landing = pathname === paths.home;
  const copy = landingCopy[i18n.resolvedLanguage === "en" ? "en" : "pt-BR"];
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const mainRef = useRef<HTMLElement>(null);
  const previousPathname = useRef(pathname);

  useEffect(() => {
    if (previousPathname.current !== pathname) {
      previousPathname.current = pathname;
      mainRef.current?.focus();
    }
  }, [pathname]);

  function handleSkipLink(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    mainRef.current?.focus();
  }

  return (
    <div className={landing ? "app-shell landing" : "app-shell"}>
      <a className="skip-link" href={`#${MAIN_ID}`} onClick={handleSkipLink}>
        {t("a11y.skipToContent")}
      </a>

      <header className="app-header">
        <div className="app-header__inner">
          <NavLink to={paths.home} className="brand" end>
            {landing ? (
              <img src="/landing/wordmark-positivo-mobile.png" alt={t("app.name")} />
            ) : (
              <>
                <BrandMark />
                <span>{t("app.name")}</span>
              </>
            )}
          </NavLink>

          <nav
            id="app-navigation"
            className="main-nav"
            data-open={menuOpen}
            aria-label={t("a11y.mainNavigation")}
            onKeyDown={(event) => {
              if (event.key === "Escape" && menuOpen) {
                setMenuOpen(false);
                menuButton.current?.focus();
              }
            }}
          >
            <ul>
              <li>
                <NavLink to={paths.home} end>
                  {t("nav.home")}
                </NavLink>
              </li>
              <li>
                <NavLink to={paths.explore} onClick={() => setMenuOpen(false)}>
                  {t("nav.explore")}
                </NavLink>
              </li>
              {landing && (
                <li>
                  <a href="#como-funciona" onClick={() => setMenuOpen(false)}>
                    {copy.how}
                  </a>
                </li>
              )}
            </ul>
          </nav>

          <LanguageSwitcher />
          {landing && (
            <>
              <button
                ref={menuButton}
                className="landing-menu"
                type="button"
                aria-label={copy.menu}
                aria-controls="app-navigation"
                aria-expanded={menuOpen}
                onKeyDown={(event) => {
                  if (event.key === "Escape") setMenuOpen(false);
                }}
                onClick={() => {
                  if (!menuOpen) {
                    requestAnimationFrame(() =>
                      document.querySelector<HTMLAnchorElement>("#app-navigation a")?.focus(),
                    );
                  }
                  setMenuOpen(!menuOpen);
                }}
              >
                <span aria-hidden="true">☰</span>
              </button>
              <Link
                aria-label={copy.catalog}
                className="button landing-header-cta"
                to={paths.explore}
              >
                {t("home.cta")}
              </Link>
            </>
          )}
        </div>
      </header>

      <main id={MAIN_ID} ref={mainRef} tabIndex={-1} className="app-main">
        <Outlet />
      </main>

      {landing ? (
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
                <a href="#landing-hero">{copy.backToTop}</a>
                <Link to={paths.explore}>{copy.all}</Link>
                <a href="#como-funciona">{copy.how}</a>
                <a href="#impacto">{copy.about}</a>
              </div>
              <div>
                <h2 className="landing-kicker">{copy.footerCauses}</h2>
                {copy.causes.map(([cause]) => (
                  <Link key={cause} to={{ pathname: paths.explore, search: exploreSearch(cause) }}>
                    {cause}
                  </Link>
                ))}
              </div>
              <div>
                <h2 className="landing-kicker">{copy.information}</h2>
                <a href="https://www.globalgiving.org/">GlobalGiving</a>
                <a href="#transparencia">{copy.transparency}</a>
              </div>
              <div>
                <h2 className="landing-kicker">{t("language.label")}</h2>
                <LanguageSwitcher footer />
              </div>
            </div>
            <div className="landing-legal">
              <p>{copy.transparencyBody}</p>
              <p>{t("footer.copyright", { year: CURRENT_YEAR })}</p>
            </div>
          </div>
        </footer>
      ) : (
        <footer className="app-footer">
          <div className="app-footer__inner">
            <p>{t("footer.copyright", { year: CURRENT_YEAR })}</p>
            <p>{t("footer.externalContent")}</p>
            <p>
              {t("footer.dataSource")}: <a href="https://www.globalgiving.org/">GlobalGiving</a>
            </p>
          </div>
        </footer>
      )}
    </div>
  );
}
