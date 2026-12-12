import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { landingCopy } from "../pages/landingCopy";
import { paths } from "../routes";
import { Arrow, Picture } from "./LandingMedia";

export function LandingNextStep({ to = paths.explore }: { to?: string }) {
  const { i18n } = useTranslation();
  const copy = landingCopy[i18n.resolvedLanguage === "en" ? "en" : "pt-BR"];

  return (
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
          <Link className="button" to={to}>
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
  );
}
