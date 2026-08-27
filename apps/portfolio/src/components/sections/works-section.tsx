type WorksSectionProps = {
  heading: { index: string; title: string; description: string };
  works: ReadonlyArray<{ title: string; description: string; tags: ReadonlyArray<string> }>;
};

export function WorksSection({ heading, works }: WorksSectionProps) {
  return (
    <section className="section" id="works">
      <div className="container">
        <div className="section-head">
          <span className="section-index">{heading.index}</span>
          <div><h2>{heading.title}</h2><p className="lead">{heading.description}</p></div>
        </div>
        <div className="works">
          {works.map((work, index) => (
            <article className="work-card" key={work.title}>
              <span className="work-number">0{index + 1}</span>
              <h3>{work.title}</h3><p>{work.description}</p>
              <div className="tags">{work.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
