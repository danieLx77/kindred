import type { SubmitEvent } from "react";
import { useTranslation } from "react-i18next";
import { Link, useNavigate } from "react-router-dom";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { paths } from "../routes";
import { causeImages, exploreSearch, landingCopy, storyImages } from "./landingCopy";
import "./landing.css";

const QUERY_PARAMETER = "q";

function Picture({
  name,
  alt = "",
  mobile = true,
  eager = false,
}: {
  name: string;
  alt?: string;
  mobile?: boolean;
  eager?: boolean;
}) {
  return (
    <picture className="landing-photo">
      {mobile && <source media="(max-width: 760px)" srcSet={`/landing/${name}-mobile.png`} />}
      <img src={`/landing/${name}-desktop.png`} alt={alt} loading={eager ? "eager" : "lazy"} />
    </picture>
  );
}

function Arrow() {
  return <span aria-hidden="true"> →</span>;
}

export function HomePage() {
  const { t, i18n } = useTranslation();
  const copy = landingCopy[i18n.resolvedLanguage === "en" ? "en" : "pt-BR"];
  const navigate = useNavigate();
  useDocumentTitle(t("home.title"));

  function handleSearch(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const input = new FormData(event.currentTarget).get(QUERY_PARAMETER);
    const query = String(input ?? "")
      .trim()
      .replace(/\s+/g, " ");
    void navigate({ pathname: paths.explore, search: query ? exploreSearch(query) : "" });
  }

  return (
    <>
      <section
        id="landing-hero"
        className="landing-wrap landing-split landing-hero"
        aria-labelledby="home-heading"
      >
        <div>
          <p className="landing-intro">
            <span className="landing-kicker">{copy.intro}</span>
            <small>{copy.descriptor}</small>
          </p>
          <h1 id="home-heading">
            {copy.title.map((line) => (
              <span key={line}>{line} </span>
            ))}
          </h1>
          <p className="landing-lead">{t("home.lead")}</p>
          <form
            className="landing-search"
            role="search"
            aria-label={t("home.searchLabel")}
            action={paths.explore}
            onSubmit={handleSearch}
          >
            <input
              aria-label={t("home.searchLabel")}
              name={QUERY_PARAMETER}
              type="search"
              placeholder={copy.prompt}
            />
            <button className="button" type="submit">
              {copy.submit}
            </button>
          </form>
          <div className="landing-actions">
            <Link className="button" to={paths.explore}>
              {t("home.cta")}
              <Arrow />
            </Link>
            <a className="button button--secondary" href="#como-funciona">
              {copy.about}
            </a>
          </div>
          <p className="landing-note">{copy.discovery}</p>
        </div>
        <figure>
          <Picture name="horta" eager />
          <figcaption>{copy.heroCaption}</figcaption>
        </figure>
      </section>

      <section id="causas" className="landing-section" aria-labelledby="causes-heading">
        <div className="landing-wrap">
          <p className="landing-kicker">{copy.causesLabel}</p>
          <h2 id="causes-heading">{copy.causesTitle}</h2>
          <p className="landing-lead">{copy.causesIntro}</p>
          <ul className="landing-grid landing-causes">
            {copy.causes.map(([title, description], index) => (
              <li key={causeImages[index]}>
                <Link to={{ pathname: paths.explore, search: exploreSearch(title) }}>
                  <Picture name={causeImages[index]} />
                  <h3>
                    {title}
                    <Arrow />
                  </h3>
                  <p>{description}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="projetos"
        className="landing-section landing-bordered"
        aria-labelledby="stories-heading"
      >
        <div className="landing-wrap">
          <p className="landing-kicker">{copy.storiesLabel}</p>
          <h2 id="stories-heading">{copy.storiesTitle}</h2>
          <p className="landing-lead">{copy.storiesIntro}</p>
          <div className="landing-grid landing-stories">
            {copy.stories.map(([category, title, description, query], index) => (
              <article key={storyImages[index]}>
                <Picture name={storyImages[index]} />
                <p className="landing-kicker">{category}</p>
                <h3>{title}</h3>
                <p>{description}</p>
                <Link
                  aria-label={`${copy.storyLink} — ${title}`}
                  to={{ pathname: paths.explore, search: exploreSearch(query) }}
                >
                  {copy.storyLink}
                  <Arrow />
                </Link>
              </article>
            ))}
          </div>
          <div className="landing-all">
            <Link className="button button--secondary" to={paths.explore}>
              {copy.all}
              <Arrow />
            </Link>
          </div>
        </div>
      </section>

      <section
        id="como-funciona"
        className="landing-section landing-guide"
        aria-labelledby="guide-heading"
      >
        <div className="landing-wrap">
          <p className="landing-kicker">{copy.how}</p>
          <h2 id="guide-heading">{copy.howTitle}</h2>
          <p className="landing-lead">{copy.howIntro}</p>
          <ol className="landing-grid landing-steps">
            {copy.steps.map(([title, description], index) => (
              <li key={title}>
                <span className="landing-step" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        id="impacto"
        className="landing-wrap landing-section landing-split"
        aria-labelledby="impact-heading"
      >
        <div>
          <p className="landing-kicker">{copy.impact}</p>
          <h2 id="impact-heading">
            {copy.impactTitle[0]}
            <br />
            {copy.impactTitle[1]}
          </h2>
          <p>{copy.impactIntro}</p>
          <p className="landing-muted">{copy.impactBody}</p>
          <Link to={paths.explore}>
            {copy.impactLink}
            <Arrow />
          </Link>
        </div>
        <div className="landing-mosaic">
          <Picture name="aula" alt={copy.alt[0]} />
          <Picture name="plantio" alt={copy.alt[1]} mobile={false} />
          <Picture name="atendimento" alt={copy.alt[2]} mobile={false} />
        </div>
      </section>

      <section
        id="transparencia"
        className="landing-wrap landing-section landing-split landing-transparency"
        aria-labelledby="transparency-heading"
      >
        <div>
          <p className="landing-kicker">{copy.transparency}</p>
          <h2 id="transparency-heading">{copy.transparencyTitle}</h2>
          <p>{copy.transparencyIntro}</p>
          <p className="landing-muted">{copy.transparencyBody}</p>
        </div>
        <div className="landing-source">
          <p className="landing-kicker">{copy.source}</p>
          <p>{copy.sourceBody}</p>
          <a href="https://www.globalgiving.org/">
            {copy.sourceLink}
            <Arrow />
          </a>
        </div>
      </section>

      <section
        id="proximo-passo"
        className="landing-section landing-dark"
        aria-labelledby="next-heading"
      >
        <div className="landing-wrap landing-split">
          <div>
            <p className="landing-kicker">{copy.next}</p>
            <h2 id="next-heading">{copy.nextTitle}</h2>
            <p>{copy.nextIntro}</p>
            <Link className="button" to={paths.explore}>
              {copy.nextLink}
              <Arrow />
            </Link>
          </div>
          <figure>
            <Picture name="encontro" />
            <figcaption>{copy.nextCaption}</figcaption>
          </figure>
        </div>
      </section>
    </>
  );
}
