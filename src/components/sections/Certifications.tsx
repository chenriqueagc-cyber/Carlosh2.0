import { certifications, sections } from '../../data/site';
import { TechPanel } from '../ui/TechPanel';
import { SectionHeading } from '../ui/SectionHeading';

export function Certifications() {
  const meta = sections.certificacoes;

  return (
    <section id="certificacoes" className="section" aria-labelledby={`${meta.id}-titulo`}>
      <div className="wrap">
        <SectionHeading meta={meta} />

        <div className="cert-list">
          {certifications.map((cert, index) => (
            <article className="cert-item" key={cert.title}>
              <span className="cert-index" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <TechPanel icon={index === 1 ? 'linux-tux' : 'python'} />
              <div className="cert-head">
                <span className="cert-status">{cert.status}</span>
                <h3 className="cert-title">{cert.title}</h3>
                <span className="cert-issuer">{cert.issuer}</span>
              </div>

              <p className="cert-desc">{cert.description}</p>

              <ul className="tag-list">
                {cert.tags.map((tag) => (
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
