type HeroSectionProps = {
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    primary: string;
    secondary: string;
  };
  stats: ReadonlyArray<{ value: string; label: string }>;
};

function MultilineText({ text }: { text: string }) {
  return text.split("\n").map((line, index) => (
    <span key={line}>
      {index > 0 && <br />}
      {line}
    </span>
  ));
}

export function HeroSection({ hero, stats }: HeroSectionProps) {
  return (
    <section className="hero-background">
      <div className="hero container">
        <div>
          <p className="eyebrow">{hero.eyebrow}</p>
          <h1>
            <MultilineText text={hero.title} />
          </h1>
          <p className="hero-copy">{hero.description}</p>
          <div className="actions">
            <a className="button" href="#profile">
              {hero.primary}
            </a>
            <a className="button secondary" href="#contact">
              {hero.secondary}
            </a>
          </div>
        </div>
        <aside className="hero-panel" aria-label="Career summary">
          {stats.map((stat) => (
            <div className="stat" key={stat.value}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </aside>
      </div>
    </section>
  );
}
