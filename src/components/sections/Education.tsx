import { education, sections } from '../../data/site';
import { TechPanel } from '../ui/TechPanel';
import { SectionHeading } from '../ui/SectionHeading';

export function Education() {
  const meta = sections.formacao;

  return (
    <section id="formacao" className="section" aria-labelledby={`${meta.id}-titulo`}>
      <div className="wrap">
        <SectionHeading meta={meta} />

        <div className="education-grid">
          {education.map((item, index) => (
            <article className="card education-card" data-testid="education-card" key={item.degree}>
              <TechPanel icon={index === 0 ? 'python' : 'linux-tux'} label={item.tags[0]} />
              <span className="status-pill">{item.status}</span>
              <h3>{item.degree}</h3>
              <p className="education-org">{item.org}</p>
              <p>{item.description}</p>
              <ul className="tag-list">
                {item.tags.map((tag) => (
                  <li className="tag" key={tag}>
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
