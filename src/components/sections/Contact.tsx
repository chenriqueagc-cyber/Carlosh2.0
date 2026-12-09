import { contact, sections } from '../../data/site';
import { SectionHeading } from '../ui/SectionHeading';

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76c.92 0 1.66-.74 1.66-1.66a1.66 1.66 0 0 0-1.66-1.66 1.66 1.66 0 0 0-1.66 1.66c0 .92.74 1.66 1.66 1.66m1.4 9.74v-8.37H5.06v8.37h2.8z" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
    </svg>
  );
}

export function Contact() {
  const meta = sections.contato;

  return (
    <section id="contato" className="section contact" aria-labelledby={`${meta.id}-titulo`}>
      <div className="wrap">
        <SectionHeading meta={meta} />

        <div className="contact-card">
          <div className="contact-copy">
            <h3>{contact.heading}</h3>
            <p>{contact.description}</p>
          </div>

          <div className="contact-actions">
            <a
              className="contact-action contact-action--primary"
              href={contact.primary.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-action-icon">
                <LinkedinIcon />
              </span>
              <span>
                <span className="contact-action-label">{contact.primary.label}</span>
                <span className="contact-action-value">{contact.primary.value}</span>
              </span>
            </a>

            <a
              className="contact-action contact-action--secondary"
              href={contact.secondary.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-action-icon">
                <GithubIcon />
              </span>
              <span>
                <span className="contact-action-label">{contact.secondary.label}</span>
                <span className="contact-action-value">{contact.secondary.value}</span>
              </span>
            </a>

            <div className="contact-action contact-action--static">
              <span className="contact-action-icon contact-action-icon--location" aria-hidden="true">
                ◉
              </span>
              <span>
                <span className="contact-action-label">{contact.location.label}</span>
                <span className="contact-action-value">{contact.location.value}</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}