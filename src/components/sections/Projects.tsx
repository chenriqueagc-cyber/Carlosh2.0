import { useState } from 'react';
import type { CSSProperties } from 'react';
import { projects, sections } from '../../data/site';
import type { ProjectCategory } from '../../data/types';
import { SectionHeading } from '../ui/SectionHeading';
import { ProjectCard } from '../ui/ProjectCard';

const filters: { id: ProjectCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'ai', label: 'Inteligência Artificial' },
  { id: 'infra', label: 'Infraestrutura & Shell' },
  { id: 'dev', label: 'Desenvolvimento' },
];

export function Projects() {
  const meta = sections.projetos;
  const [category, setCategory] = useState<ProjectCategory | 'all'>('all');

  const visible =
    category === 'all' ? projects : projects.filter((project) => project.category === category);

  return (
    <section id="projetos" className="section" aria-labelledby={`${meta.id}-titulo`} style={{ '--h': 2 } as CSSProperties}>
      <div className="wrap">
        <SectionHeading meta={meta} />

        <div className="project-filters" role="group" aria-label="Filtrar projetos">
          {filters.map((filter) => (
            <button
              key={filter.id}
              type="button"
              className="filter-button"
              aria-pressed={category === filter.id}
              onClick={() => setCategory(filter.id)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {visible.map((project) => (
            <ProjectCard project={project} key={project.id} />
          ))}
        </div>
      </div>
    </section>
  );
}
