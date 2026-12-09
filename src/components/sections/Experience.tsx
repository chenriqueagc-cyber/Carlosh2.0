import { experience, sections } from '../../data/site';
import { TechPanel } from '../ui/TechPanel';
import { SectionHeading } from '../ui/SectionHeading';

export function Experience() {
  const meta = sections.experiencia;

  return (
    <section id="experiencia" className="section" aria-labelledby={`${meta.id}-titulo`}>
      <div className="wrap">
        <SectionHeading meta={meta} />

        <ol className="timeline">
          {experience.map((item, index) => (
            <li className="timeline-item" data-testid="timeline-item" key={item.role}>
              <TechPanel icon={(['python', 'linux-tux', 'linkedin'] as const)[index]} />
                <div className="timeline-head">
                <h3>{item.role}</h3>
                <span className="timeline-period">{item.period}</span>
              </div>
              <p className="timeline-company">{item.company}</p>
              <p className="timeline-desc">{item.description}</p>
              {item.bullets.length > 0 && (
                <ul className="timeline-bullets">
                  {item.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
              <ul className="tag-list">
                {item.tags.map((tag) => (
                  <li className="tag" key={tag}>
                    {tag}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
