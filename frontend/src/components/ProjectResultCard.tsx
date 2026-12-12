import { useId, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useLocation } from "react-router-dom";

import type { ProjectCard } from "../api/projects";
import { paths } from "../routes";
import { safeExternalUrl } from "../safeExternalUrl";

export function ProjectResultCard({ project }: { project: ProjectCard }) {
  const { t } = useTranslation();
  const { search, state } = useLocation();
  const [failedSource, setFailedSource] = useState<string>();
  const image = safeExternalUrl(project.image_url);
  const title = project.title || t("explore.untitledProject", { id: project.id });
  const linkId = useId();
  const titleId = useId();

  return (
    <article className="explore-card">
      <div className="explore-card__media" aria-hidden="true">
        {image && image !== failedSource ? (
          <img
            src={image}
            alt=""
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setFailedSource(image)}
          />
        ) : null}
      </div>
      <div className="explore-card__content">
        {(project.theme || project.country) && (
          <p className="explore-card__meta">
            {project.theme && <span className="explore-card__theme">{project.theme}</span>}
            {project.theme && project.country && <span aria-hidden="true"> · </span>}
            {project.country}
          </p>
        )}
        <h3 id={titleId}>{title}</h3>
        {project.summary && <p>{project.summary}</p>}
        {project.organization?.name && (
          <p className="explore-card__meta">{project.organization.name}</p>
        )}
        <Link
          id={linkId}
          className="explore-card__link"
          aria-labelledby={`${linkId} ${titleId}`}
          to={paths.project(project.id)}
          state={{ explore: { search, state } }}
        >
          {t("explore.viewProject")} <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}
