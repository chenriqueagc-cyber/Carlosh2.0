import { hero, socials } from '../../data/site';
import { AnimatedName } from '../ui/AnimatedName';
import { TerminalCard } from '../ui/TerminalCard';
import { NeuralBackground } from '../ui/NeuralBackground';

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

export function Hero() {
  return (
    <section id="hero" className="hero section--hero" data-enter="type" aria-label="Apresentação inicial">
      <NeuralBackground />
      <div className="wrap hero-grid">
        <div className="hero-content">
          <div className="hero-badges">
            <span className="badge badge--pulse">{hero.badges[0]}</span>
            <span className="badge badge--signal">{hero.badges[1]}</span>
          </div>

          <h1 className="hero-name">
            <span className="hero-category">{hero.category}</span>.{' '}
            <AnimatedName lines={[hero.nameLine1, hero.nameLine2]} />
          </h1>

          <p className="hero-headline">{hero.headline}</p>

          <p className="hero-summary">
            {hero.summary.map((segment, index) =>
              segment.strong ? <strong key={index}>{segment.text}</strong> : <span key={index}>{segment.text}</span>,
            )}
          </p>

          <div className="hero-cta-group">
            <a href="#experiencia" className="btn btn--primary">
              {hero.cta.primary}
            </a>
            <a href="#contato" className="btn btn--secondary">
              {hero.cta.secondary}
            </a>
          </div>

          <div className="hero-socials">
            <span className="hero-socials-label">{hero.socialsLabel}</span>
            <a
              href={socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-icon"
              aria-label="LinkedIn de Carlos Henrique"
            >
              <LinkedinIcon />
            </a>
            <a
              href={socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-icon btn-icon--signal"
              aria-label="GitHub de Carlos Henrique"
            >
              <GithubIcon />
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <TerminalCard
            title={hero.terminal.title}
            status={hero.terminal.status}
            commands={hero.terminal.commands}
            training={hero.terminal.training}
            statusBoxes={hero.terminal.statusBoxes}
          />
        </div>
      </div>
    </section>
  );
}