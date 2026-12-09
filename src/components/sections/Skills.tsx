import { sections, skillGroups } from '../../data/site';
import { TechPanel } from '../ui/TechPanel';
import { SectionHeading } from '../ui/SectionHeading';

export function Skills() {
  const meta = sections.competencias;

  return (
    <section id="competencias" className="section" aria-labelledby={`${meta.id}-titulo`}>
      <div className="wrap">
        <SectionHeading meta={meta} />

        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <div className="skills-group" data-testid="skill-group" key={group.title}>
              <TechPanel icon={(['javascript', 'python', 'linux-tux'] as const)[index]} label={group.items[0].name} />
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li className="skill-item" data-testid="skill-item" key={item.name}>
                    <span className="skill-name">{item.name}</span>
                    <span className="skill-desc">{item.description}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
