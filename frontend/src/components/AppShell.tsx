import { useEffect, useRef, useState, type MouseEvent } from "react";
import { useTranslation } from "react-i18next";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { paths } from "../routes";
import { BrandMark } from "./BrandMark";
import { LandingFooter } from "./LandingFooter";
import { LanguageSwitcher } from "./LanguageSwitcher";

import { landingCopy } from "../pages/landingCopy";

const MAIN_ID = "main-content";
const CURRENT_YEAR = new Date().getFullYear();

export function AppShell() {
  const { t, i18n } = useTranslation();
  const { pathname, hash, key } = useLocation();
  const landing = pathname === paths.home;
  const exploring = pathname === paths.explore;
  const editorial = landing || exploring;
  const copy = landingCopy[i18n.resolvedLanguage === "en" ? "en" : "pt-BR"];
  const [openMenuKey, setOpenMenuKey] = useState<string | null>(null);
  const menuOpen = openMenuKey === key;
  const closeMenu = () => setOpenMenuKey(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const mainRef = useRef<HTMLElement>(null);
  const previousPathname = useRef(pathname);

  useEffect(() => {
    const changedPage = previousPathname.current !== pathname;
    previousPathname.current = pathname;
    const target =
      (pathname === paths.home || pathname === paths.explore) &&
      document.getElementById(hash.slice(1));
    if (target) {
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
      target.scrollIntoView?.();
    } else if (changedPage) {
      mainRef.current?.focus();
    }
  }, [hash, pathname]);

  function activateExploreLink() {
    closeMenu();
    if (exploring) mainRef.current?.focus();
  }

  function handleSkipLink(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    mainRef.current?.focus();
  }

  return (
    <div
      className={
        exploring ? "app-shell landing explore-shell" : landing ? "app-shell landing" : "app-shell"
      }
    >
      <a className="skip-link" href={`#${MAIN_ID}`} onClick={handleSkipLink}>
        {t("a11y.skipToContent")}
      </a>

      <header className="app-header">
        <div className="app-header__inner">
          <NavLink to={paths.home} className="brand" end onClick={closeMenu}>
            {editorial ? (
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
                closeMenu();
                menuButton.current?.focus();
              }
            }}
          >
            <ul>
              <li>
                <NavLink to={paths.home} end onClick={closeMenu}>
                  {t("nav.home")}
                </NavLink>
              </li>
              <li>
                <NavLink to={paths.explore} onClick={activateExploreLink}>
                  {exploring ? t("home.cta") : t("nav.explore")}
                </NavLink>
              </li>
              {exploring && (
                <>
                  <li>
                    <Link to="/#como-funciona" onClick={closeMenu}>
                      {copy.how}
                    </Link>
                  </li>
                  <li>
                    <Link to="/#impacto" onClick={closeMenu}>
                      {t("explore.about")}
                    </Link>
                  </li>
                </>
              )}
              {landing && (
                <li>
                  <a href="#como-funciona" onClick={closeMenu}>
                    {copy.how}
                  </a>
                </li>
              )}
            </ul>
          </nav>

          <LanguageSwitcher disclosure={exploring} />
          {editorial && (
            <>
              <button
                ref={menuButton}
                className="landing-menu"
                type="button"
                aria-label={copy.menu}
                aria-controls="app-navigation"
                aria-expanded={menuOpen}
                onKeyDown={(event) => {
                  if (event.key === "Escape") closeMenu();
                }}
                onClick={() => {
                  if (!menuOpen) {
                    requestAnimationFrame(() =>
                      document.querySelector<HTMLAnchorElement>("#app-navigation a")?.focus(),
                    );
                  }
                  setOpenMenuKey(menuOpen ? null : key);
                }}
              >
                <span aria-hidden="true">{exploring ? "≡" : "☰"}</span>
              </button>
              <Link
                aria-label={copy.catalog}
                className="button landing-header-cta"
                to={paths.explore}
                onClick={activateExploreLink}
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

      {editorial ? (
        <LandingFooter onHome={landing} year={CURRENT_YEAR} />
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
