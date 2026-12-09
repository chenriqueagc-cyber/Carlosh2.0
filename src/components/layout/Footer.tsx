import { BackToTop } from './BackToTop';
import { footer, nav } from '../../data/site';

export function Footer() {
  return (
    <footer className="closing">
      <div className="wrap closing__inner">
        <div className="closing__top">
          <p className="closing__mark" aria-hidden="true">
            &gt;_ caldas
          </p>
          <p className="closing__name">{footer.name}</p>
          <p className="closing__degree">{footer.degree}</p>
        </div>

        <div id="closing-terminal" />
        <div className="closing__bottom">
          <nav className="closing__links" aria-label="Rodapé">
            {nav.map(({ id, label }) => (
              <a key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
            <BackToTop />
          </nav>

          <div className="closing__legal">
            <p>{footer.copyright}</p>
            <p>{footer.credit}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
