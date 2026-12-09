import type { Project } from '../../data/types';

function ProjectIcon({ id }: { id: string }) {
  if (id === 'automacao-servidores') {
    return (
      <svg
        className="project-art-icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
        <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
        <line x1="6" y1="6" x2="6.01" y2="6" />
        <line x1="6" y1="18" x2="6.01" y2="18" />
      </svg>
    );
  }

  if (id === 'pipeline-ml') {
    return (
      <svg
        className="project-art-icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        aria-hidden="true"
      >
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    );
  }

  if (id === 'aplicacoes-integradas') {
    return (
      <svg
        className="project-art-icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        aria-hidden="true"
      >
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
    );
  }

  return (
    <svg
      className="project-art-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article
      className="card project-card"
      data-testid="project-card"
      data-category={project.category}
    >
      <div className="project-card-header">
        <div className={`project-art project-art--${project.category}`}>
          <ProjectIcon id={project.id} />
          <span aria-hidden="true">{project.techs.slice(0, 2).join(' / ')}</span>
        </div>
        <span className="project-tag">{project.tag}</span>
      </div>

      <div className="project-card-body">
        <h3 className="project-title">{project.title}</h3>
        <p className="project-desc">{project.description}</p>
        <ul className="tag-list">
          {project.techs.map((tech) => (
            <li className="tag" key={tech}>
              {tech}
            </li>
          ))}
        </ul>
      </div>

      <div className="project-footer">
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="project-link"
        >
          Repositório GitHub
        </a>
        <span className="project-org">{project.org}</span>
      </div>
    </article>
  );
}
