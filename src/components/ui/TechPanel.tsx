type Technology = 'python' | 'linux-tux' | 'javascript' | 'linkedin';

export function TechPanel({ icon, label }: { icon: Technology; label?: string }) {
  return (
    <div className="tech-panel" aria-hidden="true">
      <img src={`${import.meta.env.BASE_URL}assets/icons/${icon}.svg`} alt="" width="40" height="40" />
      {label && <span>{label}</span>}
    </div>
  );
}
