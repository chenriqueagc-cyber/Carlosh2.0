import { useEffect, useRef } from 'react';
import type { SectionMeta } from '../../data/types';

export function SectionHeading({ meta }: { meta: SectionMeta }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    if (!window.IntersectionObserver) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      el.classList.add('heading-entered');
      observer.disconnect();
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <div className="section-head" ref={ref}>
      <h2 id={`${meta.id}-titulo`}>
        <span className="t-label section-eyebrow">{meta.eyebrow}</span>{' '}{meta.title}
      </h2>
      <p className="section-description">{meta.description}</p>
    </div>
  );
}
