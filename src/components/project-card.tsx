import type { PortfolioProject } from "@/data/portfolio";
import { TechnologyBadges } from "@/components/technology-badges";

type ProjectCardProps = {
  project: PortfolioProject;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article
      className={`project-card${project.featured ? " project-card--featured" : ""}`}
      aria-labelledby={`project-${project.number}-title`}
    >
      <div className="project-card__head">
        <div className="project-card__index" aria-hidden="true">
          {project.number}
        </div>

        <div className="project-card__intro">
          <p className="project-card__category">{project.category}</p>
          <h3 id={`project-${project.number}-title`}>{project.title}</h3>
          <p className="project-card__overview">{project.overview}</p>
        </div>

        <dl className="project-card__meta">
          <div>
            <dt>PERIOD</dt>
            <dd>{project.duration}</dd>
          </div>
          <div>
            <dt>TEAM</dt>
            <dd>{project.team}</dd>
          </div>
        </dl>
      </div>

      <div className="project-card__scope">
        <section className="project-card__field">
          <h4><span>프로젝트 배경</span></h4>
          <p>{project.background}</p>
        </section>
        <section className="project-card__field">
          <h4><span>담당 역할</span></h4>
          <p>{project.role}</p>
        </section>
      </div>

      <section className="project-card__implementation">
        <h4><span>주요 구현 내용</span></h4>
        <ul>
          {project.implementations.map((implementation) => (
            <li key={implementation}>{implementation}</li>
          ))}
        </ul>
      </section>

      <div className="project-card__closing">
        <section className="project-card__stack">
          <h4><span>사용 기술</span></h4>
          <TechnologyBadges
            className="project-card__technologies"
            technologies={project.technologies}
          />
        </section>
        <section className="project-card__result">
          <h4>결과 및 성과</h4>
          <p>{project.result}</p>
        </section>
      </div>
    </article>
  );
}
