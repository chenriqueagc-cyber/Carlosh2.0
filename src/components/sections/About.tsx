import { about, sections } from '../../data/site';
import { TechPanel } from '../ui/TechPanel';
import { SectionHeading } from '../ui/SectionHeading';

export function About() {
  const meta = sections.sobre;

  return (
    <section id="sobre" className="section" aria-labelledby={`${meta.id}-titulo`}>
      <div className="wrap">
        <SectionHeading meta={meta} />

        <div className="about-grid">
          <div className="about-text">
            {about.body.map((paragraph, index) => (
              <p key={index}>
                {paragraph.map((segment, segmentIndex) =>
                  segment.strong ? (
                    <strong key={segmentIndex}>{segment.text}</strong>
                  ) : (
                    <span key={segmentIndex}>{segment.text}</span>
                  ),
                )}
              </p>
            ))}
          </div>

          <div className="about-aside">
            {about.highlights.map((highlight, index) => (
              <div className="card about-highlight" data-testid="about-highlight" key={highlight.title}>
                <TechPanel icon={index === 0 ? 'linux-tux' : 'python'} />
                <h3>{highlight.title}</h3>
                <p>{highlight.description}</p>
              </div>
            ))}

            <blockquote className="about-quote">{about.quote}</blockquote>
          </div>
        </div>

        <ul className="about-pillars">
          {about.pillars.map((pillar) => (
            <li className="about-pillar" data-testid="about-pillar" key={pillar.title}>
              <span className="about-pillar-mark" aria-hidden="true">
                ▸
              </span>
              <div>
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
